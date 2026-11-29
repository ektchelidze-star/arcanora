# Deploying ARCANORA to Google Cloud Run (free tier)

The app ships as one container built from `Dockerfile` (repository root). The database is Neon (already in the cloud);
books, OCR texts and secrets are never in the image or in Git.

## One-time setup (owner)
1. **Google Cloud account**: https://console.cloud.google.com — create project `arcanora` (already exists for OAuth), enable billing
   (a card is required even for the free tier; set a **budget alert** of a few dollars under Billing → Budgets).
2. **Install the Google Cloud CLI**: https://cloud.google.com/sdk/docs/install — then run `gcloud init` and choose the project.
3. Enable services once:
   ```
   gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
   ```

## Deploy (from the repository root)
```
gcloud run deploy arcanora --source . --region europe-west1 --allow-unauthenticated --min-instances 0 --max-instances 2 --memory 512Mi
```
Cloud Build builds the Dockerfile and gives you an address like `https://arcanora-xxxxx.europe-west1.run.app`.

## Settings (secrets) — once, then only when they change
Set them in Cloud Run → arcanora → Edit & deploy new revision → Variables & Secrets, with the same names as in
`web/.env.local`: `DATABASE_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `FACEBOOK_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET`,
`ADMIN_EMAILS`, `APP_URL` (the run.app address, later `https://arcanora.com`), and `ANTHROPIC_API_KEY` when you have it.

## After the first deploy
- Add `<APP_URL>/api/auth/oauth/google/callback` and `.../facebook/callback` in the Google and Meta consoles.
- Domain: Cloud Run → Manage custom domains → `arcanora.com` → copy the DNS records into your domain registrar.

## Notes
- `--min-instances 0` keeps it free: after a quiet period the first visitor waits a few seconds while it starts.
- `--max-instances 2` caps cost if traffic spikes. Raise both when there is income.
