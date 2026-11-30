# 5. Modelagem e casos de uso

## Diagrama
### Casos de uso

```mermaid
flowchart LR
    aluno["Ator: Aluno"]
    coord["Ator: Coordenador"]
    admin["Ator: Administrador"]
    subgraph Gradia
        UC1(["UC-001 Consultar a grade do curso"])
        UC2(["UC-002 Marcar disciplinas e acompanhar o progresso"])
        UC3(["UC-003 Baixar o fluxograma como imagem"])
        UC4(["UC-004 Entrar como gestor"])
        UC5(["UC-005 Manter a grade curricular"])
        UC6(["UC-006 Gerenciar contas de gestores"])
    end
    aluno --- UC1
    aluno --- UC2
    aluno --- UC3
    coord --- UC4
    coord --- UC5
    admin --- UC4
    admin --- UC5
    admin --- UC6
```

Fronteira do sistema: o retângulo **Gradia**. O aluno não tem login; coordenador e administrador passam por UC-004 antes de UC-005 e UC-006.

### Diagrama de contexto (DFD 0)
![Diagrama de contexto do Gradia](evidencias/dfd-contexto.svg)

### DFD de nível 1
![DFD de nível 1 do Gradia](evidencias/dfd-nivel1.svg)

Depósitos: **D1 Cursos**, **D2 Disciplinas** (com carga horária e pré-requisitos), **D3 Gestores** e **D4 Progresso do aluno** (guardado no navegador, RF-008). O asterisco marca depósitos repetidos, e o canto cortado marca entidades repetidas; as repetições só evitam cruzamento de setas.

## Catálogo
| ID | Objetivo do ator | Atores | RF relacionados | Especificação |
|---|---|---|---|---|
| UC-001 | Ver a grade do curso como grafo, com os pré-requisitos | Aluno | RF-003, RF-008 | [UC-001.md](casos-de-uso/UC-001.md) |
| UC-002 | Marcar as disciplinas concluídas e ver quanto falta | Aluno | RF-001, RF-002, RF-008 | [UC-002.md](casos-de-uso/UC-002.md) |
| UC-003 | Guardar o fluxograma personalizado como imagem | Aluno | RF-009 | Não detalhado |
| UC-004 | Acessar a área de edição | Coordenador, Administrador | RF-005 | [UC-004.md](casos-de-uso/UC-004.md) |
| UC-005 | Criar, editar e excluir a grade de um curso | Coordenador, Administrador | RF-006, RF-007 | [UC-005.md](casos-de-uso/UC-005.md) |
| UC-006 | Criar e manter contas de coordenadores e administradores | Administrador | RF-004 | Não detalhado |

## Cobertura
Detalhamos os quatro casos de uso dos requisitos de prioridade Alta e que já estão no protótipo (UC-001, UC-002, UC-004 e UC-005). UC-003 (RF-009, prioridade Baixa) e UC-006 (RF-004, prioridade Média) ainda não têm tela nem fluxo definido e serão detalhados quando entrarem no protótipo. Todos os RF estão cobertos por algum caso de uso.

> As fichas são rascunho da equipe e ainda precisam de revisão cruzada (ver [revisões](../processo/revisoes.md)).
