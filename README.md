# FreeBeat 5.2 — Suas músicas, suas fontes

## Publicação 5.2.0 — transição de fontes

Cloudflare e os demais catálogos embutidos ficam desativados por política, inclusive em instalações antigas. A biblioteca usa repositórios Git personalizados em JSON e arquivos escolhidos pelo usuário. Extensões JavaScript remotas não são executadas. Favoritos, playlists e downloads são preservados; faixas antigas sem cópia local deixam de tocar pela nuvem.

A página /diretrizes.html e o aviso no início explicam a mudança. Em Você, o usuário pode importar arquivos, adicionar o link GitHub com playlist.json na raiz ou um link raw JSON do GitHub/GitLab, e exportar individualmente os áudios salvos no navegador. Não é um clone Git completo. Áudio local continua compartilhado entre contas no mesmo perfil de navegador.

Contas usam Firebase Authentication; fallback de senha local foi retirado e verificadores antigos são removidos do armazenamento local sem apagar a biblioteca. Histórico fica desativado até escolha explícita. Isso não constitui auditoria completa de segurança ou conformidade jurídica integral.

Flags de publicação: experiência V5 true; messaging false. Nenhuma regra ou índice Firebase é publicado nesta rodada. O servidor de origem Cloudflare não foi desligado. Consulte V5.2-STATUS.txt e PLANO-TRANSICAO-5.2.txt para validação e etapas futuras. O comunicado por e-mail é um rascunho, sem disparo.

## Histórico 5.1


## Histórico: 5.1.0 — identidade cósmica

Novo visual em obsidiana, dourado e turquesa: home, navegação, biblioteca, comunidade, player, login e componentes compartilhados. Arte original incluída no aplicativo e no shell offline. Contagens pessoais, sessões, coleções e arquivos existentes são preservados. A correção de downloads/CORS da versão 5.0.3 permanece ativa. Flags: experiência true, messaging false; Firebase sem alterações.

## Histórico: publicação 5.0.0

Visual V5, coleções pessoais com pastas/etiquetas, cópia de referências da comunidade, preparação offline com orçamento e player acessível. Biblioteca organizada permanece neste navegador e por conta; downloads de áudio usam o armazenamento compartilhado existente do navegador.

Esta publicação usa `EXPO_PUBLIC_FREEBEAT_V5_EXPERIENCE=true` e `EXPO_PUBLIC_FREEBEAT_V5_MESSAGING=false`. A comunidade e as permissões V4 são preservadas. Grupos V5, espaços/propostas e respostas/edições/reações privadas V5 permanecem desativados porque suas regras candidatas ainda não foram publicadas. Não é a ativação integral de todos os recursos sociais desenvolvidos.

Nenhum deploy Firebase faz parte da publicação web. Consulte V5-REVIEW.md para testes e limitações, e V5-STATUS.md para histórico. Novas compilações precisam das configurações públicas Firebase locais; `.env.local` e ferramentas locais não pertencem ao pacote de código.

PWA de música para celular e desktop, em Expo SDK 57, React 19.2.3 e React Native Web. Site existente: https://freebeat-pi.vercel.app/. Autenticação e comunidade usam o Firebase `freebeat-gabes-v2`. A compilação local não significa que a versão já foi publicada. Consulte V4-STATUS.md para o estado efetivo.

## Comunidade

Perfis musicais opcionais com foto tratada no aparelho, bio, frequência e cinco músicas; contas privadas, solicitações de seguidores e preferências por atividade. Feed Seguindo cronológico, descoberta pública, histórias, respostas com música e instante, duelos, sequências, encontros com presença e calendário, menções e lista privada Quero ouvir. Ocultar, silenciar, amigos próximos e bloquear têm controles separados e reversíveis.

Conversas dependem de aceitação do destinatário. Salvar músicas da conversa exige autorização das duas pessoas. Órbitas públicas/privadas têm convites, moderação, remoção e permissão de retorno, playlists colaborativas e clubes de escuta. O mural pessoal depende de aprovação. Presentes públicos são escolhidos pelo autor; cápsulas privadas anteriores continuam privadas.

Denúncias incluem apenas o conteúdo que a pessoa escolhe enviar para revisão. Moderadores autorizados podem revisar denúncias e suspender interações sociais; esse papel não permite consultar bibliotecas privadas ou conversas completas. O aplicativo não concede papéis de moderação a si próprio.

## Música e aparelhos

Percursos por intenção e familiaridade usam metadados das fontes, sem análise de humor ou BPM. O mapa privado conta inícios de reprodução, com opção de desativar/apagar o histórico. Sets locais permitem ordenar faixas, anotar e escolher sobreposições, restaurando as preferências ao terminar.

O player usa HTMLAudio e Media Session. Crossfade sobrepõe dois elementos e encerra o anterior ao pausar ou trocar manualmente. No iOS usa transição direta porque o volume do elemento é controlado pelo sistema. Equalizador de seis bandas, presets, pré-amplificação e compressor são opcionais e dependem de Web Audio/CORS. O processamento prepara arquivos de até 32 MB, com prazo de 15 segundos; fontes incompatíveis continuam pela reprodução normal. O nivelador não mede LUFS.

Salas comportam oito contas confirmadas. O anfitrião pode transmitir faixa e posição automaticamente, realizar primeira escuta com título oculto, revelar, transferir o papel, remover e permitir retorno. Convites têm link e QR gerado localmente. Participantes acompanham com consultas a cada cinco segundos enquanto a tela está visível; relógios, rede e suspensão do navegador limitam a precisão. Cada pessoa usa sua própria fonte de áudio.

Downloads ficam no IndexedDB, com limite de 64 MB por faixa e orçamento adicional escolhido. A verificação compara existência/tamanho dos arquivos e registros. Sincronização automática opcional envia apenas referências de favoritas e playlists, com remoções e mesclagem entre aparelhos; não envia áudio, histórico ou URLs privadas. Sets, arquivos e gravações permanecem locais.

## Instalar e atualizar

No Chrome Android, abra o site e use Instalar/Adicionar à tela inicial. No iPhone, use Safari → Compartilhar → Adicionar à Tela de Início. Espere a preparação da interface e baixe as músicas antes de ficar offline. Instalar não baixa o catálogo inteiro. Reprodução em segundo plano e armazenamento dependem do sistema.

A atualização preserva sessão, biblioteca e downloads. A opção nas configurações abre `/atualizar.html`, recuperando versões presas em cache sem limpar dados pessoais. Não é necessário desinstalar. Limpar dados do site apaga o armazenamento local.

Contas online do Firebase continuam válidas entre atualizações. Perfis locais antigos não são convertidos silenciosamente em contas online. Publicações antigas e novas aparecem na mesma comunidade, preservando curtidas e comentários. Nenhuma migração publica histórico ou conteúdo privado.

## Desenvolvimento e publicação

Requer Node.js 22.13 ou superior. Instale dependências conforme `pnpm-lock.yaml`, execute `pnpm typecheck` e `pnpm build`. `dist` é estática e pode ser servida por `node scripts/serve.cjs`. Configurações públicas Firebase ficam em `.env.local`, conforme `.env.example`; nunca coloque uma chave administrativa no cliente.

Permissões em `firestore.rules`; índices em `firestore.indexes.json`. Testes usam emulador oficial e contas fictícias, sem alterar usuários reais. Configure `FREEBEAT_RULES_PORT` com a porta local. Interface usa Chrome via Playwright. V4-STATUS.md registra aceite e publicação.

Spark tem cotas. Consultas paginadas, recursos sob demanda, mensagens/feed atualizados por ação e salas sem consultas ocultas. Não há promessa de capacidade ilimitada, push em segundo plano, sincronização de precisão ou download garantido de fontes que recusam CORS.

## Correção 5.0.1

Restauração tolera perfil local inválido e trata falhas sem encerrar a sessão. Abertura apresenta progresso e recuperação quando o JavaScript falha ou a restauração demora. Sessões e dados pessoais não são apagados. Validado localmente em Chrome desktop e emulação Pixel 7; confirmação no Android físico continua pendente. Detalhes em V5-STATUS.md.

## Correção 5.0.2

Corrige a tela preta reproduzida em Android físico com “sacudir para pular” habilitado: o caminho web dos gestos passa a usar a API de movimento do navegador, tolerando sensores indisponíveis. Preferências existentes são preservadas. Uma proteção React apresenta recuperação se outro componente falhar durante a abertura. A disponibilidade dos gestos continua sujeita às permissões e APIs do navegador.

## Correção 5.0.3

Downloads do catálogo deixam de reutilizar respostas de reprodução guardadas sem cabeçalhos CORS. Endereços de arquivos com # e % são corrigidos preservando os identificadores de músicas já salvas. Sessões, biblioteca e downloads existentes permanecem. Confirmados downloads integrais de 5 ESTRELAS, AI QUE LOUCURA e ADRENALINA (Kaleb) em Chrome temporário. A disponibilidade de cada arquivo depende da fonte; arquivos ausentes retornam mensagem de HTTP 404. Firebase e flags sociais preservados. Validação e limites em V5-STATUS.md.

## Correções 5.2.1

Login e cadastro voltam a rolar em telas pequenas. Todos inclui todos os repositórios e arquivos importados, independentemente das preferências de gênero. Catálogos são validados antes de salvar e informar sucesso; erro HTTP, JSON inválido e listas vazias geram mensagens claras. Links GitHub com .git e /tree/ são aceitos.

Validação: TypeScript, 12 testes de fontes, rolagem móvel de login/cadastro e importação do catálogo Eloisa com 57 faixas visíveis mesmo com preferências de gênero.
