# Deploying Python Academy to Cloudflare Pages (free)

Nothing here costs money. Do not enter a card, and do not pick any paid plan. Cloudflare's Free plan is enough: 500 builds per month and unlimited static requests for a project like this.

## Option A: Direct Upload (simplest, no GitHub needed)
1. Go to https://dash.cloudflare.com/sign-up and create a free account with your email. Verify the email.
2. In the dashboard open Workers & Pages, then Create application. At the bottom pick the link to continue to Pages, then "Upload your static files" (Direct Upload).
3. Project name: python-academy. Your address will be python-academy.pages.dev (or similar if taken).
4. Upload python-academy-dist-v0.1.zip (unzip it first if the page asks for a folder, and drag the folder). The files index.html, assets and sw.js must be at the top level.
5. Click Deploy. When done, open the .pages.dev link on your phone.
Updates: upload the next dist zip as a new deployment. (You cannot later switch a Direct Upload project to Git.)

## Option B: GitHub + Cloudflare (automatic updates)
1. Create a free GitHub account at https://github.com/signup.
2. Create a new PRIVATE repository named python-academy (no README).
3. Upload the project: on the repo page choose "uploading an existing file", drag in the CONTENTS of python-academy-v0.1.zip (unzipped; not node_modules or dist), commit.
4. In Cloudflare: Workers & Pages, Create, continue to Pages, "Import an existing Git repository", connect GitHub, allow access to ONLY the python-academy repository.
5. Build settings: Framework preset React (Vite), Build command `npm run build`, Output directory `dist`, production branch main. The `.node-version` file already sets Node 22.
6. Save and Deploy.

## What I need from you
- Tell me which option you chose and the final .pages.dev address.
- No passwords, tokens or card details in chat. If I need access later (for example an API token to push updates), I will send a secure vault link.
- Say "approved to deploy" before you publish. Nothing is public until you do this yourself.

## Verified locally before deployment
- Production build succeeds (`npm run build`).
- Security headers in public/_headers (CSP allows only this site and cdn.jsdelivr.net for Python) were tested locally with Python running.
- No API keys, tokens or secrets in the source or the built files. No .env files.
- No paid service is used. The only outside request is downloading Pyodide from cdn.jsdelivr.net.
