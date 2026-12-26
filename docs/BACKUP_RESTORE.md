# BACKUP_RESTORE
## Schedule (GitHub Actions `db-backup.yml`, free)
- Daily 03:17 Cairo → kept 14 days. Every Friday → "weekly", kept 90 days. 1st of month → "monthly", kept 400 days (private repo).
- Each run restores the dump into a fresh Postgres 17 and compares row counts (products, variants, orders, order_items, customers, movements, returns). Run fails loudly if they differ.
- Encrypted with AES-256 (PBKDF2, 600k iterations) using `BACKUP_PASSPHRASE`. Keep the passphrase offline too — without it backups can't be opened.
## Setup (once)
1. Neon → SQL editor: `CREATE ROLE backup_ro LOGIN PASSWORD '<strong>'; GRANT pg_read_all_data TO backup_ro;` → use its connection string as `NEON_BACKUP_URL`.
2. GitHub → Settings → Secrets and variables → Actions: add `NEON_BACKUP_URL`, `BACKUP_PASSPHRASE`.
3. Actions → db-backup → Run workflow (first test).
## Restore
1. Download the artifact, verify: `sha256sum -c SHA256SUMS.txt`
2. Decrypt: `openssl enc -d -aes-256-cbc -pbkdf2 -iter 600000 -in sham-db-DATE.dump.enc -out db.dump -pass pass:'<passphrase>'`
3. Create a new Neon branch (or database), then: `pg_restore --no-owner --no-privileges -d "<new connection string>" db.dump`
4. Point `DATABASE_URL` of a Preview deployment to it, verify, then switch Production.
Also available: Admin → الاستهلاك والنسخ الاحتياطي → JSON export (manual).
