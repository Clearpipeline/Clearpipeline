# ClearPipeline

ClearPipeline is a B2B lead-generation site for boutique US web design and digital marketing agencies. The public page explains the offer, shows labeled sample leads, lists pricing, and collects requests for five free verified leads.

## Run locally

```bash
npm install
env -u DATABASE_URL npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Intake submissions are stored in a local PGlite database under `.pglite/` when `DATABASE_URL` is unset.

## Production build

```bash
npm run build
npm start
```

The published app uses Postgres when `DATABASE_URL` is set. Schema lives in `migrations/`.
