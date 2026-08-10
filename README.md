# Site-currículo de Johann Simon Hoffmann

Site profissional bilíngue, estático e orientado a recrutamento. A rota `/`
publica o conteúdo em Português do Brasil e `/en/` publica a versão em Inglês.

## Stack e requisitos

- Next.js 16.2.12, React 19 e TypeScript estrito;
- App Router e Server Components por padrão;
- CSS Modules e CSS Custom Properties;
- Node 20.19.4 (mínimo suportado: 20.9) e npm;
- exportação estática para `out`.

Use o lockfile oficial:

```bash
npm ci
```

## Desenvolvimento e validação

```bash
npm run dev
npm run lint
npm run typecheck
npm test
SITE_DEPLOY_ENV=preview npm run build
npm run validate:static
npm run preview
npm run test:e2e
```

`SITE_DEPLOY_ENV` aceita `local`, `preview` ou `production`. A ausência assume
`local`; somente `production` permite indexação. Builds de produção também
exigem `SITE_BASE_URL` com a origem HTTPS definitiva, sem path, por exemplo
`https://curriculo.example.org`.

## Estrutura

- `src/site/content`: conteúdo profissional localizado e links públicos;
- `src/site/pages/resume.ts`: composições explícitas PT-BR e EN-US;
- `src/domain`: contratos independentes de React e Next.js;
- `src/components`: primitives de UI e layout;
- `src/sections`: seções do currículo;
- `src/composition`: validação, catálogo e renderização;
- `src/app`: adaptação fina ao App Router e metadata;
- `public`: foto e bandeiras deliberadamente públicas.

As referências normativas são [arquitetura](docs/ARCHITECTURE.md),
[guidelines](docs/CODING_GUIDELINES.md) e a
[spec aprovada](docs/specs/01-site-curriculo-johann.md), nessa ordem.

## Conteúdo e publicação

Fatos profissionais permanecem equivalentes entre os idiomas. Links públicos
compartilhados ficam centralizados em
`src/site/content/professional-links.ts`. A foto pública deve permanecer sem
metadados sensíveis.

O resultado é portátil entre hosts de arquivos estáticos. Consulte o
[guia de deploy](docs/DEPLOYMENT.md). Nenhum token, domínio ou credencial deve
ser versionado.
