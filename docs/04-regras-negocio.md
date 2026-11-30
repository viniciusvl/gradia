# 4. Regras de negócio

| ID | Regra | Origem | Requisitos afetados | Exceções |
|---|---|---|---|---|
| RN-001 | A grade de cada curso no sistema deve seguir o PPC oficial do curso: disciplinas, período, carga horária, tipo e pré-requisitos | LEI-001; antigo RF10 do rascunho do Marco II (ver MUD-002) | RF-003, RF-006, RF-007 | Quando o PPC muda, a grade só é atualizada depois que um gestor a edita |
| RN-002 | Uma disciplina só fica disponível para cursar quando todos os seus pré-requisitos estão concluídos | LEI-001 (PPCs); protótipo (PRO-001) | RF-001, RF-003 | [A definir: equivalências e quebra de pré-requisito autorizada pela coordenação] |
| RN-003 | O coordenador só pode alterar a grade do curso ao qual está vinculado; o administrador pode alterar a grade de qualquer curso | BRA-001 | RF-004, RF-005, RF-006, RF-007 | — |
| RN-004 | O progresso é medido pela carga horária: percentual concluído = horas das disciplinas concluídas ÷ carga horária total do curso | BRA-001; revisão REV-001 | RF-002 | [A definir: se optativas e complementares contam da mesma forma] |

> Regras de negócio descrevem políticas/restrições do domínio; requisitos funcionais descrevem o comportamento do sistema para aplicá-las.
