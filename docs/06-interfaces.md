# 6. Interfaces e protótipos

Protótipo navegável em HTML, CSS e JavaScript, com dados fictícios: [`prototipo/`](../prototipo/). Curso de exemplo: Ciência da Computação.

| Tela/fluxo | Objetivo | Requisitos atendidos | Link/arquivo | Estado da validação |
|---|---|---|---|---|
| UI-001 | Visão do aluno: ver o grafo do curso, marcar disciplinas e ver o progresso | RF-001, RF-002, RF-003 | [proto-aluno.png](evidencias/proto-aluno.png) | Pendente (VAL-001) |
| UI-002 | Login simulado de gestores | RF-005 | [proto-login.png](evidencias/proto-login.png) | Pendente (VAL-002) |
| UI-003 | Editor da grade: adicionar disciplinas e ligar pré-requisitos | RF-006, RF-007 | [proto-editor.png](evidencias/proto-editor.png) | Pendente (VAL-002) |

<p align="center">
  <img src="evidencias/proto-aluno.png" alt="UI-001 Visão do aluno" width="32%">
  <img src="evidencias/proto-login.png" alt="UI-002 Login" width="32%">
  <img src="evidencias/proto-editor.png" alt="UI-003 Editor da grade" width="32%">
</p>

## Diretrizes
- **Cores do grafo:** verde = disciplina concluída; azul = disponível (pré-requisitos cumpridos); vermelho = bloqueada (falta pré-requisito). A legenda fica sempre visível na tela.
- **Dispositivos:** a interface deve funcionar do celular ao monitor (RNF-001).
- **Uso sem treinamento:** textos legíveis, botões com rótulo claro e progresso visível no topo da tela (RNF-003).
- **Acessibilidade:** a cor não pode ser o único indicador de estado; [a definir: ícone ou texto junto da cor].
- **Privacidade:** o aluno não informa dados pessoais; o progresso fica no navegador dele (RF-008).

## Lacunas e divergências
- **Funcionalidades sem tela:** RF-004 (gestão de contas), RF-008 (o protótipo não salva o progresso no navegador) e RF-009 (download da imagem). Estão no plano do próximo marco.
- **Telas sem requisito:** o protótipo tem exportação e importação da grade em RDF Turtle (`.ttl`), menu "Gestão de Entidades" e seletor "Simular Papel". Nenhum desses itens tem RF correspondente (ver INC-004).
- **RNF-001:** a versão para celular ainda não foi testada no protótipo.

> Não adicionar dados reais identificáveis em capturas de tela ou links públicos.
