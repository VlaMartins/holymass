# Canto

Painel para buscar cantos, preparar a fila e projetar letras. Abra `index.html` direto da pasta para operar offline com o repertório incluído. Quando a versão online já tiver sido carregada no navegador, o painel também pode abrir offline com o último repertório recebido.

## Administração online

O painel e a API são servidos pelo mesmo processo Node.js. Use Node.js 22 ou mais recente. O servidor fornece o repertório ao operador e reserva a alteração para uma sessão administrativa. A fila fica no navegador do operador.

1. Execute `npm run senha` em um terminal e informe a senha administrativa duas vezes. O comando retorna um verificador. Guarde-o como variável secreta `CANTO_ADMIN_HASH` no ambiente da hospedagem.
2. Configure `CANTO_ORIGIN` com o endereço HTTPS público do aplicativo, como `https://canto.exemplo.org`. Hospede o Canto na raiz desse endereço. Use um serviço Node.js atrás de um proxy HTTPS que encaminhe apenas as solicitações HTTPS ao processo.
3. Configure `HOST=0.0.0.0` se o servidor estiver dentro de um contêiner. O processo usa a porta informada em `PORT`, com padrão `3000`.
4. Mantenha um volume persistente e aponte `CANTO_DATA_FILE` para o `musics.json` nesse volume. Por padrão, o servidor usa `Extras/data/musics.json`. Na primeira abertura, a base inicial vem do `musics.json` que acompanha o app. Faça cópias do arquivo persistente.
5. Inicie com `npm start`. Rode uma instância do processo para manter o catálogo e as sessões consistentes.

Para testar no computador, use `npm start` com o verificador no ambiente e abra `http://127.0.0.1:3000`. Acesse **Administração** para cadastrar, editar, importar ou excluir. Os demais computadores recebem as alterações ao abrir ou recarregar o painel.

Os arquivos do GitHub podem ser usados como fonte da hospedagem. A API de administração precisa de uma hospedagem capaz de executar Node.js. As alterações feitas no painel ficam no arquivo persistente do servidor. O botão **Baixar JSON** exporta o repertório para backup ou para atualizar o arquivo mantido no repositório.

A pasta `Extras/` guarda os dados privados, fontes e backups locais e deve ficar fora do upload.
