import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const PROTECTED = ['apps', 'data', 'backup', 'utils'];

const deny = (filePath, reason) => JSON.stringify({
  hookSpecificOutput: {
    hookEventName: 'PreToolUse',
    permissionDecision: 'deny',
    permissionDecisionReason: reason,
  },
});

function insideProtected(absPath) {
  const normalized = absPath.replace(/\\/g, '/');
  for (const dir of PROTECTED) {
    const root = `${REPO}/${dir}/`;
    if (normalized === `${REPO}/${dir}` || normalized.startsWith(root)) return dir;
  }
  return null;
}

let input = '';
for await (const chunk of process.stdin) input += chunk;

let payload;
try {
  payload = JSON.parse(input);
} catch {
  process.stdout.write('{}');
  process.exit(0);
}

const filePath = payload?.tool_input?.file_path ?? payload?.tool_input?.notebook_path;
if (!filePath) {
  process.stdout.write('{}');
  process.exit(0);
}

const abs = path.isAbsolute(filePath) ? filePath : path.resolve(REPO, filePath);
const hit = insideProtected(abs);

if (hit) {
  process.stdout.write(deny(
    abs,
    `${hit}/ es estado de ejecución que escribe la cadena; no se edita a mano (hook deny-estado-corrida).`,
  ));
} else {
  process.stdout.write('{}');
}
