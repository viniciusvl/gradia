# 3. Catálogo de requisitos

Preencher as fichas individuais em `docs/requisitos/` copiando `RF-MODELO.md` ou `RNF-MODELO.md` e renomeando. **Não usar o arquivo modelo como requisito real.**

> Os IDs seguem o padrão do template (`RF-001`). No Marco II eles foram apresentados como `RF01`, `RNF01` etc.; a numeração é a mesma.

## Funcionais
| ID | Nome | Prioridade | Status | Origem | Arquivo |
|---|---|---|---|---|---|
| RF-001 | Marcar disciplinas como concluídas | Alta | Proposto | BRA-001 | [RF-001.md](requisitos/RF-001.md) |
| RF-002 | Ver o progresso no curso | Alta | Proposto | BRA-001, REV-001 | [RF-002.md](requisitos/RF-002.md) |
| RF-003 | Ver a grade como grafo interativo | Alta | Proposto | LEI-001, BRA-001, REV-002 | [RF-003.md](requisitos/RF-003.md) |
| RF-004 | Gerenciar contas de gestores | Média | Proposto | BRA-001 | [RF-004.md](requisitos/RF-004.md) |
| RF-005 | Login de gestores | Alta | Proposto | BRA-001 | [RF-005.md](requisitos/RF-005.md) |
| RF-006 | Administrador edita a grade de qualquer curso | Alta | Proposto | BRA-001 | [RF-006.md](requisitos/RF-006.md) |
| RF-007 | Coordenador edita a grade do próprio curso | Média | Proposto | BRA-001 | [RF-007.md](requisitos/RF-007.md) |
| RF-008 | Salvar o progresso no navegador | Média | Proposto | BRA-001, REV-003, DEC-001 | [RF-008.md](requisitos/RF-008.md) |
| RF-009 | Baixar o fluxograma como imagem | Baixa | Proposto | BRA-001 | [RF-009.md](requisitos/RF-009.md) |

## Não funcionais
| ID | Atributo de qualidade | Critério verificável | Prioridade | Arquivo |
|---|---|---|---|---|
| RNF-001 | Portabilidade | Telas de 360 a 1920 px, nos principais navegadores, sem rolagem lateral | Alta | [RNF-001.md](requisitos/RNF-001.md) |
| RNF-002 | Segurança | Gestores só acessam com e-mail institucional válido da UFPB | Alta | [RNF-002.md](requisitos/RNF-002.md) |
| RNF-003 | Usabilidade | Usuário novo acha o curso e marca uma disciplina sem treinamento | Alta | [RNF-003.md](requisitos/RNF-003.md) |

## Critério de priorização
Usamos três níveis (Alta, Média, Baixa), considerando valor para o aluno, risco e dependência entre requisitos:

- **Alta:** o que forma o núcleo do produto. Sem grafo (RF-003) e progresso (RF-001, RF-002), o Gradia não existe. Sem login (RF-005) e edição pelo administrador (RF-006), nenhuma grade entra no sistema. Os três RNF também são Alta, porque a validação depende deles: o aluno precisa conseguir usar o sistema no celular e sem treinamento.
- **Média:** o que melhora o uso, mas pode vir depois. Gestão de contas (RF-004) e edição pelo coordenador (RF-007) podem ser feitas inicialmente pelo administrador; salvar o progresso (RF-008) é importante, mas o grafo funciona sem ele.
- **Baixa:** baixar o fluxograma como imagem (RF-009) é conveniência.

## Checklist de qualidade
- [x] Cada requisito possui ID único, origem, prioridade e status
- [x] Cada RF descreve comportamento observável do sistema
- [x] Cada RNF apresenta condição e medida de verificação (falta a meta numérica do RNF-003)
- [x] Regras de negócio não estão confundidas com RF/RNF
- [ ] Conflitos, dependências e exceções estão explícitos (RNF-002 tem duas versões, ver INC-001)
- [x] Requisitos críticos possuem justificativa de prioridade
