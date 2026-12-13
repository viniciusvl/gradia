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
- **Problema / necessidade:** O nome inicial "MAPA – UFPB" era genérico e dificultava a identificação visual do produto.
- **Alternativas consideradas:** (A) manter "MAPA – UFPB"; (B) adotar um nome próprio curto ligado à ideia de grade curricular e grafo.
- **Critérios e argumentos:** Identidade visual própria, facilidade de memorização e alinhamento com o conceito de grade interativa.
- **Decisão e justificativa:** B. O produto passou a se chamar "Gradia – UFPB" no Marco II, com nova identidade visual e logotipo.
- **Participantes e contribuições:** Equipe completa
- **Divergências / pendências:** —
- **Impacto:** nome do repositório, identidade visual e documentos
- **Issue / PR:** —

## DEC-005 — Escopo do RNF-002 focado em validação de e-mail institucional
- **Data:** Marco Final (dez/2026)
- **Problema / necessidade:** Divergência entre os slides e o documento do Marco II sobre o foco do RNF-002 (e-mail institucional vs. hashing de senhas — INC-001).
- **Alternativas consideradas:** (A) dividir em dois RNF separados; (B) manter o RNF-002 focado na restrição de domínio institucional da UFPB e tratar criptografia de credenciais como boa prática padrão de implementação.
- **Critérios e argumentos:** Manter o catálogo enxuto e diretamente testável na validação do protótipo.
- **Decisão e justificativa:** B. O RNF-002 permanece validando o acesso exclusivo via e-mail institucional da UFPB.
- **Participantes e contribuições:** Equipe completa
- **Divergências / pendências:** —
- **Impacto:** RNF-002, UC-004, UC-006, 08-rastreabilidade.md
- **Issue / PR:** —

## DEC-006 — Funcionalidades exploratórias no protótipo (RDF Turtle e simulação de papéis)
- **Data:** Marco Final (dez/2026)
- **Problema / necessidade:** O protótipo funcional implementou recursos extras (exportação/importação em RDF Turtle, gestão de entidades e seletor rápido de simulação de papel) que não constavam no catálogo de RF (INC-004).
- **Alternativas consideradas:** (A) remover essas funcionalidades do protótipo; (B) criar novos RF para todas elas; (C) mantê-las documentadas como recursos de apoio à validação e interoperabilidade técnica do protótipo.
- **Critérios e argumentos:** A simulação de papel agiliza os testes de validação sem depender de backend, e o RDF Turtle demonstra potencial de interoperabilidade semântica das grades curriculares.
- **Decisão e justificativa:** C. As funcionalidades permanecem no protótipo como recursos exploratórios/técnicos fora do escopo mínimo obrigatório dos RF do MVP.
- **Participantes e contribuições:** Equipe completa
- **Divergências / pendências:** —
- **Impacto:** prototipo/, 06-interfaces.md, 08-rastreabilidade.md
- **Issue / PR:** —
