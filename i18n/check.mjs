#!/usr/bin/env node
/*
  Translation rule checks for i18n/ar.json (run after node i18n/build.mjs --all).
    node i18n/check.mjs            print problems; exit 1 if any
    node i18n/check.mjs --split    also write i18n/review/review-<page>.json for reviewers (one file per page)
  Checks (rules in i18n/glossary.md):
   - double:   an Arabic value that writes a term twice, "Arabic (English)"
   - translit: an Arabic transliteration of a name/term that must stay in English
   - missing:  a brand / model / code / standard / acronym from the English that is not in the Arabic unchanged
*/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ALL_FILE = path.join(ROOT, 'i18n', 'all.json');
if (!fs.existsSync(ALL_FILE)) { console.error('✗ i18n/all.json not found. Run: node i18n/build.mjs --all'); process.exit(1); }
const all = JSON.parse(fs.readFileSync(ALL_FILE, 'utf8'));

// ---------- project word lists (the only company-specific part) ----------
// Arabic spellings of names that must stay in English
const TRANSLIT = ['إيه إس إل', 'أي إس إل', 'اي اس ال', 'جلف', 'واتساب', 'لينكدإن', 'لينكد إن', 'إنستغرام', 'انستغرام', 'إنستجرام', 'فورج ويب',
  'إيتون', 'ايتون', 'بوش', 'هانيويل', 'شنايدر', 'ليجراند', 'لوغراند', 'هيكفيجن', 'هيكفيجين', 'أكسيس', 'سامسونج', 'بلدن', 'نوردن', 'فيبيديا', 'إنتيجرا'];
// Latin tokens that are ordinary words or acronyms the Arabic translates on purpose (not names/codes)
const COMMON = new Set(['I', 'A', 'UAE', 'UK', 'Q1', 'Q2', 'FAQ', 'AI', 'HQ', 'OK']);
// Reviewed per string: { "English string": ["token", …] } for a name-like token used as an ordinary word there
const REVIEWED = {
  'Yes, with guest room management systems, PA/background music and life safety systems.': ['PA/background'], // PA kept, "background music" translated
  'Hotels, with guest room management systems, PA/background music and life safety systems': ['PA/background'] // the same, on /industries/
};
// Brands, products and platforms that look like ordinary words but must stay in English
const BRANDS = /^(ASL|GULF|Gulf|Ateis|Eaton|AWEX|CEAG|Cooper|Ambient|ABB|Schneider|Interra|Comelit|Legrand|Fermax|Bosch|Axis|Hikvision|Pelco|Samsung|Honeywell|Sentrol|FAAC|CAME|Norden|Opterna|Belden|TOA|Audemo|Triax|Televes|WISI|Alcad|Zenitel|VIPEDIA|INTEGRA|iVENCS|VIPA|Dante|KNX|DALI|LinkedIn|Instagram|ForgeWeb)$/;

// ---------- engine ----------
const KEEP_HINT = /^(?=.*[A-Z0-9])[A-Za-z0-9][A-Za-z0-9.+\-/×]*$/; // looks like a name / code / acronym
const tokens = en => (en.replace(/<[^>]+>/g, ' ').match(/[A-Za-z0-9][A-Za-z0-9.+\-/]*[A-Za-z0-9+]|[A-Za-z0-9]/g) || [])
  .filter(t => !/^[A-Za-z]+(-[A-Za-z]+)+$/.test(t)) // hyphenated words ("Life-Safety") are prose
  .filter(t => !/^[A-Za-z][a-z]+(\/[A-Za-z][a-z]+)+$/.test(t)) // so are words joined by a slash ("Audio/video")
  .filter(t => BRANDS.test(t) || (KEEP_HINT.test(t) && !COMMON.has(t) && !/^\d+([.,]\d+)?$/.test(t) && /[A-Za-z]/.test(t) && !/^[A-Z][a-z]+$/.test(t)));

const probs = [];
for (const it of all) {
  const ar = it.ar || '';
  if (!/[؀-ۿ]/.test(ar)) continue; // identity entries (brand-only) need no check
  const flags = [];
  const dbl = ar.match(/[؀-ۿ][^()\n]{0,40}\(([A-Za-z][A-Za-z0-9 .\-/+]*)\)/g);
  // "Arabic (English)" is a double unless the English itself has that "(X)", e.g. "Extra Low Voltage (ELV)"
  const dbls = (dbl || []).filter(x => !it.en.includes('(' + x.match(/\(([^)]*)\)$/)[1]));
  if (dbls.length) flags.push('double: ' + dbls.map(x => x.slice(-30)).join(' | '));
  const tl = TRANSLIT.filter(t => ar.includes(t));
  if (tl.length) flags.push('translit: ' + tl.join(', '));
  const miss = [...new Set(tokens(it.en))].filter(t => !ar.includes(t) && !(REVIEWED[it.en] || []).includes(t));
  if (miss.length) flags.push('missing: ' + miss.join(', '));
  if (flags.length) probs.push({ ...it, flags });
}
const by = {}; probs.forEach(p => p.flags.forEach(f => { const k = f.split(':')[0]; by[k] = (by[k] || 0) + 1; }));
console.log((probs.length ? '✗ ' : '✓ ') + probs.length + ' strings with rule problems', by);
if (process.argv[2] === '--split') {
  const flagged = new Map(probs.map(p => [p.en, p.flags]));
  const g = {};
  for (const it of all) { const pg = it.section.split(' › ')[0].replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home'; (g[pg] = g[pg] || []).push({ ...it, flags: flagged.get(it.en) || [] }); }
  fs.mkdirSync(path.join(ROOT, 'i18n', 'review'), { recursive: true });
  for (const k in g) fs.writeFileSync(path.join(ROOT, 'i18n', 'review', 'review-' + k + '.json'), JSON.stringify(g[k], null, 1));
  console.log('review files:', Object.fromEntries(Object.entries(g).map(([k, v]) => [k, v.length + ' strings, ' + v.filter(x => x.flags.length).length + ' flagged'])));
} else probs.slice(0, 40).forEach(p => console.log('-', JSON.stringify(p.en).slice(0, 60), '→', p.flags.join(' ; ').slice(0, 140)));
process.exitCode = probs.length ? 1 : 0;
