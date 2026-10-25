# Acervo reservado

Desativado por padrão, inclusive após atualizar. Em Você > Configurações avançadas > Acervo reservado, informe a única senha compartilhada, de pelo menos 10 caracteres. Nenhum usuário cria uma senha própria para este recurso. A ativação vale pela sessão do app; ao reabrir será necessário informar a senha. O servidor limita a autorização a sete dias. Sair da conta ou desativar encerra o cookie neste navegador. Downloads já feitos continuam locais e exportáveis.

## Configuração do administrador

1. Execute `node scripts/configure-archive.cjs` no terminal e escolha a senha sem compartilhá-la no chat. O comando não grava a senha. Guarde os três valores gerados num local privado.
2. Crie um bucket R2 privado com o catálogo JSON e os áudios. Não altere nem exclua os arquivos originais durante a migração. Publique `worker/archive-origin.mjs` num Worker e vincule o bucket como `ARCHIVE_BUCKET`. Configure o segredo `ARCHIVE_ORIGIN_TOKEN` nesse Worker.
3. Na Vercel, configure `ARCHIVE_PASSWORD_HASH`, `ARCHIVE_SESSION_SECRET`, `ARCHIVE_ORIGIN_TOKEN` e `ARCHIVE_REVISION`. `ARCHIVE_CATALOG_URL` aponta para o `playlist.json` do Worker privado. Caso o JSON antigo contenha URLs absolutas do bucket público, defina `ARCHIVE_LEGACY_ORIGIN` com a origem HTTPS antiga para remapeá-las ao Worker. Apenas áudios da mesma origem são aceitos. Links de outros provedores não entram neste acervo.
4. Publique os diretórios `api/` e `server/` na raiz do projeto Vercel junto ao pacote estático. O Worker é uma publicação separada no Cloudflare. Não coloque segredos em variáveis `EXPO_PUBLIC_*`, arquivos versionados ou no JavaScript do navegador.
5. Configure no Firewall/WAF da Vercel uma limitação distribuída de tentativas para POST `/api/archive?route=unlock` (cinco tentativas por IP a cada 15 minutos). A função também possui uma proteção local por instância; ela não substitui o limite distribuído.
6. Teste senha errada, senha correta, catálogo, reprodução, avanço na faixa, download, desativação e nova abertura. Os endpoints sem configuração retornam 503; sem autorização, catálogo e áudio retornam 401.
7. Para que links antigos não contornem a proteção fora do app, desative o acesso público do bucket antigo depois de confirmar a migração. Isso não é realizado automaticamente e afeta quem ainda usa esses links.

Trocar `ARCHIVE_PASSWORD_HASH` ou incrementar `ARCHIVE_REVISION` e republicar revoga as autorizações anteriores no próximo pedido. Isso não apaga cópias baixadas nem interrompe bytes já entregues de uma transmissão em andamento. Não há garantia de impedir que alguém compartilhe a senha ou um áudio já baixado.

Referência do armazenamento privado e das leituras parciais: https://developers.cloudflare.com/r2/api/workers/workers-api-reference/
