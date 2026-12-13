# Gradia – Protótipo

Protótipo navegável do **Gradia – UFPB**: a grade curricular do curso em forma de grafo.
Projeto da disciplina Especificação de Requisitos (UFPB · 2026.2), Marco II.

## Como rodar

O protótipo usa módulos JavaScript, então precisa de um servidor local (abrir o `index.html` direto não funciona). Na raiz do repositório:

```bash
cd prototipo
python -m http.server 8000
```

Depois abra http://localhost:8000. É preciso internet, porque a biblioteca do grafo (vis-network) e as fontes vêm de CDN.

## O que dá para testar

- **Visão do aluno:** clicar nas disciplinas para marcar como concluídas e ver o progresso (RF01, RF02, RF03).
- **Painel do gestor:** trocar o papel no topo para coordenador ou administrador e editar a grade (RF06, RF07).
- **Login de gestores** (RF05): botão "Entrar com SIGAA" (simulado, sem senha) e escolha do perfil para testar cada papel.

Telas, lacunas e relação com os requisitos: [docs/06-interfaces.md](../docs/06-interfaces.md).
