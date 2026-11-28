import { rm, mkdir, cp, readdir, writeFile,} from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, basename } from 'node:path';
import { createHash } from 'node:crypto';

await rm('dist', { recursive: true, force: true });
await mkdir('dist/assets', { recursive: true });
await mkdir('dist/audio', { recursive: true });

for (const file of ['index.html', 'style.css', 'script.js']) {
  await cp(file, 'dist/' + file);
}

if (existsSync('assets')) {
  await cp('assets', 'dist/assets', { recursive: true });
}

for (const file of ['studio.jpg', 'precios.pdf']) {
  if (existsSync(file)) {
    await cp(file, 'dist/assets/' + file);
  }
}

const formats = ['.mp3', '.wav', '.ogg', '.m4a', '.aac', '.flac'];
const tracks = [];
const seen = new Set();

for (const folder of ['audio', '.']) {
  if (!existsSync(folder)) continue;

  for (const file of await readdir(folder, { withFileTypes: true })) {
    const name = file.name;
    const extension = extname(name).toLowerCase();

    if (!file.isFile() || !formats.includes(extension) || seen.has(name)) continue;

    seen.add(name);

    const safeName = createHash('sha256')
      .update(name)
      .digest('hex')
      .slice(0, 24) + extension;

    await cp(folder + '/' + name, 'dist/audio/' + safeName);

    tracks.push({
      title: basename(name, extname(name)),
      filename: name,
      src: 'audio/' + safeName
    });
  }
}

await writeFile(
  'dist/tracks.js',
  'window.Y4NDRO_TRACKS = ' + JSON.stringify(tracks) + ';'
);
