import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { build } from 'esbuild';

const ROOT = process.cwd();
const OUT_AUDIO_DIR = path.join(ROOT, 'public', 'audio');
const OUT_MANIFEST_FILE = path.join(ROOT, 'src', 'audio', 'narrationManifest.ts');
const TTS_ENDPOINT = process.env.TTS_ENDPOINT || 'http://localhost:3000/api/tts';
const CONCURRENCY = 3;

function hashText(text) {
  return crypto.createHash('sha256').update(text).digest('hex').slice(0, 12);
}

async function loadAppData() {
  const entryCode = `
    export {
      WELCOME_STORY_CARDS,
      ENTRANCE_CARD_COPY,
      INTEGRATION_GATE_COPY,
      HISTORICAL_SOURCES,
      STATIONS,
      RIDDLES,
      DIALOGUE_CARDS,
    } from './src/data/content.ts';
    export { GLOSSARY_ITEMS } from './src/data/glossary.ts';
    export {
      STUDENT_GUIDE_CARDS,
      TEACHER_FRAMING_STORY,
      TEACHER_GUIDE_SECTIONS,
    } from './src/data/guides.ts';
    export { getNextGuidedTarget } from './src/game/progression.ts';
    export { PROPHET_SOURCE_TIPS } from './src/game/prophetTips.ts';
    export { BIBLICAL_CHARACTERS } from './src/data/biblicalCharacters.ts';
  `;

  const res = await build({
    stdin: {
      contents: entryCode,
      resolveDir: ROOT,
      loader: 'ts',
    },
    bundle: true,
    platform: 'node',
    format: 'esm',
    write: false,
    define: {
      'import.meta.env.BASE_URL': '"./"',
    },
    plugins: [
      {
        name: 'stub-images',
        setup(b) {
          b.onLoad({ filter: /\.(jpg|jpeg|png|webp|svg)$/ }, () => ({
            contents: 'export default "stub.jpg";',
            loader: 'js',
          }));
        },
      },
    ],
  });

  const code = res.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
  return import(dataUrl);
}

function collectNarrationTexts(data) {
  const set = new Set();
  const add = (t) => {
    const cleaned = String(t ?? '').trim();
    if (cleaned) set.add(cleaned);
  };

  // 1. Welcome story cards
  for (const card of data.WELCOME_STORY_CARDS) {
    add(card.narrationText);
  }

  // 2. Prophet guidance strip (all 6 ordered states)
  const states = [
    { c: [false, false, false, false], g: false },
    { c: [true, false, false, false], g: false },
    { c: [true, true, false, false], g: false },
    { c: [true, true, true, false], g: false },
    { c: [true, true, true, true], g: false },
    { c: [true, true, true, true], g: true },
  ];
  for (const st of states) {
    add(data.getNextGuidedTarget(st.c, st.g, data.STATIONS).prophetLine);
  }

  // 3. Prophet hero comic bubble tips
  for (const tip of data.PROPHET_SOURCE_TIPS) {
    add(`${tip.headline} ${tip.text}`);
  }

  // 4. Entrance station modal
  const e = data.ENTRANCE_CARD_COPY;
  add(`${e.title}. ${e.story}`);
  add(`${e.exerciseTitle}. ${e.exerciseSteps.map((s) => `${s.label}: ${s.text}`).join(' ')}`);
  add(e.reflectPrompt);

  // 5. All 4 stations modals
  for (const st of data.STATIONS) {
    add(`${st.name}. ${st.storyShort}`);
    add(`${st.somaticTitle}. ${st.exerciseSteps.map((s) => `${s.label}: ${s.text}`).join(' ')}`);
    add(`${st.arcadeTitle}. ${st.arcadeInstruction}`);
    add(st.reflectPrompt);
  }

  // 6. All 8 riddles (question+options, hint, insight)
  for (const r of data.RIDDLES) {
    add(`${r.question} אֶפְשָׁרוּת רִאשׁוֹנָה: ${r.options.join('. אֶפְשָׁרוּת נוֹסֶפֶת: ')}`);
    add(r.hint);
    add(r.insight);
  }

  // 7. Integration gate modal
  add(data.INTEGRATION_GATE_COPY.story);
  add(`${data.INTEGRATION_GATE_COPY.pledgeInstruction} ${data.INTEGRATION_GATE_COPY.pledgeQuote}`);

  // 8. Dialogue cards
  for (const card of data.DIALOGUE_CARDS) {
    add(`${card.title}. ${card.story} שְׁאֵלָה לְשִׂיחַ: ${card.question}`);
  }

  // 9. Historical sources & glossary items
  for (const src of [...data.HISTORICAL_SOURCES, ...data.GLOSSARY_ITEMS]) {
    add(`${src.title}. ${src.description}`);
  }

  // 10. Student & Teacher vocalized guides
  for (const card of data.STUDENT_GUIDE_CARDS) {
    add(card.narrationText);
  }
  add(data.TEACHER_FRAMING_STORY.fullNarrationText);
  for (const section of data.TEACHER_GUIDE_SECTIONS) {
    add(section.narrationText);
  }

  // 11. Wandering biblical Temple-era characters
  for (const ch of data.BIBLICAL_CHARACTERS) {
    add(ch.narrationText);
  }

  return [...set];
}

async function synthesizeAndSaveMp3(text, outMp3Path) {
  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const resp = await fetch(TTS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      if (!resp.ok) {
        const body = await resp.text();
        const err = new Error(`HTTP ${resp.status}: ${body.slice(0, 140)}`);
        if (resp.status === 429 || body.includes('429') || body.includes('Rate limit exceeded')) {
          err.name = 'QuotaExceededError';
          throw err;
        }
        throw err;
      }
      const json = await resp.json();
      if (!json.audioBase64) throw new Error('Empty audioBase64');

      const tmpWav = path.join(os.tmpdir(), `prophet_${process.pid}_${hashText(text)}.wav`);
      fs.writeFileSync(tmpWav, Buffer.from(json.audioBase64, 'base64'));
      try {
        execFileSync(
          'ffmpeg',
          ['-y', '-loglevel', 'error', '-i', tmpWav, '-ac', '1', '-ar', '24000', '-b:a', '48k', outMp3Path],
          { stdio: 'pipe' },
        );
      } finally {
        fs.rmSync(tmpWav, { force: true });
      }
      return;
    } catch (err) {
      lastErr = err;
      if (err?.name === 'QuotaExceededError') throw err;
      await new Promise((r) => setTimeout(r, 800 * attempt));
    }
  }
  throw lastErr;
}

async function main() {
  fs.mkdirSync(OUT_AUDIO_DIR, { recursive: true });
  const data = await loadAppData();
  const texts = collectNarrationTexts(data);
  console.log(`Found ${texts.length} unique Prophet narration clips.`);

  const manifest = {};
  let created = 0;
  let skipped = 0;
  let failed = 0;
  let quotaHit = false;
  const queue = [];

  for (let idx = 0; idx < texts.length; idx++) {
    const text = texts[idx];
    const fileName = `p_${hashText(text)}.mp3`;
    const outPath = path.join(OUT_AUDIO_DIR, fileName);
    if (fs.existsSync(outPath) && fs.statSync(outPath).size > 1000) {
      manifest[text] = fileName;
      skipped++;
    } else {
      queue.push({ text, idx });
    }
  }

  async function worker() {
    while (queue.length > 0 && !quotaHit) {
      const item = queue.shift();
      if (!item) return;
      const fileName = `p_${hashText(item.text)}.mp3`;
      const outPath = path.join(OUT_AUDIO_DIR, fileName);
      manifest[item.text] = fileName;

      try {
        await synthesizeAndSaveMp3(item.text, outPath);
        created++;
        if ((created + skipped) % 10 === 0 || created === 1) {
          console.log(`Progress: ${created + skipped}/${texts.length} (new=${created}, cached=${skipped})`);
        }
      } catch (err) {
        failed++;
        delete manifest[item.text];
        if (err?.name === 'QuotaExceededError') {
          quotaHit = true;
          console.error(`QUOTA REACHED — saving partial manifest. ${err.message}`);
          return;
        }
        console.error(`FAILED [${item.idx}]: ${err.message}`);
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  const entries = Object.entries(manifest)
    .sort(([a], [b]) => a.localeCompare(b, 'he'))
    .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`)
    .join('\n');

  const manifestSource = `// Auto-generated by scripts/generate-prophet-audio.mjs — do not edit by hand.
// Pre-rendered studio Prophet narration clips (Gemini 3.8 TTS, voice: Charon)
// stored in public/audio/ so GitHub Pages plays the exact same high-quality voice.

export const STATIC_NARRATION_FILES: Readonly<Record<string, string>> = {
${entries}
};

export function getStaticNarrationUrl(text: string): string | null {
  const file = STATIC_NARRATION_FILES[text.trim()];
  if (!file) return null;
  const base =
    typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
      ? import.meta.env.BASE_URL
      : './';
  return \`\${base}audio/\${file}\`;
}
`;

  fs.writeFileSync(OUT_MANIFEST_FILE, manifestSource, 'utf8');

  const totalBytes = fs
    .readdirSync(OUT_AUDIO_DIR)
    .filter((f) => f.endsWith('.mp3'))
    .reduce((sum, f) => sum + fs.statSync(path.join(OUT_AUDIO_DIR, f)).size, 0);

  console.log(
    `Done! total=${texts.length}, created=${created}, skipped=${skipped}, failed=${failed}, librarySize=${(
      totalBytes /
      (1024 * 1024)
    ).toFixed(2)} MB`,
  );
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
