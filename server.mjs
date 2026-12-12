import { createServer } from "node:http";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const deriveKey = promisify(scrypt);
const passwordOptions = { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };
const root = dirname(fileURLToPath(import.meta.url));
const privateData = resolve(root, "Extras", "data");

async function createPasswordHash() {
  const output = new Writable({ write(_chunk, _encoding, callback) { callback(); } });
  const prompt = createInterface({ input: process.stdin, output, terminal: process.stdin.isTTY });
  try {
    process.stderr.write("Senha do administrador (mínimo de 14 caracteres): ");
    const password = await prompt.question("");
    process.stderr.write("\nConfirme a senha: ");
    const confirmation = await prompt.question("");
    process.stderr.write("\n");
    if (password.length < 14 || Buffer.byteLength(password) > 256 || password !== confirmation) {
      throw new Error("Use de 14 a 256 bytes e informe a mesma senha nas duas vezes.");
    }
    const salt = randomBytes(16);
    const key = await deriveKey(password, salt, 32, passwordOptions);
    console.log(salt.toString("hex") + ":" + key.toString("hex"));
  } finally {
    prompt.close();
  }
}

if (process.argv[2] === "--gerar-hash") {
  await createPasswordHash();
} else {
  await start();
}

async function start() {
  const host = process.env.HOST || "127.0.0.1";
  const port = Number(process.env.PORT || 3000);
  const origin = new URL(process.env.CANTO_ORIGIN || `http://127.0.0.1:${port}`);
  const loopback = ["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname);
  const localOnly = loopback && ["127.0.0.1", "localhost", "::1"].includes(host);
  if (origin.protocol !== "https:" && !(origin.protocol === "http:" && localOnly)) {
    throw new Error("Configure CANTO_ORIGIN com o endereço HTTPS do Canto.");
  }
  if (origin.pathname !== "/" || origin.search || origin.hash || origin.username || origin.password) {
    throw new Error("CANTO_ORIGIN deve conter somente o endereço principal, sem caminho.");
  }
  let verifier = process.env.CANTO_ADMIN_HASH;
  if (!verifier && localOnly) {
    verifier = await readFile(resolve(privateData, "admin-local.hash"), "utf8")
      .then((value) => value.trim())
      .catch((error) => {
        if (error.code !== "ENOENT") throw error;
      });
  }
  if (verifier && !/^[a-f0-9]{32}:[a-f0-9]{64}$/.test(verifier)) {
    throw new Error("CANTO_ADMIN_HASH inválido. Gere um novo com node server.mjs --gerar-hash.");
  }
  const [salt, expected] = verifier ? verifier.split(":").map((value) => Buffer.from(value, "hex")) : [];
  const secure = origin.protocol === "https:";
  const cookieName = secure ? "__Host-canto-admin" : "canto-admin";
  const catalogPath = resolve(process.env.CANTO_DATA_FILE || resolve(privateData, "musics.json"));
  const initial = await readFile(catalogPath, "utf8").catch((error) => {
    if (error.code !== "ENOENT") throw error;
    return readFile(resolve(root, "musics.json"), "utf8");
  });
  const seed = JSON.parse(initial);
  if (!validCatalog(seed)) throw new Error("O arquivo de repertório do servidor é inválido.");
  let catalog = JSON.stringify(seed);
  let revision = etag(catalog);
  let writes = Promise.resolve();
  let pendingLogins = 0;
  const sessions = new Map();
  const attempts = new Map();
  const idleTime = 30 * 60_000;
  const maxSessionTime = 8 * 60 * 60_000;
  const attemptWindow = 10 * 60_000;

  const staticFiles = new Map([
    ["/", ["index.html", "text/html"]],
    ["/index.html", ["index.html", "text/html"]],
    ["/app.js", ["app.js", "text/javascript"]],
    ["/repertorio.js", ["repertorio.js", "text/javascript"]],
    ["/style.css", ["style.css", "text/css"]],
    ["/service-worker.js", ["service-worker.js", "text/javascript"]]
  ]);

  const index = await readFile(resolve(root, "index.html"), "utf8");
  const themeScript = index.match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? "";
  const themeHash = createHash("sha256").update(themeScript).digest("base64");
  const csp = `default-src 'self'; script-src 'self' 'sha256-${themeHash}'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'`;
  const hashToken = (token) => createHash("sha256").update(token).digest("hex");

  function setCookie(response, value, age) {
    response.setHeader("Set-Cookie", `${cookieName}=${value}; Path=/; Max-Age=${age}; HttpOnly; SameSite=Strict${secure ? "; Secure" : ""}`);
  }

  function sessionId(request) {
    const token = request.headers.cookie?.split(";").map((part) => part.trim())
      .find((part) => part.startsWith(cookieName + "="))?.slice(cookieName.length + 1);
    return token && /^[a-f0-9]{64}$/.test(token) ? hashToken(token) : undefined;
  }

  function authenticate(request) {
    const id = sessionId(request);
    const session = sessions.get(id);
    if (!session) return false;
    const now = Date.now();
    if (session.expires <= now || session.idle <= now) {
      sessions.delete(id);
      return false;
    }
    session.idle = now + idleTime;
    return true;
  }

  const purge = setInterval(() => {
    const now = Date.now();
    for (const [id, session] of sessions) if (session.idle <= now || session.expires <= now) sessions.delete(id);
    for (const [ip, attempt] of attempts) if (attempt.until <= now) attempts.delete(ip);
  }, 60_000);
  purge.unref();

  const server = createServer(async (request, response) => {
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.setHeader("Referrer-Policy", "same-origin");
    response.setHeader("Content-Security-Policy", csp);
    if (secure) response.setHeader("Strict-Transport-Security", "max-age=31536000");
    response.setHeader("Cache-Control", "no-store");
    const path = request.url?.split("?")[0];
    const method = request.method;

    try {
      if (path === "/api/repertoire" && method === "GET") {
        response.setHeader("ETag", revision);
        return send(response, 200, catalog);
      }

      if (path === "/api/session" && method === "GET") {
        return send(response, 200, { authenticated: authenticate(request), available: Boolean(verifier) });
      }

      if (path?.startsWith("/api/") && ["POST", "PUT", "DELETE", "PATCH"].includes(method)) {
        if (request.headers.origin !== origin.origin) return send(response, 403, { error: "Origem inválida." });
        if (path === "/api/login" && method === "POST") {
          if (!verifier) return send(response, 503, { error: "A senha administrativa ainda precisa ser configurada." });
          const ip = request.socket.remoteAddress;
          const now = Date.now();
          let attempt = attempts.get(ip);
          if (!attempt || attempt.until <= now) {
            if (attempts.size >= 2048) return send(response, 429, { error: "Aguarde antes de tentar novamente." });
            attempt = { count: 0, until: now + attemptWindow };
            attempts.set(ip, attempt);
          }
          if (attempt.count >= 8 || pendingLogins >= 2) {
            response.setHeader("Retry-After", Math.max(1, Math.ceil((attempt.until - now) / 1000)));
            return send(response, 429, { error: "Muitas tentativas. Aguarde antes de tentar novamente." });
          }
          attempt.count++;
          pendingLogins++;
          try {
            const { password } = await readJson(request, 2048) ?? {};
            const validLength = typeof password === "string" && Buffer.byteLength(password) <= 256;
            const candidate = await deriveKey(validLength ? password : "", salt, 32, passwordOptions);
            if (!validLength || !timingSafeEqual(candidate, expected)) {
              return send(response, 401, { error: "Senha incorreta." });
            }
            if (sessions.size >= 128) return send(response, 503, { error: "Limite de sessões abertas. Tente novamente mais tarde." });
            attempts.delete(ip);
            sessions.delete(sessionId(request));
            const token = randomBytes(32).toString("hex");
            sessions.set(hashToken(token), { expires: now + maxSessionTime, idle: now + idleTime });
            setCookie(response, token, maxSessionTime / 1000);
            return send(response, 200, { authenticated: true });
          } finally { pendingLogins--; }
        }

        if (path === "/api/logout" && method === "POST") {
          sessions.delete(sessionId(request));
          setCookie(response, "", 0);
          return send(response, 200, { authenticated: false });
        }

        if (path === "/api/repertoire" && method === "PUT") {
          if (!authenticate(request)) return send(response, 401, { error: "Entre como administrador para alterar o repertório." });
          if (request.headers["if-match"] !== revision) return send(response, 409, { error: "O repertório mudou. Recarregue a página antes de salvar." });
          const data = await readJson(request, 12 * 1024 * 1024);
          if (!validCatalog(data)) return send(response, 400, { error: "O JSON precisa conter uma lista válida de cantos." });
          const next = JSON.stringify(data);
          const save = writes.then(async () => {
            if (!authenticate(request)) return 401;
            if (request.headers["if-match"] !== revision) return 409;
            await mkdir(dirname(catalogPath), { recursive: true });
            const tmp = catalogPath + "." + randomBytes(8).toString("hex") + ".tmp";
            try {
              await writeFile(tmp, next + "\n", { flag: "wx", mode: 0o600, flush: true });
              await rename(tmp, catalogPath);
            } finally {
              await unlink(tmp).catch(() => {});
            }
            catalog = next;
            revision = etag(next);
            response.setHeader("ETag", revision);
            return 200;
          });
          writes = save.catch(() => {});
          const result = await save;
          if (result === 401) return send(response, 401, { error: "A sessão terminou. Entre novamente." });
          if (result === 409) return send(response, 409, { error: "O repertório mudou. Recarregue a página antes de salvar." });
          return send(response, 200, { saved: true });
        }
      }

      const asset = staticFiles.get(path);
      if (!asset || !["GET", "HEAD"].includes(method)) return send(response, 404, { error: "Página não encontrada." });
      const [filename, type] = asset;
      const contents = await readFile(resolve(root, filename));
      response.setHeader("Content-Type", type + "; charset=utf-8");
      response.setHeader("Cache-Control", "no-cache");
      response.setHeader("Content-Length", contents.length);
      return response.end(method === "HEAD" ? undefined : contents);
    } catch (error) {
      if (!error.status) console.error("Falha no Canto:", error.message);
      if (!response.headersSent) send(response, error.status || 500, { error: error.status ? error.message : "Falha ao concluir a operação." });
    }
  });
  server.requestTimeout = 30_000;
  server.maxHeadersCount = 64;
  server.listen(port, host, () => console.log(`Canto em ${origin.origin}`));
}

function etag(value) {
  return '"' + createHash("sha256").update(value).digest("hex") + '"';
}

function send(response, status, value) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(typeof value === "string" ? value : JSON.stringify(value));
}

async function readJson(request, max) {
  if (request.headers["content-type"]?.split(";")[0] !== "application/json") {
    throw Object.assign(new Error("Envie os dados em JSON."), { status: 415 });
  }
  const chunks = [];
  let length = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    length += chunk.length;
    if (length > max) {
      request.resume();
      throw Object.assign(new Error("O arquivo excede o tamanho aceito."), { status: 413 });
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw Object.assign(new Error("JSON inválido."), { status: 400 });
  }
}

function validCatalog(data) {
  return data && typeof data === "object" && Array.isArray(data.musics) && data.musics.length <= 30_000 &&
    data.musics.every((record) => record && typeof record === "object" && !Array.isArray(record) &&
      typeof record.name === "string" && record.name.length <= 1000 &&
      Array.isArray(record.content) && record.content.length <= 1000 &&
      record.content.every((slide) => typeof slide === "string" && slide.length <= 50_000));
}
