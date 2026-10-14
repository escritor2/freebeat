# FreeBeat PWA para celular

Projeto separado, baseado na interface e nos serviços do aplicativo mobile em Expo SDK 57. O player web usa HTMLAudio e Media Session, sem depender do player nativo Android ou do executável desktop.

## Abrir no computador

Abra `Iniciar-PWA.bat` e acesse o endereço exibido, normalmente http://localhost:4173. A pasta `dist` já contém uma compilação pronta; não é necessário instalar dependências para servir essa cópia. O iniciador precisa do Node.js e aceita o runtime local do Codex como alternativa.

## Instalar no celular

1. Hospede **o conteúdo de `dist`** na raiz de um domínio com HTTPS (ex.: Cloudflare Pages, hospedagem estática própria).
2. Abra o endereço no Chrome do Android e use “Instalar aplicativo”/“Adicionar à tela inicial”, ou o botão Instalar quando oferecido.
3. Aguarde a mensagem de preparação offline; baixe as músicas que deseja ouvir sem internet.
4. Feche e reabra sem conexão para confirmar o funcionamento no seu celular.

No iPhone, use Safari → Compartilhar → Adicionar à Tela de Início. O comportamento da reprodução em segundo plano depende do navegador/sistema e precisa de teste no aparelho.

Não abra `index.html` diretamente como arquivo. Um endereço HTTP da rede local no celular não oferece o mesmo suporte a instalação/service worker de um domínio HTTPS. `localhost` é adequado para testes no próprio computador.

## O que foi adaptado

- Instalação PWA, ícones próprios, janela standalone e cache da interface para abrir offline.
- Downloads de áudio e metadados no IndexedDB, publicados juntos por transação. Falhas preservam a cópia anterior.
- Downloads sequenciais, duplicação evitada, limite de 64 MB por música, prazo de inatividade de 30 segundos e rejeição de páginas HTML/JSON.
- Reprodução local por Blob, seek, controles do player e integração Media Session quando suportada pelo navegador.
- Biblioteca, gêneros, fontes, favoritos, playlists e sessões reaproveitados da base mobile.
- Catálogos JSON personalizados/GitHub com URLs relativas e cache local por catálogo.
- Aba Baixadas recupera os arquivos salvos mesmo quando o catálogo remoto não está disponível.
- Importação de arquivos de áudio selecionados pelo usuário, sem varrer o armazenamento do celular. Cópias ficam no armazenamento do PWA.
- Confirmações e mensagens adaptadas para web, indicação de conexão e solicitação de armazenamento persistente.
- Gravações têm persistência web no IndexedDB; gravação por microfone exige permissão e teste adicional em aparelhos reais.

Instalar o PWA não baixa o catálogo de músicas inteiro. As fontes precisam permitir acesso pelo navegador (CORS); permitir streaming não significa permitir o download via fetch. A fonte Git é consumida como catálogo JSON/URLs HTTP, sem executar `git clone` no aparelho.

O navegador controla a quota e pode negar armazenamento persistente. Limpar os dados do site remove contas locais, preferências, músicas e gravações. “Limpar cache da playlist” preserva os downloads. Limpeza geral de downloads remove apenas cópias do tipo download, preservando arquivos importados e gravações.

## Contas

O cadastro principal herdado da base é **local neste navegador/aparelho**; não é uma conta online compartilhada. Não garante isolamento dos downloads entre os perfis locais. A integração de backup Supabase existente foi preservada, mas não foi configurada nem validada nesta entrega. `supabase/schema.sql` e `.env.example` estão disponíveis para uma configuração posterior; nunca coloque uma chave service-role em código web.

## Desenvolvimento

Instale Node.js 22.13 ou superior e as dependências com `npm install`.

```text
npm run web
npm run typecheck
npm run build
npm run preview
npm test
```

`npm run build` exporta Expo para web e gera um service worker com a lista real dos arquivos compilados. Hospedagem pressupõe a raiz `/`; uma subpasta exige ajustar manifest, links e escopo. Atualizações aguardam fechar as janelas existentes, para preservar a reprodução ativa.

Os testes usam Chrome instalado e Playwright. Nesta entrega foram executadas seis verificações automatizadas: download/duplicação, respostas inválidas/limite, rollback, áudio offline após reload/seek/volume, remoção, e interface compilada com cadastro, onboarding, música offline e favoritos persistidos. Testes de interface usam viewport 390 × 844; não substituem teste em Android/iPhone físico, tela bloqueada, interrupções por chamadas ou restrições de bateria.

Veja `VALIDACAO.md` para o resultado da preparação. Nenhum domínio foi publicado nesta entrega.
