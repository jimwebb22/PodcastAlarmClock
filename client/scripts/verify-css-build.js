// Fails the build if Tailwind did not run.
//
// Create React App only runs Tailwind when it finds client/tailwind.config.js
// and can load the tailwindcss package (a devDependency). If either is missing,
// CRA silently copies the raw "@tailwind base;" lines into the CSS bundle and
// the UI renders as unstyled Times New Roman text. This check turns that
// silent failure into a loud one.
const fs = require('fs');
const path = require('path');

const cssDir = path.join(__dirname, '..', 'build', 'static', 'css');
const files = fs.existsSync(cssDir)
  ? fs.readdirSync(cssDir).filter((f) => f.endsWith('.css'))
  : [];

const fail = (msg) => {
  console.error(`\n  ERROR: ${msg}`);
  console.error('  Fix: in client/, run "npm install --include=dev" then "npm run build" again.\n');
  process.exit(1);
};

if (files.length === 0) fail('no CSS bundle found in client/build/static/css.');

for (const f of files) {
  const css = fs.readFileSync(path.join(cssDir, f), 'utf8');
  if (/@tailwind\s/.test(css) || !css.includes('--tw-')) {
    fail(`${f} was not processed by Tailwind (raw @tailwind directives in output).`);
  }
}
console.log('  Tailwind CSS check passed.');
