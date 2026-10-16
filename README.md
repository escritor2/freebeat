# FreeBeat V3 — Órbitas

Implementado: navegação com cinco destinos, identidade lima/violeta, descoberta temporizada e metadados ocultos, seleções por regras e escutas recentes, constelações por gênero, pontes editoriais, passaporte por inícios de reprodução, comparação de gravações por título, revisão não destrutiva de duplicatas, salas por código com fila votável, sincronização manual por estado do anfitrião, cápsulas futuras e bilhetes para até oito contas, contribuições individuais, afinidades opcionais, comentários por instante, backup manual privado e temas locais.

Validação: TypeScript; 20 testes de áudio e lógica; 3 testes de regras no emulador oficial Firestore; 1 teste da interface mobile com autenticação e dados simulados. Capturas em tests/v3-home-mobile.png e tests/v3-discover-mobile.png.

Limites: salas consultam estado a cada 10s quando visíveis e sincronizam áudio por ação explícita; não há sincronização contínua de precisão. Pontes e gravações usam metadados, sem análise de áudio/BPM. Passaporte conta inícios, não escuta completa. Backup é manual e não transfere áudio nem URLs privadas. Os recursos sociais precisam de internet. Equalizador DSP, sets com transições editáveis e sincronização automática de toda a biblioteca permanecem pendentes; não são anunciados como implementados. A visão V3 completa não deve ser considerada encerrada por esta entrega.

Regras novas autorizadas pelo proprietário nesta conversa. Nenhum dado real foi apagado pelos testes; testes usam demo-freebeat-v3 local.

Site: https://freebeat-pi.vercel.app/
Pacote dist: freebeat-sites-deploy.tar.gz. Código completo: freebeat-v2-source.tar.gz (nome mantido por compatibilidade). Sem arquivos de ambiente, node_modules ou ferramentas locais de teste.
