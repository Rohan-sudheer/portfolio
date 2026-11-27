# Rohan Sudheer: Portfolio

Next.js 16 portfolio with a pixel-art fixed-wing UAV hero that loiters around your cursor,
per-project case-study pages, and a password-protected admin at `/admin`.

## Run locally

```bash
npm install
cp .env.example .env.local   # set ADMIN_PASSWORD and ADMIN_SECRET
npm run dev                  # http://localhost:3000
```

## Content

- Projects: `data/projects.json`
- Project images: `data/uploads/` (served at `/media/<file>`)

The admin (`/admin`) edits these files directly, so it saves on any host with a writable disk
(`next dev`, or `next start` on a VPS or Render).

## Deploying on Vercel

1. Import the GitHub repo in Vercel. Every push to `main` redeploys.
2. Add the environment variables `ADMIN_PASSWORD` and `ADMIN_SECRET` in
   Vercel → Project → Settings → Environment Variables.

Vercel's filesystem is read-only, so **admin edits can't be saved on the live site**. The admin
shows a message instead. Workflow: edit projects locally at `localhost:3000/admin`, then
`git add data && git commit && git push`, and Vercel redeploys with the changes.
