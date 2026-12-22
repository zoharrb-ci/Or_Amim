# GitHub Traffic & Actions Snapshots

GitHub's **Traffic** tab keeps only a rolling **14-day window**. The scheduled workflow at `.github/workflows/traffic-snapshot.yml` archives daily deduplicated CSV files in this directory so you keep historical records for course documentation:

- `github_views.csv` — daily page/repository views (`date_utc,count,uniques,fetched_at`)
- `github_clones.csv` — daily clones (`date_utc,count,uniques,fetched_at`)
- `github_actions_runs.csv` — recent GitHub Actions & Pages deployment runs so automated CI activity is logged separately from student traffic

You can load any of these CSV files directly inside **Back Office → Traffic Monitor → Load Snapshot CSV**.

## One-time setup for `/traffic/views` and `/traffic/clones`

The default `GITHUB_TOKEN` in GitHub Actions does **not** have permission to read `/repos/{owner}/{repo}/traffic/*`. To enable automated daily exports:

1. In GitHub, open **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Restrict it to repository `zoharrb-ci/Or_Amim` with **read-only** permissions:
   - **Administration**: Read-only (required by GitHub for traffic views/clones)
   - **Actions**: Read-only
   - **Metadata**: Read-only
3. Copy the token and add it to the repository under **Settings → Secrets and variables → Actions → New repository secret**:
   - Name: `TRAFFIC_GITHUB_TOKEN`
   - Value: *(paste token)*
4. Run **Actions → Archive GitHub Traffic Snapshot → Run workflow** once to generate the first snapshot immediately.

## Privacy note

Student gameplay analytics stored in Firestore (`/trafficSessions`) are strictly privacy-safe for school / Ministry of Education use:
- No IP addresses logged
- No browser/device fingerprinting (`userAgent`, screen size, etc.)
- Visitor tokens are random and rotate daily (UTC)
- No student reflection text is stored in cloud databases by default
- `navigator.doNotTrack` is honored, and automated checks (`navigator.webdriver === true`) are flagged separately from student traffic
