"use strict";

const el = (id) => document.getElementById(id);
const make = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  return node;
};
const search = el("search");
const results = el("results");
const resultMenu = el("result-menu");
const enqueueMenuItem = el("enqueue-menu-item");
const slides = el("slides");
const queueList = el("queue-list");
const status = el("status");
const preview = el("preview");
const editor = el("song-editor");
const songForm = el("song-form");
const editorError = el("editor-error");
const deleteDialog = el("delete-dialog");
const confirmDelete = el("confirm-delete");
const pageSize = 60;
const titleOrder = new Intl.Collator("pt-BR", { sensitivity: "base", numeric: true, ignorePunctuation: true });
const themeToggle = el("theme-toggle");
const root = document.documentElement;

function updateThemeButton() {
  themeToggle.textContent = root.dataset.theme === "dark" ? "Modo claro" : "Modo escuro";
}

updateThemeButton();
themeToggle.onclick = () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  updateThemeButton();
  try {
    localStorage.setItem("canto-theme", theme);
  } catch {}
};

const bundledById = new Map(repertorioInicial.map((song) => [song.id, song]));
const bundledCollections = [
  { version: "bacabal-2026", prefix: "hinario-liturgico-bacabal-" },
  { version: "catanduvas-2010", prefix: "catanduvas-" }
];
const bundledHymnal = bundledCollections.map(({ version }) => version).join("+");
let repertoireDocument = { musics: repertorioInicial };
let linkedFile;
let editingSong;
let catalog;
let byId;
let selected;
let queue = [];
let cursor = -1;
let projection = { mode: "clear", text: "" };
let projectionBeforeBlack;
let matches = [];
let shown = 0;
let frame;
let popup;
let popupRender;
let channel;
let popupChannel;
let receivedRevision = 0;
let revision = 0;
const connectionId = globalThis.crypto?.randomUUID?.() ?? String(Math.random());

function normalize(value) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function tokenize(value) {
  return Array.from(value.matchAll(/[\p{L}\p{M}\p{N}]+/gu), (match) => ({
    word: normalize(match[0]), start: match.index, end: match.index + match[0].length
  }));
}

function availableSongId(record, name, used) {
  const base = typeof record.id === "string" && record.id.trim() ? record.id.trim() : name;
  let id = base;
  for (let suffix = 2; used.has(id); suffix++) id = base + "#" + suffix;
  return id;
}

function prepare(records) {
  const songs = [];
  const used = new Set();
  for (const [sourceIndex, record] of records.entries()) {
    const name = typeof record?.name === "string" ? record.name.trim() : "";
    if (!name || record.id === "template-empty") continue;
    const id = availableSongId(record, name, used);
    used.add(id);
    const artist = typeof record.artist === "string" ? record.artist.trim() : "";
    const hymnNumber = String(record.hinario_numero ?? "").trim();
    const content = Array.isArray(record.content) ? record.content.map((value) =>
      typeof value === "string" ? value.replace(/<br\s*\/?>/gi, "\n").replace(/\r\n?/g, "\n").trim() : ""
    ) : [];
    const lines = content.flatMap((value) => value.split("\n")).filter(Boolean);
    songs.push({
      id, sourceIndex, name, sortName: name.replace(/^\d{3,}\s+/, "") || name,
      artist, hymnNumber, content,
      links: validLinks(record, record.id === "natal-noite-feliz" ? bundledById.get(record.id) : undefined),
      names: tokenize(name), artists: tokenize(artist),
      lines: lines.map((line) => ({ line, tokens: tokenize(line) }))
    });
  }
  return songs;
}

const linkFields = [["YouTube", "youtube_url"], ["Letra", "letra_url"], ["Cifra", "cifra_url"]];

function validLinks(record, demo) {
  return linkFields.flatMap(([label, field]) => {
    const value = field === "cifra_url" && !String(record[field] ?? "").trim() ? demo?.cifra_url : record[field];
    try {
      const url = new URL(value);
      if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return [];
      const path = url.pathname.replace(/\/+$/, "");
      if (/^\/(?:embed|shorts|live)?$/.test(path) || !path) return [];
      if (path === "/watch" && !url.searchParams.get("v")) return [];
      return [[label, url.href]];
    } catch {
      return [];
    }
  });
}

function editDistance(a, b, limit) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  let older;
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(previous[j] + 1, row[j - 1] + 1, previous[j - 1] + Number(a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        row[j] = Math.min(row[j], older[j - 2] + 1);
      }
    }
    older = previous;
    previous = row;
  }
  return previous[b.length];
}

function grade(word, query) {
  if (word === query) return 8;
  if (query.length < 2) return 0;
  if (word.startsWith(query)) return 5;
  if (query.length > 2 && word.includes(query)) return 4;
  if (query.length < 4) return 0;
  const limit = query.length >= 8 ? 2 : 1;
  return editDistance(word, query, limit) <= limit ? 2 : 0;
}

function findMatches(query) {
  if (!query.length) return catalog.map((song) => ({ song }));
  if (query.length === 1 && /^\d+$/.test(query[0])) {
    const requestedNumber = Number(query[0]);
    const numbered = catalog.filter((song) => song.hymnNumber && Number(song.hymnNumber) === requestedNumber);
    if (numbered.length) return numbered.map((song) => ({ song }));
  }
  const cache = new Map();
  const grades = (word) => {
    if (!cache.has(word)) cache.set(word, query.map((part) => grade(word, part)));
    return cache.get(word);
  };
  const phrase = query.join(" ");
  const found = [];
  for (const song of catalog) {
    const coverage = query.map(() => false);
    function markMatches(tokens, field) {
      for (const { word } of tokens) {
        grades(word).forEach((score, index) => {
          if (score) coverage[index] = true;
          if (field) field[index] = Math.max(field[index], score);
        });
      }
    }
    markMatches(song.names);
    markMatches(song.artists);
    if (song.hymnNumber) {
      query.forEach((part, index) => {
        if (/^\d+$/.test(part) && Number(part) === Number(song.hymnNumber)) coverage[index] = true;
      });
    }
    let excerpt;
    let excerptScore = 0;
    for (const line of song.lines) {
      const field = query.map(() => 0);
      markMatches(line.tokens, field);
      const exact = query.length > 1 &&
        (" " + line.tokens.map(({ word }) => word).join(" ") + " ").includes(" " + phrase + " ");
      const score = field.reduce((sum, grade) => sum + grade, 0) + (exact ? 12 : 0);
      if (score > excerptScore) {
        excerptScore = score;
        excerpt = line;
      }
    }
    if (coverage.every(Boolean)) found.push({ song, excerpt });
  }
  return found;
}

function snippet(line, query) {
  const node = make("span", null, "snippet");
  const parts = line.tokens.filter(({ word }) => query.some((term) => grade(word, term)));
  const start = Math.max(0, (parts[0]?.start ?? 0) - 30);
  const end = Math.min(line.line.length, start + 135);
  let from = start;
  if (start) node.append("…");
  for (const part of parts) {
    if (part.start >= end) break;
    node.append(line.line.slice(from, part.start), make("mark", line.line.slice(part.start, Math.min(part.end, end))));
    from = Math.min(part.end, end);
  }
  node.append(line.line.slice(from, end));
  if (end < line.line.length) node.append("…");
  return node;
}

function resultMenuIsOpen() {
  return typeof resultMenu.showPopover === "function" && resultMenu.matches(":popover-open");
}

function closeResultMenu() {
  if (resultMenuIsOpen()) resultMenu.hidePopover();
}

function openResultMenu(event, button, song) {
  if (typeof resultMenu.showPopover !== "function") return;
  event.preventDefault();
  closeResultMenu();
  button.focus({ preventScroll: true });
  const rect = button.getBoundingClientRect();
  const keyboard = event.clientX === 0 && event.clientY === 0;
  const x = keyboard ? rect.left : event.clientX;
  const y = keyboard ? rect.bottom : event.clientY;
  enqueueMenuItem.onclick = () => {
    resultMenu.hidePopover();
    enqueueSong(song);
  };
  resultMenu.showPopover();
  const menu = resultMenu.getBoundingClientRect();
  resultMenu.style.left = Math.max(4, Math.min(x, window.innerWidth - menu.width - 4)) + "px";
  resultMenu.style.top = Math.max(4, Math.min(y, window.innerHeight - menu.height - 4)) + "px";
}

function appendResults() {
  const fragment = document.createDocumentFragment();
  for (const { song, excerpt } of matches.slice(shown, shown + pageSize)) {
    const button = make("button", null, "result");
    button.dataset.id = song.id;
    button.title = "Clique duas vezes para adicionar à fila ou use o botão direito para abrir as opções";
    button.setAttribute("aria-current", String(song === selected));
    button.append(make("strong", song.name));
    const details = [song.hymnNumber && "Nº " + song.hymnNumber, song.artist].filter(Boolean).join(" · ");
    if (details) button.append(make("small", details));
    const line = excerpt ?? song.lines[0];
    if (line) button.append(snippet(line, terms));
    button.onclick = () => select(song);
    button.ondblclick = (event) => {
      if (event.button === 0) enqueueSong(song);
    };
    button.oncontextmenu = (event) => openResultMenu(event, button, song);
    fragment.append(button);
  }
  results.append(fragment);
  shown += pageSize;
}

let terms = [];
function renderResults() {
  closeResultMenu();
  terms = [...new Set(tokenize(search.value).map(({ word }) => word))];
  matches = findMatches(terms);
  shown = 0;
  results.replaceChildren();
  results.scrollTop = 0;
  el("count").textContent = matches.length + (matches.length === 1 ? " música" : " músicas");
  if (!matches.length) results.append(make("p", "Nenhuma música encontrada.", "empty"));
  appendResults();
}

function select(song) {
  if (song !== selected) cursor = -1;
  selected = song;
  for (const button of results.querySelectorAll(".result")) {
    button.setAttribute("aria-current", String(button.dataset.id === song?.id));
  }
  el("song-title").textContent = song?.name ?? "Selecione uma música";
  el("song-info").textContent = song ? [song.hymnNumber && "Nº " + song.hymnNumber, song.artist,
    song.content.length + (song.content.length === 1 ? " slide" : " slides")].filter(Boolean).join(" · ") : "";
  el("enqueue").disabled = !song;
  el("edit-song").disabled = !song || el("new-song").disabled;
  el("delete-song").disabled = el("edit-song").disabled;
  el("links").replaceChildren();
  slides.replaceChildren();
  if (!song) return;
  for (const [label, href] of song.links) {
    const link = make("a", label);
    const icon = make("span", " ↗");
    icon.setAttribute("aria-hidden", "true");
    link.append(icon);
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    el("links").append(link);
  }
  song.content.forEach((value, index) => {
    const button = make("button", null, "slide");
    button.dataset.index = index;
    button.append(make("span", String(index + 1).padStart(2, "0"), "slide-number"),
      make("span", value || "Slide sem texto", "slide-text"));
    button.onclick = () => project(index);
    slides.append(button);
  });
  if (!song.content.length) slides.append(make("p", "Esta música não tem slides.", "empty"));
  highlightSlide();
}

function highlightSlide() {
  for (const button of slides.querySelectorAll(".slide")) {
    button.setAttribute("aria-current", String(projection.mode === "live" &&
      selected.id === projection.songId && Number(button.dataset.index) === projection.index));
  }
}

function project(index, scroll = false) {
  if (!selected || index < 0 || index >= selected.content.length) return;
  cursor = index;
  publish({ mode: "live", text: selected.content[index], songId: selected.id, name: selected.name, index });
  if (scroll) slides.querySelector('[data-index="' + index + '"]')?.scrollIntoView({ block: "nearest" });
}

function navigateSlides(event) {
  if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
  const next = event.key === "ArrowDown" || event.key === "ArrowRight";
  const previous = event.key === "ArrowUp" || event.key === "ArrowLeft";
  if (!next && !previous) return;
  event.preventDefault();
  stepSlide(next ? 1 : -1);
}

function stepSlide(offset) {
  project(cursor < 0 ? 0 : cursor + offset, true);
}

function fit(screen, text) {
  if (!text.textContent) return;
  let low = 0;
  let high = Math.min(screen.clientHeight * .21, screen.clientWidth * .1);
  const height = screen.clientHeight * .83;
  for (let step = 0; step < 15; step++) {
    const size = (low + high) / 2;
    text.style.fontSize = size + "px";
    if (text.getBoundingClientRect().height <= height && text.scrollWidth <= text.clientWidth) low = size;
    else high = size;
  }
  text.style.fontSize = low + "px";
}

function paint(screen, state, fade = false) {
  const text = screen.firstElementChild;
  screen.dataset.mode = state.mode;
  screen.dataset.hasText = String(Boolean(state.text.trim()));
  text.getAnimations().forEach((animation) => animation.cancel());
  text.textContent = state.text;
  fit(screen, text);
  if (fade && state.text && !screen.ownerDocument.defaultView.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    text.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "ease-out" });
  }
}

function publish(state) {
  if (state.mode === "black" && projection.mode !== "black") projectionBeforeBlack = projection;
  if (state.mode !== "black") projectionBeforeBlack = undefined;
  projection = state;
  el("black").setAttribute("aria-pressed", String(state.mode === "black"));
  paint(preview, state);
  el("projection-state").textContent = state.mode === "live" ? state.name + " · Slide " + (state.index + 1) :
    state.mode === "black" ? "Tela preta ativa" : "Sem texto projetado";
  highlightSlide();
  if (!popup || popup.closed) return;
  const current = ++revision;
  channel?.postMessage({ state, revision: current });
  // Some browsers partition BroadcastChannel for local files.
  setTimeout(() => {
    if (current === revision && receivedRevision < current && popup && !popup.closed) popupRender?.(state, current);
  }, channel && popupChannel ? 35 : 0);
}

function syncConnection() {
  const open = Boolean(popup && !popup.closed);
  const label = el("connection");
  label.dataset.open = String(open);
  label.textContent = open ? "Conectado" : "Fechado";
  if (!open && popupChannel) {
    popupChannel.close();
    popupChannel = undefined;
    popupRender = undefined;
  }
}

function openProjection() {
  if (popup && !popup.closed) {
    popup.focus();
    return;
  }
  popup = window.open("", "canto-" + connectionId, "popup,width=1024,height=576");
  if (!popup) {
    status.textContent = "Permita pop-ups para abrir a janela do telão.";
    return;
  }
  const doc = popup.document;
  doc.title = "Canto | Telão";
  doc.documentElement.lang = "pt-BR";
  const style = doc.createElement("style");
  const palette = getComputedStyle(preview);
  const background = palette.getPropertyValue("--projection-background").trim();
  const foreground = palette.getPropertyValue("--projection-text").trim();
  const lineHeight = palette.getPropertyValue("--projection-line-height").trim();
  style.textContent = `
    html,body{margin:0;width:100%;height:100%;background:#000;overflow:hidden}
    #screen{position:relative;height:100dvh;display:grid;place-items:center;overflow:hidden;background:#000}
    #screen[data-has-text=true]{background:${background}}
    #screen>div{width:88%;text-align:center;white-space:pre-wrap;overflow-wrap:anywhere;color:${foreground};font:650 40px/${lineHeight} Inter,system-ui,sans-serif}
    .slide-arrow{position:absolute;top:50%;transform:translateY(-50%);display:grid;place-items:center;
      width:clamp(32px,5vw,46px);height:clamp(80px,28vh,220px);padding:0;border:0;border-radius:8px;
      cursor:pointer;opacity:0;background:transparent;color:#fff}
    #screen[data-has-text=true] .slide-arrow{color:${foreground}}
    .slide-arrow:hover{opacity:.28}
    .slide-arrow:focus-visible{opacity:1;outline:2px solid #9473ed;outline-offset:2px}
    .slide-arrow::before{content:"";width:14px;height:14px;border:solid currentColor;
      border-width:0 2px 2px 0;transform:rotate(-45deg)}
    .slide-arrow.previous{left:4px}
    .slide-arrow.previous::before{transform:rotate(135deg)}
    .slide-arrow.next{right:4px}
    @media (hover:none){#screen[data-has-text=true] .slide-arrow:not(:focus-visible){opacity:.28}}
  `;
  doc.head.append(style);
  const screen = doc.createElement("main");
  screen.id = "screen";
  screen.append(doc.createElement("div"));
  for (const [direction, label, offset] of [
    ["previous", "Slide anterior", -1], ["next", "Próximo slide", 1]
  ]) {
    const button = doc.createElement("button");
    button.type = "button";
    button.className = "slide-arrow " + direction;
    button.setAttribute("aria-label", label);
    button.onclick = () => stepSlide(offset);
    button.ondblclick = (event) => event.stopPropagation();
    screen.append(button);
  }
  doc.body.replaceChildren(screen);
  popupRender = (state, current) => {
    if (current <= receivedRevision) return;
    receivedRevision = current;
    paint(screen, state, true);
  };
  try {
    popupChannel = new popup.BroadcastChannel("canto-" + connectionId);
    popupChannel.onmessage = ({ data }) => popupRender?.(data.state, data.revision);
  } catch {
    popupChannel = undefined;
  }
  popup.addEventListener("resize", () => fit(screen, screen.firstElementChild));
  function toggleFullscreen() {
    const action = doc.fullscreenElement ? doc.exitFullscreen?.() : screen.requestFullscreen?.();
    action?.catch(() => {});
  }
  popup.addEventListener("dblclick", toggleFullscreen);
  popup.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    if (event.key === "Escape") {
      if (event.repeat) return;
      if (doc.fullscreenElement) {
        doc.exitFullscreen().catch(() => {});
      } else {
        popup.close();
        syncConnection();
      }
      return;
    }
    navigateSlides(event);
    if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    if (key === "p") {
      event.preventDefault();
      if (!event.repeat) el("black").click();
    } else if (key === "f" || key === " ") {
      event.preventDefault();
      if (!event.repeat) toggleFullscreen();
    }
  });
  paint(screen, projection);
  syncConnection();
  status.textContent = "No telão, use clique duplo, F ou Espaço para tela cheia, P para alternar a tela preta e Esc para sair ou fechar.";
  popup.focus();
}

function queueButton(label, description, run) {
  const button = make("button", label);
  button.setAttribute("aria-label", description);
  button.title = description;
  button.onclick = run;
  return button;
}

function renderQueue() {
  queueList.replaceChildren();
  queue.forEach((id, index) => {
    const song = byId.get(id);
    const item = make("li", null, "queue-row");
    function move(offset) {
      const next = index + offset;
      [queue[index], queue[next]] = [queue[next], queue[index]];
      renderQueue();
      queueList.children[next]?.children[offset < 0 ? 1 : 2]?.focus();
    }
    const name = queueButton((index + 1) + ". " + song.name, "Selecionar " + song.name, () => select(song));
    const up = queueButton("↑", "Subir " + song.name, () => move(-1));
    const down = queueButton("↓", "Descer " + song.name, () => move(1));
    up.disabled = index === 0;
    down.disabled = index === queue.length - 1;
    const remove = queueButton("×", "Remover " + song.name, () => {
      queue.splice(index, 1);
      renderQueue();
      (queueList.children[Math.min(index, queue.length - 1)]?.firstElementChild ?? el("enqueue")).focus();
    });
    item.append(name, up, down, remove);
    queueList.append(item);
  });
  if (!queue.length) queueList.append(make("li", "Nenhuma música na fila.", "empty"));
  el("queue-count").textContent = String(queue.length);
  el("clear-queue").disabled = !queue.length;
}

function setCatalog(songs, savedQueue = queue, selectedId = selected?.id) {
  const firstSong = songs[0];
  catalog = songs.sort((a, b) => titleOrder.compare(a.sortName, b.sortName));
  byId = new Map(catalog.map((song) => [song.id, song]));
  queue = savedQueue.filter((id) => byId.has(id));
  select(byId.get(selectedId) ?? firstSong);
  renderResults();
  renderQueue();
}

let database;
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("canto-local", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("data");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function readSaved() {
  try {
    database = await openDatabase();
    return await new Promise((resolve, reject) => {
      const store = database.transaction("data").objectStore("data");
      const records = store.get("catalog");
      const savedQueue = store.get("queue");
      store.transaction.oncomplete = () => resolve({ records: records.result, queue: savedQueue.result });
      store.transaction.onabort = () => reject(store.transaction.error);
    });
  } catch {
    return {
      records: JSON.parse(localStorage.getItem("canto-catalog") ?? "null"),
      queue: JSON.parse(localStorage.getItem("canto-queue") ?? "null")
    };
  }
}

async function saveData(key, value, removedSongId) {
  if (!database) {
    localStorage.setItem("canto-" + key, JSON.stringify(value));
    if (removedSongId) {
      try {
        const savedQueue = JSON.parse(localStorage.getItem("canto-queue") ?? "null");
        if (Array.isArray(savedQueue) && savedQueue.includes(removedSongId)) {
          localStorage.setItem("canto-queue", JSON.stringify(savedQueue.filter((id) => id !== removedSongId)));
        }
      } catch {
        // Opening a saved queue also filters references to deleted songs.
      }
    }
    return;
  }
  await new Promise((resolve, reject) => {
    const transaction = database.transaction("data", "readwrite");
    const store = transaction.objectStore("data");
    store.put(value, key);
    if (removedSongId) {
      const request = store.get("queue");
      request.onsuccess = () => {
        const savedQueue = request.result;
        if (Array.isArray(savedQueue) && savedQueue.includes(removedSongId)) {
          store.put(savedQueue.filter((id) => id !== removedSongId), "queue");
        }
      };
    }
    transaction.oncomplete = resolve;
    transaction.onabort = () => reject(transaction.error);
  });
}

function saveRepertoire(data, removedSongId) {
  return saveData("catalog", { document: data, bundledHymnal }, removedSongId);
}

function loadRepertoire(record) {
  if (Array.isArray(record?.document?.musics)) {
    return { document: record.document, bundledVersion: String(record.bundledHymnal ?? "") };
  }
  if (Array.isArray(record)) return { document: { musics: record }, bundledVersion: "" };
  if (Array.isArray(record?.musics)) return { document: record, bundledVersion: "" };
  return { document: { musics: repertorioInicial }, bundledVersion: bundledHymnal };
}

function addBundledHymns(data, bundledVersion) {
  if (bundledVersion === bundledHymnal) return data;
  const savedIds = new Set(data.musics.map((song) => song?.id));
  const usesBundledRepertoire = data.musics.some((song) => typeof song?.name === "string" &&
    song.name.trim() && bundledById.has(song.id));
  if (!usesBundledRepertoire) return data;

  const applied = new Set(bundledVersion.split("+"));
  const additions = bundledCollections.flatMap(({ version, prefix }) => {
    if (applied.has(version)) return [];
    const collection = repertorioInicial.filter((song) => song.id.startsWith(prefix));
    return collection.some((song) => savedIds.has(song.id)) ? [] : collection;
  });
  if (!additions.length) return data;

  const songs = data.musics.map((song) => {
    const bundled = bundledById.get(song?.id);
    return bundled?.hinario_numero && !song.hinario_numero ?
      { ...song, hinario_numero: bundled.hinario_numero } : song;
  });
  return { ...data, musics: [...songs, ...additions] };
}

function setRepertoireBusy(busy) {
  for (const id of ["import", "export", "new-song"]) el(id).disabled = busy;
  el("edit-song").disabled = busy || !selected;
  el("delete-song").disabled = busy || !selected;
}

async function importRepertoire(file, handle) {
  setRepertoireBusy(true);
  status.textContent = "Importando " + file.name + "…";
  try {
    const source = await file.text();
    let data;
    try {
      data = JSON.parse(source.replace(/^\uFEFF/, ""));
    } catch {
      throw new Error("O arquivo não contém JSON válido.");
    }
    if (!Array.isArray(data?.musics)) throw new Error('O JSON deve conter um array na propriedade "musics".');
    const songs = prepare(data.musics);
    if (!songs.length) throw new Error("O arquivo não contém músicas com nome preenchido.");
    try {
      await saveRepertoire(data);
    } catch {
      throw new Error("O navegador não conseguiu salvar o repertório.");
    }
    repertoireDocument = data;
    linkedFile = handle ? { handle, source } : undefined;
    search.value = "";
    setCatalog(songs);
    status.textContent = songs.length + " músicas importadas e salvas neste navegador." +
      (linkedFile ? " Arquivo vinculado: " + file.name + "." : "");
  } catch (error) {
    status.textContent = error.message;
  } finally {
    setRepertoireBusy(false);
  }
}

el("import").onclick = async () => {
  if (typeof window.showOpenFilePicker === "function") {
    try {
      const [handle] = await window.showOpenFilePicker({
        types: [{ description: "Repertório JSON", accept: { "application/json": [".json"] } }]
      });
      await importRepertoire(await handle.getFile(), handle);
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  el("file").click();
};
el("file").onchange = (event) => {
  const file = event.target.files[0];
  event.target.value = "";
  if (file) importRepertoire(file);
};

function encodeRepertoire(data) {
  return JSON.stringify(data, null, 2) + "\n";
}

el("export").onclick = () => {
  const url = URL.createObjectURL(new Blob([encodeRepertoire(repertoireDocument)], { type: "application/json" }));
  const link = make("a");
  link.href = url;
  link.download = "musics-atualizado.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
};

function openSongEditor(song) {
  editingSong = song;
  songForm.reset();
  songForm.querySelector("details").open = false;
  el("delete-song").hidden = !song;
  editorError.hidden = true;
  el("editor-title").textContent = song ? "Editar canto" : "Novo canto";
  el("save-song").textContent = song ? "Salvar alterações" : "Salvar canto";
  if (song) {
    const inputs = songForm.elements;
    const original = repertoireDocument.musics[song.sourceIndex];
    const originalLinks = new Map(validLinks(original));
    inputs.namedItem("name").value = song.name;
    inputs.namedItem("artist").value = song.artist;
    inputs.namedItem("lyrics").value = song.content.join("\n\n");
    for (const [label, field] of linkFields) {
      inputs.namedItem(field).value = originalLinks.get(label) ?? "";
    }
  }
  el("editor-destination").textContent = linkedFile ?
    "O canto será salvo neste navegador e no arquivo " + linkedFile.handle.name + ", se a gravação for autorizada." :
    "O canto será salvo neste navegador. Use Baixar JSON para guardar o repertório atualizado.";
  editor.showModal();
}
el("new-song").onclick = () => openSongEditor();
el("edit-song").onclick = () => openSongEditor(selected);
el("cancel-song").onclick = () => editor.close();
editor.addEventListener("cancel", (event) => {
  if (el("save-song").disabled) event.preventDefault();
});

async function writeLinkedRepertoire(file, source) {
  const current = await file.handle.getFile();
  if (await current.text() !== file.source) {
    throw new Error("O arquivo foi alterado fora do Canto. Baixe o JSON atualizado para conferir as duas versões.");
  }
  const writable = await file.handle.createWritable();
  try {
    await writable.write(source);
    await writable.close();
  } catch (error) {
    await writable.abort().catch(() => {});
    throw error;
  }
  file.source = source;
}

async function repertoireSaveMessage(file, permission, data, action) {
  const localMessage = action + " neste navegador.";
  if (!file) return localMessage;
  if (permission !== "granted") return localMessage + " Para salvar uma cópia do arquivo, use Baixar JSON.";
  try {
    await writeLinkedRepertoire(file, encodeRepertoire(data));
    return action + " no arquivo " + file.handle.name + " e neste navegador.";
  } catch {
    linkedFile = undefined;
    return localMessage + " O arquivo vinculado não foi atualizado. Use Baixar JSON.";
  }
}

songForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (el("save-song").disabled) return;
  editorError.hidden = true;
  const fields = new FormData(songForm);
  const name = fields.get("name").trim();
  const lyrics = fields.get("lyrics").replace(/<br\s*\/?>/gi, "\n").trim();
  if (!name || !lyrics) {
    editorError.textContent = "Preencha o nome do canto e a letra.";
    editorError.hidden = false;
    return;
  }
  const original = editingSong ? repertoireDocument.musics[editingSong.sourceIndex] : undefined;
  const originalLinks = new Map(original ? validLinks(original) : []);
  const links = Object.fromEntries(linkFields.map(([, field]) => [field, fields.get(field).trim()]));
  if (validLinks(links).length !== Object.values(links).filter(Boolean).length) {
    editorError.textContent = "Use o endereço completo de um vídeo, cifra ou letra nos links preenchidos.";
    editorError.hidden = false;
    return;
  }
  const record = {
    ...original,
    id: original && typeof original.id === "string" && original.id.trim() ? original.id :
      editingSong?.id ?? "canto-" + (crypto.randomUUID?.() ?? Date.now() + "-" + Math.random().toString(36).slice(2)),
    name,
    artist: fields.get("artist").trim(),
    ...links,
    content: editingSong && lyrics === editingSong.content.join("\n\n").trim() ? original.content :
      lyrics.split(/\n(?:[^\S\n]*\n)+/).map((verse) => verse.trim().replace(/\n/g, "<br>"))
  };
  for (const [label, field] of linkFields) {
    if (original && Object.hasOwn(original, field) && links[field] === (originalLinks.get(label) ?? "")) {
      record[field] = original[field];
    }
  }

  const musics = [...repertoireDocument.musics];
  const sourceIndex = editingSong?.sourceIndex ?? musics.length;
  musics[sourceIndex] = record;
  const data = { ...repertoireDocument, musics };
  const songs = prepare(musics);
  const song = songs.find((item) => item.sourceIndex === sourceIndex);
  const file = linkedFile;
  el("save-song").disabled = true;
  el("cancel-song").disabled = true;
  setRepertoireBusy(true);
  try {
    const permission = file ? await file.handle.requestPermission({ mode: "readwrite" }).catch(() => "denied") : "";
    try {
      await saveRepertoire(data);
    } catch {
      throw new Error("O navegador não conseguiu salvar o canto. A letra continua no formulário.");
    }
    repertoireDocument = data;
    search.value = song.name;
    setCatalog(songs, queue, song.id);
    const message = await repertoireSaveMessage(file, permission, data, "Canto salvo");
    editor.close();
    status.textContent = message;
  } catch (error) {
    editorError.textContent = error.message;
    editorError.hidden = false;
  } finally {
    el("save-song").disabled = false;
    el("cancel-song").disabled = false;
    setRepertoireBusy(false);
    if (!editor.open) el(editingSong ? "edit-song" : "new-song").focus();
  }
});

el("delete-song").onclick = () => {
  if (!editor.open || !editingSong) return;
  el("delete-description").textContent = "“" + editingSong.name + "” será removido do repertório e da fila." +
    (linkedFile ? " A exclusão também será gravada no JSON vinculado se o navegador autorizar." : "");
  el("delete-error").hidden = true;
  deleteDialog.showModal();
};
el("cancel-delete").onclick = () => deleteDialog.close();
deleteDialog.addEventListener("cancel", (event) => {
  if (confirmDelete.disabled) event.preventDefault();
});

el("delete-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const song = editingSong;
  if (!editor.open || !deleteDialog.open || !song || confirmDelete.disabled) return;
  const previousSongs = new Map(catalog.map((item) => [item.sourceIndex, item]));
  const used = new Set();
  const musics = repertoireDocument.musics.flatMap((record, index) => {
    if (index === song.sourceIndex) return [];
    const previous = previousSongs.get(index);
    if (!previous) return [record];
    const id = availableSongId(record, previous.name, used);
    used.add(previous.id);
    return [id === previous.id ? record : { ...record, id: previous.id }];
  });
  const data = { ...repertoireDocument, musics };
  const songs = prepare(musics);
  const file = linkedFile;
  el("delete-error").hidden = true;
  confirmDelete.disabled = true;
  el("cancel-delete").disabled = true;
  setRepertoireBusy(true);
  try {
    const permission = file ? await file.handle.requestPermission({ mode: "readwrite" }).catch(() => "denied") : "";
    await saveRepertoire(data, song.id);
    repertoireDocument = data;
    setCatalog(songs, queue.filter((id) => id !== song.id));
    if (projectionBeforeBlack?.songId === song.id) projectionBeforeBlack = undefined;
    if (projection.songId === song.id) publish({ mode: "clear", text: "" });
    status.textContent = await repertoireSaveMessage(file, permission, data, "Canto excluído");
    deleteDialog.close();
    editor.close();
  } catch {
    el("delete-error").textContent = "O navegador não conseguiu concluir a exclusão.";
    el("delete-error").hidden = false;
  } finally {
    confirmDelete.disabled = false;
    el("cancel-delete").disabled = false;
    setRepertoireBusy(false);
    if (!deleteDialog.open) search.focus();
  }
});

function enqueueSong(song) {
  if (!song) return;
  queue.push(song.id);
  renderQueue();
  queueList.scrollTop = queueList.scrollHeight;
  status.textContent = "“" + song.name + "” foi adicionado à fila.";
}
el("enqueue").onclick = () => enqueueSong(selected);
el("save").onclick = async () => {
  try {
    await saveData("queue", [...queue]);
    status.textContent = "Fila salva neste navegador.";
  } catch {
    status.textContent = "O navegador não conseguiu salvar a fila.";
  }
};
el("clear-queue").onclick = async () => {
  const previous = queue;
  queue = [];
  renderQueue();
  try {
    await saveData("queue", []);
    status.textContent = "Fila limpa.";
  } catch {
    if (!queue.length) {
      queue = previous;
      renderQueue();
    }
    status.textContent = "O navegador não conseguiu limpar a fila salva.";
  }
};

search.addEventListener("input", () => {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(renderResults);
});
results.addEventListener("scroll", () => {
  closeResultMenu();
  if (shown < matches.length && results.scrollTop + results.clientHeight >= results.scrollHeight - 140) appendResults();
});
el("open-screen").onclick = openProjection;
el("black").onclick = () => publish(projection.mode === "black" ?
  projectionBeforeBlack ?? { mode: "clear", text: "" } : { mode: "black", text: "" });
el("clear").onclick = () => publish({ mode: "clear", text: "" });

document.addEventListener("keydown", (event) => {
  if (editor.open || deleteDialog.open || resultMenuIsOpen() ||
      event.defaultPrevented || event.isComposing) return;
  const key = event.key.toLowerCase();
  const editing = event.target instanceof HTMLElement && (event.target.matches("input,textarea,select") || event.target.isContentEditable);
  if ((key === "k" && (event.ctrlKey || event.metaKey) && !event.altKey) ||
      (key === "/" && !editing && !event.ctrlKey && !event.metaKey && !event.altKey)) {
    event.preventDefault();
    search.focus();
    search.select();
    return;
  }
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (key === "escape" && event.target === search) {
    event.preventDefault();
    search.blur();
    return;
  }
  if (key === "enter" && event.target === search && matches.length) {
    event.preventDefault();
    select(matches[0].song);
    slides.firstElementChild?.focus();
    return;
  }
  if (editing) return;
  navigateSlides(event);
  switch (key) {
    case "p":
      if (!event.repeat) el("black").click();
      break;
    case "c":
    case "escape":
      el("clear").click();
      break;
  }
});

try {
  channel = new BroadcastChannel("canto-" + connectionId);
} catch {
  channel = undefined;
}
new ResizeObserver(() => fit(preview, preview.firstElementChild)).observe(preview);
setInterval(syncConnection, 500);
window.addEventListener("pagehide", (event) => {
  if (!event.persisted && popup && !popup.closed) popup.close();
});

setCatalog(prepare(repertorioInicial));
publish(projection);
setRepertoireBusy(true);
el("save").disabled = true;
readSaved().then(async (saved) => {
  const { document, bundledVersion } = loadRepertoire(saved.records);
  repertoireDocument = addBundledHymns(document, bundledVersion);
  const songs = repertoireDocument.musics === repertorioInicial ? catalog : prepare(repertoireDocument.musics);
  setCatalog(songs, Array.isArray(saved.queue) ? saved.queue : []);
  if (repertoireDocument !== document) {
    await saveRepertoire(repertoireDocument);
    status.textContent = "Hinário incluído no repertório deste navegador.";
  }
}).catch(() => {
  status.textContent = "O armazenamento local está indisponível neste navegador.";
}).finally(() => {
  setRepertoireBusy(false);
  el("save").disabled = false;
});
