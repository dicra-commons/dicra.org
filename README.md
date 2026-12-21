# DiCRA Website

Landing site of DiCRA, Data in Climate Resilient Agriculture, with the data catalogue and links to every dashboard.
Live at [dicra.nabard.org](https://dicra.nabard.org/).

## Architecture

```mermaid
flowchart LR
    user[Browser] --> site[React site]
    site -->|layer list, use cases| api[DiCRA API]
    site --> portals[Geospatial, Climate, Yield, Livestock, Weather]
    site --> stac[STAC Browser and STAC API]
    site --> docs[Documentation]
```

The site is a static single page application. The data catalogue page builds its list from the `getalllayers` endpoint of the API and links each dataset to the STAC catalogue. In production every dashboard is a path on the same domain.

| Folder | What it holds |
|---|---|
| `src/pages/Home` | sections of the landing page |
| `src/pages/DataCatalogue` | dataset list and access guides |
| `src/pages` | use case, privacy and terms pages |
| `src/components/layout` | header and footer |
| `src/config/urls.ts` | addresses of the dashboards |
| `src/api` | API client |

## Technology stack

| Area | Used |
|---|---|
| Language | TypeScript 5.9 |
| Framework | React 19, React Router 7, React Helmet |
| Build | Vite 7 |
| Styling | Tailwind CSS 4, Radix UI, Geist font, Font Awesome |
| Motion | Framer Motion, Swiper |
| Data | axios |

## Run it locally

You need Node.js 22 or 20.19 and later.

```bash
npm install
npm run dev
```

This app needs no keys.

## Build

There are two build targets, each with its own committed settings file that holds public addresses only.

```bash
npm run build:prod       # reads .env.production, writes dist/
npm run build:preprod    # reads .env.preprod, writes dist-preprod/
```

Each build ends with `scripts/check-build.mjs`, which stops when a required setting is missing or when the output belongs to the other target.
To host your own copy, change the addresses in the settings files and the base path in `package.json`, and replace the analytics IDs in `index.html` with your own.

## Licence

The code is under the [MIT licence](LICENSE). Names, logos, fonts and third party data keep their own terms.
