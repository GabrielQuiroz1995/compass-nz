# Compass NZ

Explore skills mentioned in Auckland job ads. Switch between technologies, job boards and advertisers. A 30-day window can have gaps. The sample is not a national labour market estimate.

![Project preview](preview.png)

## Data flow

```mermaid
flowchart LR
  A[Public JSON] --> B[React dashboard]
  C[Bundled snapshot] -->|Fallback| B
```

## Run and test

Use Node.js 22.12+ and open the Vite URL. The frontend reads aggregate counts from GitHub Pages. The collection service is separate.

```sh
npm ci
node --test
npm run build
npm run dev
```

[Explore the projects and production architecture](https://gabrielquiroz1995.github.io/gabriel-portfolio/)
