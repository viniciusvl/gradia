# 8. Rastreabilidade e consistência

| Necessidade / origem | Requisito | Regra | Caso de uso | Protótipo | Validação | Situação |
|---|---|---|---|---|---|---|
| LEI-001, BRA-001 | RF-003 | RN-001, RN-002 | UC-001 | UI-001 | VAL-001 | A verificar |
| BRA-001 | RF-001 | RN-002 | UC-002 | UI-001 | VAL-001 | A verificar |
| BRA-001 | RF-002 | RN-004 | UC-002 | UI-001 | VAL-001 | A verificar |
| BRA-001, DEC-001 | RF-008 | — | UC-001, UC-002 | Sem tela | VAL-001 | Lacuna no protótipo |
| BRA-001 | RF-009 | — | UC-003 | Sem tela | — | Lacuna no protótipo |
| BRA-001 | RF-005 | RN-003 | UC-004 | UI-002 | VAL-002 | A verificar |
| BRA-001 | RF-004 | RN-003 | UC-006 | Sem tela | — | Lacuna no protótipo |
| BRA-001, LEI-001 | RF-006 | RN-001, RN-003 | UC-005 | UI-003 | VAL-002 | A verificar |
| BRA-001, persona Martinha | RF-007 | RN-001, RN-003 | UC-005 | UI-003 | VAL-002 | A verificar |
| PRO-001 | RNF-001 | — | Todos | UI-001 a UI-003 | VAL-001 | A verificar |
| BRA-001 | RNF-002 | RN-003 | UC-004 | UI-002 | — | Conflito (INC-001) |
| PRO-001 | RNF-003 | — | UC-001, UC-002, UC-005 | UI-001, UI-003 | VAL-001, VAL-002 | A verificar |

## Inspeção de consistência
- [x] Todo requisito tem origem ou justificativa documentada
- [x] Todo RF importante está coberto por caso de uso ou justificativa
- [ ] Protótipos não introduzem funções sem requisito ou decisão (ver INC-004)
- [x] Regras de negócio aparecem nos fluxos relevantes
- [ ] Alterações aprovadas foram propagadas aos artefatos afetados (ver INC-001)
- [ ] Relações foram conferidas; não apenas copiadas automaticamente

## Problemas encontrados
| ID | Artefatos em conflito | Problema | Gravidade | Issue | Situação |
|---|---|---|---|---|---|
| INC-001 | RNF-002 (slides do Marco II × documento final do Marco II) | Os slides definem RNF02 como "acesso só com e-mail institucional válido"; o documento final define RNF02 como "credenciais armazenadas e transmitidas com criptografia (hashing)". O catálogo usa a versão dos slides | G2 | [criar] | Aberto |
| INC-002 | RF-008, RF-009, RF-004 × protótipo | Requisitos sem tela no protótipo | G2 | [criar] | Aberto |
| INC-003 | Features do Marco I × RF | "Tipos de disciplina em cores" e "Planejar o período" foram apresentados no Marco I e não viraram requisito | G2 | [criar] | Aberto |
| INC-004 | Protótipo × RF | Exportação/importação RDF Turtle, "Gestão de Entidades" e "Simular Papel" existem no protótipo sem requisito ou decisão | G1 | [criar] | Aberto |
