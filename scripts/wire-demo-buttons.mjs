import fs from 'node:fs';
import path from 'node:path';

const root = 'src/pages/demos';
for (const file of fs.readdirSync(root).filter(name => name.endsWith('Demo.tsx'))) {
  const target = path.join(root, file);
  let source = fs.readFileSync(target, 'utf8');
  source = source.replace(/<button\b[\s\S]*?>/g, tag => {
    if (/onClick=|type="submit"/.test(tag)) return tag;
    return tag.replace('<button', '<button onClick={() => window.dispatchEvent(new CustomEvent(\'demo-feedback\'))}');
  });
  fs.writeFileSync(target, source);
}
