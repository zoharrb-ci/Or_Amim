import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const REPO = process.env.GITHUB_REPOSITORY || 'zoharrb-ci/Or_Amim';
if (!/^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/.test(REPO)) {
  throw new Error(`Invalid GITHUB_REPOSITORY format: ${REPO}`);
}

const TRAFFIC_TOKEN = (process.env.TRAFFIC_GITHUB_TOKEN || '').trim();
const FALLBACK_TOKEN = (process.env.GITHUB_TOKEN || '').trim();
const OUT_DIR = join(process.cwd(), 'docs', 'traffic');
const FETCHED_AT = new Date().toISOString();

function csvCell(value) {
  let str = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function parseSimpleCsv(text) {
  const clean = text.replace(/^\uFEFF/, '');
  const lines = clean.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return { headers: [], rows: [] };

  const parseLine = (line) => {
    const cells = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (inQuotes) {
        if (ch === '"') {
          if (line[i + 1] === '"') {
            cur += '"';
            i += 1;
          } else {
            inQuotes = false;
          }
        } else {
          cur += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        cells.push(cur);
        cur = '';
      } else {
        cur += ch;
      }
    }
    cells.push(cur);
    return cells;
  };

  return {
    headers: parseLine(lines[0]),
    rows: lines.slice(1).map(parseLine),
  };
}

async function readExistingMap(filePath, keyColumnIndex = 0) {
  const map = new Map();
  try {
    const raw = await readFile(filePath, 'utf8');
    const parsed = parseSimpleCsv(raw);
    for (const row of parsed.rows) {
      const key = row[keyColumnIndex];
      if (key) map.set(key, row);
    }
  } catch {
    // File does not exist yet
  }
  return map;
}

async function writeCsv(filePath, headers, rowsMap, sortDesc = false) {
  const entries = Array.from(rowsMap.entries()).sort(([a], [b]) =>
    sortDesc ? b.localeCompare(a) : a.localeCompare(b),
  );
  const lines = [headers.join(','), ...entries.map(([, row]) => row.map(csvCell).join(','))];
  await writeFile(filePath, `${lines.join('\n')}\n`, 'utf8');
}

async function githubGet(path, token) {
  if (!token) return { status: 0, ok: false, data: null };
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'or-amim-traffic-snapshot',
    },
  });
  if (!res.ok) {
    return { status: res.status, ok: false, data: null };
  }
  return { status: res.status, ok: true, data: await res.json() };
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  // 1. Repository traffic views & clones (requires TRAFFIC_GITHUB_TOKEN with admin/push read)
  if (!TRAFFIC_TOKEN) {
    console.warn(
      '::warning::TRAFFIC_GITHUB_TOKEN is not set. Skipping /traffic/views and /traffic/clones snapshot. See docs/traffic/README.md to enable historical GitHub traffic archiving.',
    );
  } else {
    const viewsRes = await githubGet(`/repos/${REPO}/traffic/views`, TRAFFIC_TOKEN);
    if (viewsRes.ok && Array.isArray(viewsRes.data?.views)) {
      const viewsPath = join(OUT_DIR, 'github_views.csv');
      const existing = await readExistingMap(viewsPath, 0);
      for (const item of viewsRes.data.views) {
        const dateKey = String(item.timestamp || '').slice(0, 10);
        if (!dateKey) continue;
        existing.set(dateKey, [
          dateKey,
          Number(item.count || 0),
          Number(item.uniques || 0),
          FETCHED_AT,
        ]);
      }
      await writeCsv(viewsPath, ['date_utc', 'count', 'uniques', 'fetched_at'], existing, false);
      console.log(`Updated github_views.csv (${existing.size} days).`);
    } else {
      console.warn(
        `::warning::Could not fetch /traffic/views (HTTP ${viewsRes.status}). Ensure TRAFFIC_GITHUB_TOKEN has Administration: Read access.`,
      );
    }

    const clonesRes = await githubGet(`/repos/${REPO}/traffic/clones`, TRAFFIC_TOKEN);
    if (clonesRes.ok && Array.isArray(clonesRes.data?.clones)) {
      const clonesPath = join(OUT_DIR, 'github_clones.csv');
      const existing = await readExistingMap(clonesPath, 0);
      for (const item of clonesRes.data.clones) {
        const dateKey = String(item.timestamp || '').slice(0, 10);
        if (!dateKey) continue;
        existing.set(dateKey, [
          dateKey,
          Number(item.count || 0),
          Number(item.uniques || 0),
          FETCHED_AT,
        ]);
      }
      await writeCsv(clonesPath, ['date_utc', 'count', 'uniques', 'fetched_at'], existing, false);
      console.log(`Updated github_clones.csv (${existing.size} days).`);
    } else {
      console.warn(
        `::warning::Could not fetch /traffic/clones (HTTP ${clonesRes.status}). Ensure TRAFFIC_GITHUB_TOKEN has Administration: Read access.`,
      );
    }
  }

  // 2. GitHub Actions & Pages deployment runs (separates CI activity from student traffic)
  const actionsToken = TRAFFIC_TOKEN || FALLBACK_TOKEN;
  if (actionsToken) {
    const runsRes = await githubGet(`/repos/${REPO}/actions/runs?per_page=30`, actionsToken);
    if (runsRes.ok && Array.isArray(runsRes.data?.workflow_runs)) {
      const runsPath = join(OUT_DIR, 'github_actions_runs.csv');
      const existing = await readExistingMap(runsPath, 0);
      for (const run of runsRes.data.workflow_runs) {
        const runId = String(run.id || '');
        if (!runId) continue;
        existing.set(runId, [
          runId,
          String(run.name || ''),
          String(run.event || ''),
          String(run.status || ''),
          String(run.conclusion || ''),
          String(run.created_at || ''),
          String(run.html_url || ''),
        ]);
      }
      await writeCsv(
        runsPath,
        ['run_id', 'name', 'event', 'status', 'conclusion', 'created_at', 'html_url'],
        existing,
        true,
      );
      console.log(`Updated github_actions_runs.csv (${existing.size} runs).`);
    } else {
      console.warn(`::warning::Could not fetch /actions/runs (HTTP ${runsRes.status}).`);
    }
  }
}

main().catch((err) => {
  console.error('Traffic snapshot export failed:', err);
  process.exitCode = 1;
});
