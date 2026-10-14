# FreeBeat PWA

Aplicativo publicado: https://freebeat-pi.vercel.app/

## Conteúdo deste repositório

Este é o repositório privado de publicação. Ele contém o pacote web compilado `freebeat-sites-deploy.tar.gz` e a configuração `vercel.json`. O código-fonte completo permanece na pasta `FreeBeat-PWA` da Área de Trabalho e ainda precisa ser sincronizado para este repositório: a ferramenta de comandos locais ficou indisponível durante a publicação.

## Publicação na Vercel

O projeto Vercel `freebeat` está conectado à branch `main`. A configuração extrai o pacote com `tar -xzf freebeat-sites-deploy.tar.gz` e publica a pasta `dist`, sem instalar dependências ou recompilar. Novos commits acionam a integração da Vercel. Para atualizar o aplicativo, exporte uma nova versão a partir do código-fonte e substitua o pacote compilado.

## Instalar no celular

Abra o site no Chrome do Android e use Instalar aplicativo ou Adicionar à tela inicial. No iPhone, use Safari e Compartilhar → Adicionar à Tela de Início. Aguarde a preparação offline e baixe as músicas desejadas antes de ficar sem internet.

O cadastro principal é local no navegador. As contas e downloads do endereço anterior não são transferidos automaticamente para este domínio. Fontes remotas precisam permitir acesso CORS. Limpar os dados do site apaga os dados locais.

## Verificação

A compilação passou em seis testes locais no Chrome, incluindo persistência, áudio offline, rollback e favoritos após recarregar. A página inicial foi aberta no endereço da Vercel. Instalação e reprodução com tela bloqueada ainda exigem teste em celular físico.
