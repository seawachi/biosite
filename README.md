# Biosite

Static bilingual bio page built with Astro and TypeScript.

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Cloudflare Pages

Connect this repository in Cloudflare Pages with:

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`

The Node version comes from `.node-version`.

## Cloud Run

Build and deploy the container:

```sh
gcloud builds submit --tag gcr.io/PROJECT_ID/biosite
gcloud run deploy biosite --image gcr.io/PROJECT_ID/biosite --platform managed --region asia-southeast1 --allow-unauthenticated
```

Replace `PROJECT_ID` and `asia-southeast1` with your GCP project and target region.
