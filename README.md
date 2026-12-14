<p align="center"><img src="docs/evidencias/logo-gradia.png" alt="Gradia" width="320"></p>

# Gradia – UFPB

**A grade curricular do seu curso em forma de grafo.**

Especificação de requisitos (SRS) do Gradia, produto desenvolvido na disciplina Especificação de Requisitos (UFPB · Centro de Informática · 2026.2 · Prof.ª Danielle Rousy). O repositório segue o [template SRS da disciplina](https://github.com/drousy-prof/srs-template).

O Gradia é uma plataforma web em que o aluno vê a grade do curso como um grafo, com os pré-requisitos ligados por setas, marca as disciplinas concluídas e acompanha o próprio progresso. Coordenadores e administradores montam e mantêm as grades a partir do PPC de cada curso.

## Especificação

| Capítulo | Conteúdo |
|---|---|
| [1. Visão e contexto](docs/01-visao.md) | Problema, objetivos, interessados, escopo e glossário |
| [2. Elicitação](docs/02-elicitacao.md) | Técnicas planejadas e executadas, descobertas |
| [3. Requisitos](docs/03-requisitos.md) | Catálogo de RF e RNF, priorização e fichas em [`docs/requisitos/`](docs/requisitos/) |
| [4. Regras de negócio](docs/04-regras-negocio.md) | Políticas do domínio |
| [5. Modelagem e casos de uso](docs/05-casos-de-uso.md) | Diagramas (casos de uso e DFD) e fichas em [`docs/casos-de-uso/`](docs/casos-de-uso/) |
| [6. Interfaces e protótipos](docs/06-interfaces.md) | Telas do protótipo e lacunas |
| [7. Validação](docs/07-validacao.md) | Plano e resultados |
| [8. Rastreabilidade](docs/08-rastreabilidade.md) | Matriz e inspeção de consistência |
| [9. Descrição detalhada dos usuários](docs/09-descricao-usuarios.md) | Perfis de usuário, necessidades e nível técnico |

## Processo

[Equipe](EQUIPE.md) · [Como contribuir](CONTRIBUTING.md) · [Decisões](processo/decisoes.md) · [Revisões](processo/revisoes.md) · [Mudanças](processo/mudancas.md) · [Responsabilidades](processo/responsabilidades.md) · [Lições aprendidas](processo/licoes-aprendidas.md) · [Rubrica de referência](RUBRICA-REFERENCIA.md)

## Protótipo

O protótipo navegável está em [`prototipo/`](prototipo/). Veja como rodar em [`prototipo/README.md`](prototipo/README.md).

## Estrutura

```
.
├── docs/                 # SRS: capítulos 01 a 09
│   ├── requisitos/       # fichas RF-xxx e RNF-xxx (+ modelos)
│   ├── casos-de-uso/     # fichas UC-001 a UC-006
│   └── evidencias/       # prints do protótipo e diagramas
├── processo/             # decisões, revisões, mudanças, responsabilidades
├── prototipo/            # protótipo navegável (HTML/CSS/JS)
└── .github/              # modelos de issue e pull request
```

## Acordos
- Canal principal de comunicação: grupo de WhatsApp da equipe
- Frequência de alinhamento: reuniões semanais síncronas e alinhamentos assíncronos antes de cada marco
- Prazo usual para responder a pedidos de revisão: até 24 horas antes do fechamento de cada entrega
- Como comunicar impedimentos: aviso imediato no grupo do WhatsApp da equipe para redistribuição de tarefas
- Como resolver divergências: discussão técnica baseada nas evidências dos PPCs/usuários e decisão por consenso da equipe (registrada em `processo/decisoes.md`)

## Colaboradores

| Integrante | GitHub |
|---|---|
| Arthur Ricartte | [@ArthurRicartte](https://github.com/ArthurRicartte) |
| Felipe Coelho | @[handle] |
| João Matheus da Silva | @[Matheus0316](https://github.com/Matheus0316) |
| João Veloso | @[handle] |
| Mikael Menezes | [@MikaelMenez](https://github.com/MikaelMenez) |
| Vinícius Victor | [@viniciusvl](https://github.com/viniciusvl) |
