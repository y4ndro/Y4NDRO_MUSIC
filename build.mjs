import { rm, mkdir, cp, readdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, basename } from 'node:path';

await rm('dist', { recursive: true, force: true });
await mkdir('dist/assets', { recursive: true });
await mkdir('dist/audio', { recursive: true });

for (const file of ['index.html', 'style.css', 'script.js']) {
  await cp(file, 'dist/' + file);
}

for (const folder of ['assets', 'audio']) {
  if (existsSync(folder)) {
    await cp(folder, 'dist/' + folder, { recursive: true });
  }
}

for (const file of ['studio.jpg', 'precios.pdf']) {
  if (existsSync(file)) {
    await cp(file, 'dist/assets/' + file);
  }
}

const formats = ['.mp3', '.wav', '.ogg', '.m4a'];

const tracks = (await readdir('dist/audio'))
  .filter(file => formats.includes(extname(file).toLowerCase()))
  .map(file => ({
    title: basename(file, extname(file)),
    src: 'audio/' + encodeURIComponent(file)
  }));

await writeFile(
  'dist/tracks.js',
  'window.Y4NDRO_TRACKS = ' + JSON.stringify(tracks) + ';'
);
