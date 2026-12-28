import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const release = process.argv.includes('--release');

const banned = ['RAW camera', 'iPhone 4', 'Thermal camera', 'lorem ipsum', 'John Doe', 'example.com'];

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const problems = [];
for (const file of walk('src')) {
  const text = readFileSync(file, 'utf8');
  for (const word of banned) {
    if (text.toLowerCase().includes(word.toLowerCase())) problems.push(`${file}: contains "${word}"`);
  }
}
if (release) {
  readFileSync('src/data/site.ts', 'utf8')
    .split('\n')
    .forEach((line, i) => {
      if (!line.trim().startsWith('//') && /['"`]TODO/.test(line)) problems.push(`src/data/site.ts:${i + 1} is still TODO`);
    });
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('facts: ok');
