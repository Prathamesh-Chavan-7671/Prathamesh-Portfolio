import { cp, copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
for (const name of ['assets', 'experience', 'security', 'skills', 'work', 'writing']) {
  await cp(resolve(root, name), resolve(dist, name), {
    recursive: true,
    filter: path => !/\.blend\d*$|(?:realistic-developer-room|realistic-room-preview|hoodie-developer)\.(?:glb|png)$/i.test(path)
  });
}
for (const name of ['robots.txt', 'sitemap.xml']) {
  await copyFile(resolve(root, name), resolve(dist, name));
}
await copyFile(resolve(root, 'src/react-bits/LICENSE.md'), resolve(dist, 'assets/react-bits-license.md'));
