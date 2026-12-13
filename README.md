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
├── docs/                 # SRS: capítulos 01 a 08
│   ├── requisitos/       # fichas RF-xxx e RNF-xxx (+ modelos)
│   ├── casos-de-uso/     # fichas UC-xxx
│   └── evidencias/       # prints do protótipo e diagramas
├── processo/             # decisões, revisões, mudanças, responsabilidades
├── prototipo/            # protótipo navegável (HTML/CSS/JS)
└── .github/              # modelos de issue e pull request
```
