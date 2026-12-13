# 2. Elicitação e análise de necessidades

## Plano
| ID | Técnica | Objetivo | Interessados | Data prevista | Responsáveis |
|---|---|---|---|---|---|
| LEI-001 | Leitura de documentos | Levantar disciplinas, carga horária e pré-requisitos e achar um padrão entre os PPCs | Equipe (fonte: PPCs dos cursos) | Antes das entrevistas (Marco I → Marco II) | Toda a equipe |
| BRA-001 | Brainstorm | Transformar as ideias da equipe na primeira lista de requisitos | Equipe | Marco II | Toda a equipe |
| PRO-001 | Prototipação | Testar as ideias em telas e descobrir requisitos de uso | Equipe | Marco II | Vinícius Victor e Mikael Menezes |
| ENT-001 | Entrevista | Levantar as dificuldades reais dos alunos com a grade e confirmar se o grafo ajuda | Alunos de períodos diferentes | Após o Marco II (validação) | Vinícius Victor (roteiro) e toda a equipe |

## Evidências executadas
| ID | Técnica realizada | Data | Evidência anonimizada | Descobertas | Requisitos/decisões originados |
|---|---|---|---|---|---|
| LEI-001 | Leitura dos PPCs de Ciência da Computação, Engenharia Civil, Geografia, História e Química | Marco II (nov/2026) | Slides do Marco II | Todo curso tem disciplinas, carga horária e pré-requisitos; a apresentação muda de curso para curso | RF-003, RF-006, RF-007, RN-001, RN-002 |
| BRA-001 | Brainstorm da equipe | Marco II (nov/2026) | Documento interno do Marco II | Primeira lista de requisitos | RF-001 a RF-009, RNF-002 |
| PRO-001 | Protótipo navegável em HTML | Marco II (nov/2026) | [`prototipo/`](../prototipo/) e [prints](evidencias/) | Necessidade de funcionar no celular e de ser usável sem treinamento | RNF-001, RNF-003, DEC-003 |

**ENT-001 ainda não foi executada.** As entrevistas com alunos estão planejadas como próximo passo, junto com a validação (ver [capítulo 7](07-validacao.md)).

### Roteiro planejado para ENT-001
1. Como você consulta a grade do seu curso hoje?
2. Que dificuldades você tem para entender pré-requisitos e períodos?
3. Você já teve problemas ao escolher disciplinas por não saber as dependências?
4. O que você gostaria de ver em um grafo da grade curricular?
5. Você acharia fácil enviar o documento do seu curso para o sistema criar o grafo?

Formato: entrevista curta, com roteiro fixo; um integrante pergunta e outro anota.

## Necessidades, conflitos e dúvidas
- **Ver a grade inteira e as dependências** — fonte: LEI-001 e persona Alícia — impacto: RF-003 é o núcleo do produto.
- **Saber quanto falta para se formar** — fonte: persona Alícia e BRA-001 — impacto: RF-002.
- **Não exigir cadastro do aluno** — fonte: BRA-001 — impacto: RF-008 e DEC-001.
- **Montar a grade de forma simples** — fonte: persona Martinha — impacto: RF-006, RF-007 e RNF-003.
- **Dúvida da matriz CSD:** os coordenadores conseguem montar a grade? O sistema é intuitivo? — encaminhamento: VAL-001 e VAL-002.
- **Sugestão da professora (Marco I):** o próprio aluno enviar o PPC de um curso que ainda não existe no sistema — encaminhamento: MUD-001, ainda sem decisão.
- **Features do Marco I sem requisito:** cores por tipo de disciplina (obrigatória, optativa, complementar) e ajuda para planejar o período — encaminhamento: INC-003.

**Atenção:** diferenciar técnicas planejadas de técnicas efetivamente executadas. Não anexar entrevistas com dados pessoais sem consentimento e controle de acesso.
