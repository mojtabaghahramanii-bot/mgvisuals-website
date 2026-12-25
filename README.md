# MGVISUALS website

A responsive static portfolio website prepared for Cloudflare Pages.

## Files
- `index.html` – Home
- `services.html` – Services
- `work.html` – Selected work / case studies
- `about.html` – About and collaboration note
- `contact.html` – Project enquiry form (opens a prefilled email; no backend required)
- `404.html` – Not found page
- `assets/` – CSS and JavaScript

## Deploy to Cloudflare Pages

### Option A: Direct upload (no build command)
1. Sign in to Cloudflare Dashboard.
2. Open **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
3. Create a project named `mgvisuals`.
4. Upload the contents of this folder (the HTML files and `assets` folder, not the enclosing parent folder).
5. Deploy. The site should be available at `https://mgvisuals.pages.dev`.

### Option B: Connect a Git repository
1. Push this folder to a GitHub repository.
2. In Cloudflare Pages choose **Connect to Git** and select that repository.
3. Framework preset: **None**. Build command: leave empty. Build output directory: `/` (repository root).

## Connect a custom domain
1. In the Pages project open **Custom domains** → **Set up a custom domain**.
2. Enter `mgvisuals.com` and follow Cloudflare's exact DNS instructions.
3. Add `www.mgvisuals.com` as a second custom domain if desired, then choose the canonical redirect in Cloudflare.
4. If Cloudflare asks to change nameservers, do so only at the registrar after confirming you control the domain and reviewing any existing email/DNS records. Do not delete MX, SPF, DKIM or DMARC records used by email.

## Before public launch
- Confirm that `mgvisuals.com` is registered to you and accessible.
- Confirm the public contact email shown on the site is the intended business enquiry address.
- Add approved portfolio images, client permissions and verified outcomes. Current project descriptions are cautious summaries based on available project context; they do not claim independent certifications, client endorsements or performance metrics.
- The enquiry form uses `mailto:` and opens the visitor's email application. To collect leads without requiring an email app, connect a form backend such as Cloudflare Workers, Formspark or Basin and update the form handler.

No secrets, account credentials or API keys are included.
