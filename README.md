# virtualtruck web

Statický web [virtualtruck.cz](https://virtualtruck.cz) v [Astru](https://astro.build), česky (`/`) a anglicky (`/en/`). Představuje [plugin](https://github.com/zemekoule/virtualtruck-plugin), [aplikaci](https://github.com/zemekoule/virtualtruck-app) a [planner](https://github.com/zemekoule/virtualtruck-planner).

- `src/components/Home.astro` – stránka, společná pro oba jazyky.
- `src/i18n.ts` – texty a odkazy.
- `src/components/Scene.astro` – ilustrace v úvodu.

## Vývoj

Potřebuje Node 24 (`.nvmrc`).

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # do dist/
```

## Vydání

Vydání = push značky `vX.Y.Z` na commit v `main`. Workflow Deploy sestaví web a hotové soubory uloží jako commit do větve `deploy`. Hosting web nasadí z větve `deploy`, nasazení se spouští ručně v jeho administraci.
