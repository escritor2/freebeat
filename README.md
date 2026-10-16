# FreeBeat — prévia V3

PWA: https://freebeat-pi.vercel.app/

Este repositório privado publica a compilação em `freebeat-sites-deploy.tar.gz` na Vercel. O pacote já inclui o visual e o service worker; o build da Vercel apenas extrai `dist`.

`freebeat-v2-source.tar.gz` contém o código completo correspondente, incluindo dependências declaradas, lockfile, testes e regras Firestore. Não contém node_modules, arquivos de ambiente ou chaves privadas. Para reconstruir, extraia numa pasta, preencha as configurações públicas de `.env.example`, execute `pnpm install --frozen-lockfile` e `pnpm build`.

A prévia V2 conecta Firebase Authentication e Firestore no projeto `freebeat-gabes-v2`. A configuração web do Firebase é pública por definição; a proteção é feita por Authentication e regras Firestore. Nunca inclua credenciais de conta de serviço no cliente.

Inclui início pessoal, cápsulas locais, planejamento de downloads para viagem e comunidade inicial com recomendações, comentários e curtidas. Cadastro online exige internet; a participação na comunidade exige confirmação do e-mail. Perfis antigos eram locais: não há migração automática de senha. Favoritos e playlists de contas online ficam separados localmente; sincronização completa entre aparelhos ainda está em desenvolvimento. Downloads continuam no dispositivo.

Dez testes passaram na compilação, incluindo áudio offline, rollback, persistência, orçamento de viagem e separação de favoritos por conta. A API rejeitou acesso ao banco sem autenticação (403). Cadastro com e-mail real, confirmação e interação entre duas contas ainda exigem validação funcional. Regras foram publicadas pelo proprietário no Firebase.

Os arquivos antigos em `web` e `scripts/build-static.cjs` são preservados como histórico e não são mais usados pelo build atual.


Prévia V3: descoberta às cegas, seleções locais com regras, constelações por gênero e revisão de possíveis duplicatas. Comunidade permite listar usuários ocultados e reexibir uma pessoa. O arquivo V3-STATUS.md dentro do pacote de código diferencia o que está implementado da visão ainda pendente. As experiências não fazem análise sonora nem sincronização em grupo.

Validação real anterior: publicação pela conta gabes e leitura do post de Isaac persistiram após recarregar. A reexibição individual deve ser validada após esta implantação.
