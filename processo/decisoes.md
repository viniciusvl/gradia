# Registro de decisões

Registrar decisões relevantes, inclusive as tomadas em reunião presencial. Recomenda-se 3–5 por marco.

## DEC-001 — Progresso do aluno salvo no navegador, sem cadastro
- **Data:** Marco II (nov/2026)
- **Problema / necessidade:** o aluno precisa reencontrar as disciplinas que marcou quando voltar ao site. A primeira versão do requisito ("manter o grafo salvo em cookies") era vaga.
- **Alternativas consideradas:** (A) conta de aluno com login; (B) cookies; (C) armazenamento local do navegador (cookies ou LocalStorage).
- **Critérios e argumentos:** não exigir cadastro do aluno; não guardar dados pessoais; simplicidade de implementação.
- **Decisão e justificativa:** C. O progresso fica no navegador e é recuperado em acessos futuros sem login. A desvantagem aceita é que o progresso não acompanha o aluno em outro dispositivo.
- **Participantes e contribuições:** equipe, na revisão do Marco II
- **Divergências / pendências:** avisar o aluno de que o progresso é local? (ver RF-008)
- **Impacto:** RF-008, UC-001, UC-002
- **Issue / PR:** [link]

## DEC-002 — Elicitação por documentos, brainstorm e protótipo; entrevistas na validação
- **Data:** Marco II (nov/2026)
- **Problema / necessidade:** o plano do Marco I previa leitura de documentos e entrevistas com alunos.
- **Alternativas consideradas:** (A) fazer as entrevistas antes do Marco II; (B) levantar a primeira lista com documentos, brainstorm e protótipo e levar as entrevistas para a validação.
- **Critérios e argumentos:** os PPCs trazem a estrutura que todo curso tem (disciplinas, carga horária e pré-requisitos); com o protótipo pronto, a entrevista pode testar tarefas reais.
- **Decisão e justificativa:** B. As entrevistas viraram o primeiro passo depois do Marco II (ENT-001, VAL-001).
- **Participantes e contribuições:** equipe
- **Divergências / pendências:** —
- **Impacto:** capítulos 2 e 7
- **Issue / PR:** [link]

## DEC-003 — Prototipar primeiro RF-001 a RF-003 e RF-005 a RF-007
- **Data:** Marco II (nov/2026)
- **Problema / necessidade:** escolher quais requisitos entrar no primeiro protótipo.
- **Alternativas consideradas:** prototipar todos os RF; prototipar só a visão do aluno; prototipar a visão do aluno e a do gestor.
- **Critérios e argumentos:** (1) são o núcleo do produto: sem grafo e progresso não existe Gradia; (2) são o maior risco: é preciso saber cedo se o aluno entende o grafo; (3) respondem à matriz CSD: só usando dá para saber se o sistema é intuitivo.
- **Decisão e justificativa:** visão do aluno (RF-001, RF-002, RF-003) e visão do gestor (RF-005, RF-006, RF-007).
- **Participantes e contribuições:** equipe
- **Divergências / pendências:** RF-004, RF-008 e RF-009 ficaram para a próxima versão (INC-002).
- **Impacto:** UI-001, UI-002, UI-003
- **Issue / PR:** [link]

## DEC-004 — Renomear o produto de MAPA para Gradia
- **Data:** entre o Marco I (out/2026) e o Marco II (nov/2026)
- **Problema / necessidade:** [preencher]
- **Alternativas consideradas:** [preencher]
- **Critérios e argumentos:** [preencher]
- **Decisão e justificativa:** o produto apresentado como "MAPA – UFPB" no Marco I passou a se chamar "Gradia – UFPB" no Marco II, com nova identidade visual. [preencher justificativa]
- **Participantes e contribuições:** [preencher]
- **Divergências / pendências:** —
- **Impacto:** nome do repositório, identidade visual e documentos
- **Issue / PR:** [link]
