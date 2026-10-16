# FreeBeat V3 — Órbitas

Implementado: navegação com cinco destinos, identidade lima/violeta, descoberta temporizada e metadados ocultos, seleções por regras e escutas recentes, constelações por gênero, pontes editoriais, passaporte por inícios de reprodução, comparação de gravações por título, revisão não destrutiva de duplicatas, salas por código com fila votável, sincronização manual por estado do anfitrião, cápsulas futuras e bilhetes para até oito contas, contribuições individuais, afinidades opcionais, comentários por instante, backup manual privado e temas locais.

Validação: TypeScript; 20 testes de áudio e lógica; 3 testes de regras no emulador oficial Firestore; 1 teste da interface mobile com autenticação e dados simulados. Capturas em tests/v3-home-mobile.png e tests/v3-discover-mobile.png.

Limites: salas consultam estado a cada 10s quando visíveis e sincronizam áudio por ação explícita; não há sincronização contínua de precisão. Pontes e gravações usam metadados, sem análise de áudio/BPM. Passaporte conta inícios, não escuta completa. Backup é manual e não transfere áudio nem URLs privadas. Os recursos sociais precisam de internet. Equalizador DSP, sets com transições editáveis e sincronização automática de toda a biblioteca permanecem pendentes; não são anunciados como implementados. A visão V3 completa não deve ser considerada encerrada por esta entrega.

Regras novas autorizadas pelo proprietário nesta conversa. Nenhum dado real foi apagado pelos testes; testes usam demo-freebeat-v3 local.

Publicação confirmada em 15/10/2026: commit 8271fd3995fa2e60561e6588d89754391ec4d55c, Vercel Ready em freebeat-pi.vercel.app, bundle index-fc17a2eb35b608a73b51b61bcb1614d3.js. Interface principal e descoberta verificadas com a sessão gabes preservada; consulta de salas concluída sem mensagem de erro. Regras Firebase publicadas após autorização. Criação e isolamento entre participantes foram validados no emulador, não por novas contas reais em produção.

Correção de atualização mobile: worker ativa o roteamento novo após concluir o cache, sem forçar recarga das janelas abertas; página atualizar.html verifica e reinicia por ação do usuário. Teste de migração com janela antiga aberta preservou localStorage e áudio IndexedDB; seis testes PWA passaram novamente.
