# Reflexão coletiva e lições aprendidas

**Marco:** Final  
**Data:** 13/12/2026

1. **Qual foi a decisão mais difícil tomada coletivamente? Como foi resolvida?**  
   Definir o escopo do MVP entre permitir que alunos enviassem PPCs em PDF para geração automática do grafo (sugestão MUD-001) ou restringir a edição aos coordenadores/administradores, além de decidir pelo salvamento local no navegador sem login de aluno (DEC-001). Resolvemos analisando os PPCs reais da UFPB (LEI-001), onde vimos que cada curso formata tabelas de um jeito diferente, priorizando a confiabilidade dos dados via gestores e a simplicidade de uso sem cadastro.

2. **Que problema concreto de comunicação ou integração ocorreu? Como foi tratado?**  
   Houve desalinhamento entre o que foi apresentado nos slides do Marco II, o documento escrito e as funcionalidades implementadas no protótipo (como o RNF-002 com duas definições distintas e recursos extras como RDF Turtle sem requisito mapeado — INC-001 e INC-004). Tratamos realizando uma inspeção cruzada completa de rastreabilidade (`08-rastreabilidade.md`) e formalizando as decisões em `processo/decisoes.md`.

3. **Que contribuição de outro integrante melhorou o resultado?**  
   A construção antecipada do protótipo funcional em HTML/CSS/JS com visualização real em grafo e simulação de papéis (UI-001 a UI-003) permitiu validar na prática o comportamento dos pré-requisitos e identificar lacunas de requisitos antes mesmo da entrega final.

4. **Que prática de trabalho será modificada em projetos futuros?**  
   Manter a matriz de rastreabilidade e o catálogo de requisitos atualizados simultaneamente a cada alteração no protótipo, evitando implementar funcionalidades diretamente no código antes de documentar o requisito ou decisão correspondente.

## Melhorias verificáveis
| Ação | Responsável | Prazo | Como verificar |
|---|---|---|---|
| Sincronizar cada nova feature do protótipo com uma issue e um RF antes do merge | Toda a equipe | Contínuo | Histórico de commits e `08-rastreabilidade.md` |
| Aplicar testes de tarefas (VAL-001 e VAL-002) com usuários reais antes de fechar o escopo | Toda a equipe | 15/12/2026 | Registros na tabela de resultados de `07-validacao.md` |
