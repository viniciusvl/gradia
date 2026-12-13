# 1. Visão e contexto do produto

## 1.1 Problema e motivação
Para consultar a grade curricular, o aluno da UFPB precisa abrir o PPC (Projeto Pedagógico do Curso) no site da coordenação. Nesse documento, as disciplinas e os pré-requisitos aparecem em tabelas e em texto corrido, e cada curso apresenta a grade de um jeito diferente. Com isso:

- os fluxogramas dos cursos são difíceis de encontrar;
- fica difícil enxergar quais disciplinas dependem de outras e o que vem depois;
- o aluno planeja mal os períodos, principalmente no início do curso.

**Evidência:** leitura dos PPCs de cinco cursos (LEI-001, ver [elicitação](02-elicitacao.md)). Exemplo: no PPC de História, os pré-requisitos das disciplinas complementares ficam em uma coluna de tabela, sem mostrar a cadeia de dependências.

## 1.2 Objetivos e resultados esperados
- O aluno vê a grade inteira do curso em uma tela, como um grafo, com os pré-requisitos representados por setas.
- O aluno marca as disciplinas concluídas e vê o percentual concluído, as horas cursadas e as horas restantes.
- O coordenador monta e mantém a grade do próprio curso sem precisar de conhecimento técnico.

**Limites:** o Gradia é uma ferramenta de visualização e planejamento. Ele não substitui o SIGAA, não faz matrícula e não é a fonte oficial do histórico acadêmico.

## 1.3 Interessados e perfis de usuário
| Interessado | Necessidade | Participação na elicitação/validação |
|---|---|---|
| Alunos da UFPB | Ver a grade, entender os pré-requisitos e planejar os períodos | Persona Alícia (Marco I); entrevistas planejadas (ENT-001) e validação planejada (VAL-001) |
| Vestibulandos | Comparar cursos para decidir qual escolher | Persona Maurício (Marco I) |
| Coordenadores de curso | Passar o fluxograma do curso para o sistema com uma ferramenta simples | Persona Martinha (Marco I); validação planejada (VAL-002) |
| Administradores do sistema | Manter as grades de todos os cursos e as contas dos gestores | Brainstorm (BRA-001) |
| Professores | Orientar os alunos com apoio visual da grade | Identificado no Marco I; sem participação ainda |
| UFPB (SIGAA) | Mantém os dados oficiais dos cursos | Fonte documental (PPCs) |
| Professora da disciplina | Avaliar e orientar o projeto | Sugestões registradas em [mudanças](../processo/mudancas.md) |

**Detalhamento:** para a descrição completa de cada perfil de usuário, objetivos, frequência de uso e nível técnico, consulte [Descrição detalhada dos usuários](09-descricao-usuarios.md).

## 1.4 Escopo
**Incluído:** visualização da grade em grafo com pré-requisitos; marcação de disciplinas concluídas e resumo de progresso; progresso salvo no navegador, sem cadastro; download do fluxograma como imagem; login de gestores; edição da grade por administradores (qualquer curso) e coordenadores (próprio curso); gestão de contas de gestores.  
**Excluído:** matrícula em disciplinas; integração automática com o SIGAA; cadastro de alunos; envio do PPC pelo aluno para gerar o grafo automaticamente (sugestão em análise, ver MUD-001).

## 1.5 Premissas, restrições e dependências
| Tipo | Descrição | Origem / justificativa |
|---|---|---|
| Premissa | O PPC de cada curso é a fonte da grade (disciplinas, carga horária e pré-requisitos) | Leitura de documentos (LEI-001); RN-001 |
| Premissa | O aluno não precisa de conta: o progresso fica no navegador | DEC-001 |
| Restrição | A interface deve funcionar do celular ao monitor | RNF-001 |
| Restrição | Só gestores com e-mail institucional acessam a área administrativa | RNF-002 (ver INC-001) |
| Dependência | Grades só existem no sistema depois que um gestor as cadastra | RF-006, RF-007 |

## 1.6 Glossário
| Termo | Definição |
|---|---|
| PPC | Projeto Pedagógico do Curso: documento oficial com a matriz curricular, as disciplinas, a carga horária e os pré-requisitos |
| Grade curricular / fluxograma | Conjunto das disciplinas de um curso, organizadas por período |
| Grafo | Representação em que cada disciplina é um nó e cada pré-requisito é uma seta entre nós |
| Pré-requisito | Disciplina que precisa estar concluída antes de outra poder ser cursada |
| Disciplina obrigatória / optativa / complementar | Tipos de disciplina definidos no PPC |
| Carga horária integralizada | Soma das horas das disciplinas que o aluno já concluiu |
| Gestor | Coordenador ou administrador com acesso à área de edição |
| Coordenador | Gestor vinculado a um curso; edita apenas a grade desse curso |
| Administrador | Gestor que edita a grade de qualquer curso e mantém as contas dos gestores |
