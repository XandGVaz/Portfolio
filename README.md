# Portfólio — Vitor Alexandre Garcia Vaz

Portfólio pessoal em **React + TypeScript + Vite**, publicado no GitHub Pages:
**https://xandgvaz.github.io/Portfolio/**

## Editando o conteúdo

Todo o texto (PT e EN), projetos, experiências, prêmios e tecnologias ficam em
[`src/content.ts`](src/content.ts). Para adicionar um projeto, acrescente um item ao
array `projects`; o link do repositório (`repo`) é opcional — sem ele, o card mostra
"Código privado".

As contribuições open source ficam no array `openSource`. Quando um PR for mergeado, troque o
`status` dele de `open` para `merged`.

## Deploy

O workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) faz o build e
publica no GitHub Pages a cada push na `main`. Em *Settings → Pages*, a fonte deve estar
como **GitHub Actions**.

> Se o repositório for renomeado, atualize o `base` em [`vite.config.ts`](vite.config.ts).
