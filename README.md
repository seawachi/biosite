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

## Cloud Run

Build and deploy the container:

```sh
gcloud builds submit --tag gcr.io/PROJECT_ID/biosite
gcloud run deploy biosite --image gcr.io/PROJECT_ID/biosite --platform managed --region asia-southeast1 --allow-unauthenticated
```

Replace `PROJECT_ID` and `asia-southeast1` with your GCP project and target region.
