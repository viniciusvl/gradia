# 7. Validação dos requisitos e protótipos

## Plano
| ID | Objetivo | Participantes/perfis | Tarefas ou questões | Critérios de sucesso | Responsáveis |
|---|---|---|---|---|---|
| VAL-001 | Confirmar se o aluno entende o grafo e consegue usar o sistema sem treinamento (dúvida da matriz CSD) | Alunos de períodos diferentes, de mais de um curso | 1. Achar o próprio curso. 2. Marcar uma disciplina como concluída. 3. Dizer quais disciplinas pode cursar no próximo período. 4. Dizer quanto falta para se formar. Depois, perguntas do roteiro ENT-001 | Pelo menos 90% dos participantes concluem as tarefas 1 e 2 sem ajuda em até 60 segundos (RNF-003) | Toda a equipe |
| VAL-002 | Confirmar se o coordenador consegue montar a grade do curso de forma intuitiva (dúvida da matriz CSD) | Coordenadores de curso ou, na falta deles, alunos com o PPC em mãos | Montar no editor um trecho da grade de um PPC real (5 disciplinas e seus pré-requisitos) | Pelo menos 80% dos participantes montam o trecho corretamente sem auxílio técnico | Toda a equipe |

## Execução e resultados
| ID | Data | Método executado | Evidência anonimizada | Resultado | Limitações | Decisão/issue |
|---|---|---|---|---|---|---|
| VAL-001 | — | Não executada com usuários externos | Protótipo navegável em [`prototipo/`](../prototipo/) | Protocolo e protótipo final prontos para aplicação | Falta de janela para coleta com amostra externa antes do fechamento do documento | Mantido no plano de validação |
| VAL-002 | — | Não executada com usuários externos | Protótipo navegável em [`prototipo/`](../prototipo/) | Protocolo e protótipo final prontos para aplicação | Dependência de agenda dos coordenadores | Mantido no plano de validação |

## Síntese
Para o Marco Final, a equipe concluiu a revisão cruzada da lista de requisitos — que refinou RF-002, RF-003, RF-008 e RNF-003 (ver [revisões](../processo/revisoes.md)) — e validou internamente os fluxos principais diretamente no protótipo web navegável ([`prototipo/`](../prototipo/)). Os roteiros de teste de tarefas (`VAL-001` e `VAL-002`) estão fechados com critérios objetivos de aceitação para aplicação com alunos e coordenadores da UFPB.

> Opiniões positivas não substituem testes de tarefas nem evidências de cobertura. Registrar consentimento e evitar dados sensíveis.
