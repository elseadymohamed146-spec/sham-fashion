# DEPLOYMENT
- Branches: `main` = live site, `dev` = Vercel Preview (test copy). Content saves from a preview commit to `dev` only.
- Env vars (Production + Preview): `DATABASE_URL` (Neon via Vercel Storage), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `GITHUB_TOKEN` (fine-grained, sham-fashion only, Contents RW).
- After changing admin sources: `node scripts/build-admin.js`, commit `admin/admin.js`.
- Release: merge `dev` → `main` after approval. Rollback: Vercel → Deployments → Promote previous; DB: Neon point-in-time restore.
- Backups: Admin → الاستهلاك والنسخ الاحتياطي → JSON; CSV exports per section.
