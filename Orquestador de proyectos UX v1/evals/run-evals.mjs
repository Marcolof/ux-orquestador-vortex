// Corre los casos de evals/cases.json contra una versión del plugin usando `claude -p`.
// Uso: node evals/run-evals.mjs --label baseline-0.3.1 [--plugin <dir|zip>] [--cases 01,03] [--budget 3]
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith('--') ? [...acc, [a.slice(2), all[i + 1]]] : acc), [])
);
const label = args.label ?? `run-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}`;
const plugin = path.resolve(args.plugin ?? path.join(here, '..', 'plugins', 'project-orchestrator-ux'));
const budget = args.budget ?? '3';
const only = args.cases ? args.cases.split(',') : null;
const { cases, followup_default } = JSON.parse(fs.readFileSync(path.join(here, 'cases.json'), 'utf8'));

// En Windows el shim claude.cmd no se puede lanzar sin shell; se usa el wrapper JS con node.
function claudeCommand() {
  if (process.env.CLAUDE_BIN) return [process.env.CLAUDE_BIN, []];
  const wrapper = path.join(process.env.APPDATA ?? '', 'npm', 'node_modules', '@anthropic-ai', 'claude-code', 'cli-wrapper.cjs');
  if (process.platform === 'win32' && fs.existsSync(wrapper)) return [process.execPath, [wrapper]];
  return ['claude', []];
}

// isolated: sin settings ni skills de usuario, para que el caso no dependa del equipo que lo corre.
function runClaude(cwd, prompt, sessionId, isolated) {
  const [bin, pre] = claudeCommand();
  const cli = [
    ...pre, '-p', prompt,
    ...(isolated ? ['--setting-sources', 'project,local'] : []),
    '--plugin-dir', plugin,
    '--output-format', 'json',
    '--permission-mode', 'acceptEdits',
    '--allowedTools', 'Read,Glob,Grep,Write,Edit',
    '--max-turns', '40',
    '--max-budget-usd', budget,
    ...(sessionId ? ['--resume', sessionId] : []),
  ];
  const r = spawnSync(bin, cli, { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, timeout: 20 * 60 * 1000 });
  try { return JSON.parse(r.stdout); } catch { return { is_error: true, result: r.stdout || r.stderr || String(r.error) }; }
}

function tree(dir, base = dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? tree(p, base) : [`${path.relative(base, p).replaceAll('\\', '/')} (${fs.statSync(p).size} B)`];
  });
}

const outRoot = path.join(here, 'runs', label);
const summary = [`# ${label}`, '', `Plugin: \`${plugin}\``, `Fecha: ${new Date().toISOString()}`, '', '| Caso | Turnos | Costo USD | Error | Denegaciones |', '|---|---|---|---|---|'];

for (const c of cases.filter(c => !only || only.some(o => c.id.startsWith(o)))) {
  const work = path.join(os.tmpdir(), 'ux-evals', label, c.id);
  fs.rmSync(work, { recursive: true, force: true });
  // Una fixture puede ser una lista: base + overlays, copiados en orden.
  for (const f of [].concat(c.fixture)) fs.cpSync(path.join(here, 'fixtures', f), work, { recursive: true });
  const before = new Set(tree(work));
  const out = path.join(outRoot, c.id);
  fs.mkdirSync(out, { recursive: true });

  const prompts = [`/ux-orchestrate ${c.prompt}`, ...Array(c.followups ?? 0).fill(followup_default)];
  const transcript = [`# ${c.id}`, ''];
  let sessionId, cost = 0, turns = 0, error = false, denials = 0;
  for (const [i, p] of prompts.entries()) {
    console.log(`[${c.id}] turno ${i + 1}/${prompts.length}`);
    const res = runClaude(work, p, sessionId, c.isolated);
    fs.writeFileSync(path.join(out, `turn-${i + 1}.json`), JSON.stringify(res, null, 2));
    sessionId = res.session_id ?? sessionId;
    cost += res.total_cost_usd ?? 0;
    turns += res.num_turns ?? 0;
    denials += res.permission_denials?.length ?? 0;
    error ||= !!res.is_error;
    transcript.push(`## Usuario ${i + 1}`, '', p, '', `## Orquestador ${i + 1}`, '', res.result ?? '(sin resultado)', '');
    if (res.is_error) break;
  }
  const after = tree(work);
  fs.writeFileSync(path.join(out, 'transcript.md'), transcript.join('\n'));
  fs.writeFileSync(path.join(out, 'files-after.txt'), after.map(f => (before.has(f) ? '  ' : '+ ') + f).join('\n'));
  fs.cpSync(work, path.join(out, 'workspace'), { recursive: true });
  summary.push(`| ${c.id} | ${turns} | ${cost.toFixed(2)} | ${error ? 'sí' : 'no'} | ${denials} |`);
}

fs.writeFileSync(path.join(outRoot, 'SUMMARY.md'), summary.join('\n') + '\n');
console.log(`Listo: ${outRoot}`);
