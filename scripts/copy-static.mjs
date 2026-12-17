import { cp, copyFile, readFile, writeFile } from 'node:fs/promises';
import { basename, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const drafts = new Set(['_template', 'event-management-platform']);
for (const name of ['assets', 'experience', 'security', 'skills', 'work', 'writing']) {
  await cp(resolve(root, name), resolve(dist, name), {
    recursive: true,
    filter: path => !drafts.has(basename(path)) && !/\.blend\d*$|(?:isometric-developer-room|realistic-developer-room|realistic-room-preview|hoodie-developer)\.(?:glb|png)$/i.test(path)
  });
}
for (const name of ['robots.txt', 'sitemap.xml', '404.html']) {
  await copyFile(resolve(root, name), resolve(dist, name));
}
await copyFile(resolve(root, 'src/react-bits/LICENSE.md'), resolve(dist, 'assets/react-bits-license.md'));

const theme = resolve(dist, 'assets/theme.js');
await writeFile(theme, (await readFile(theme, 'utf8')).replace('/src/theme.tsx', '/assets/theme-control.js'));
