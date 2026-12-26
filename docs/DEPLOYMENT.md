# DEPLOYMENT
- Branches: `main` = live site, `dev` = Vercel Preview (test copy). Content saves from a preview commit to `dev` only.
- Env vars (Production + Preview): `DATABASE_URL` (Neon via Vercel Storage), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `GITHUB_TOKEN` (fine-grained, sham-fashion only, Contents RW).
- After changing admin sources: `node scripts/build-admin.js`, commit `admin/admin.js`.
- Release: merge `dev` → `main` after approval. Rollback: Vercel → Deployments → Promote previous; DB: Neon point-in-time restore.
- Backups: Admin → الاستهلاك والنسخ الاحتياطي → JSON; CSV exports per section.

## Environment separation (required)
- Production env vars → Neon **main** branch. Preview env vars → a separate Neon branch/database (e.g. `dev`) with test data only. Set `APP_ENV=production` / `preview` explicitly.
- The DB remembers its environment (`meta.db_env`); a mismatch returns `db_env_mismatch` and nothing runs.
- Production orders stay WhatsApp-only until Admin → الاستهلاك → جاهزية الطلبات passes (shipping fees for all active governorates + opening stock for every published SKU) and the owner switches them on.
- Optional real usage: `NEON_API_KEY` + `NEON_PROJECT_ID`.
- Backups: see BACKUP_RESTORE.md. Making the repo private: Vercel Hobby and Cloudflare Pages both deploy from private repos via their GitHub apps; GitHub Actions on private repos get 2,000 free minutes/month (backup ≈ 2–3 min/day).
