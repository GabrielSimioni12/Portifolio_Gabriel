# Portfólio — Gabriel Simioni Wodewotzky

Site pessoal em Next.js 14 + TypeScript + Tailwind CSS.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## O que editar antes de publicar

Todo o conteúdo do site está em `app/page.tsx`. Procure por comentários
`// TODO` — são os pontos que precisam da sua confirmação:

- `LINKS.email`: seu e-mail de contato
- `PROJECTS`: para cada projeto (Fennec, Nexus Orbital, Crunchyroll Clone)
  - `description`: descrição real do projeto
  - `demo`: link publicado na Vercel
  - `repo`: link direto do repositório no GitHub

## Deploy na Vercel

1. Suba este projeto para o seu repositório no GitHub (veja comandos abaixo).
2. Acesse https://vercel.com, faça login com GitHub.
3. Clique em "Add New… → Project", selecione o repositório `Portifolio_Gabriel`.
4. Framework Preset: Next.js (detectado automaticamente). Não precisa mudar nada.
5. Clique em "Deploy". Em ~1 minuto você recebe a URL pública (ex: `portifolio-gabriel.vercel.app`).
6. Cole essa URL no seu perfil do LinkedIn (campo "Site" ou na seção "Destaques").

## Subir para o GitHub

```bash
git init
git add .
git commit -m "Primeira versão do portfólio"
git branch -M main
git remote add origin https://github.com/GabrielSimioni12/Portifolio_Gabriel.git
git push -u origin main
```
