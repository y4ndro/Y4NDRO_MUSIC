import {rm,mkdir,cp,readdir,writeFile} from 'node:fs/promises';
import {extname,basename} from 'node:path';
const output='dist';
await rm(output,{recursive:true,force:true});
await mkdir(output);
for(const file of ['index.html','style.css','script.js','assets','audio']){
 await cp(file,output+'/'+file,{recursive:true});
}
const supported=new Set(['.mp3','.wav','.ogg','.m4a','.aac','.flac']);
const files=(await readdir('audio',{withFileTypes:true})).filter(f=>f.isFile()&&supported.has(extname(f.name).toLowerCase())).sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));
const tracks=files.map(({name})=>({title:basename(name,extname(name)).replace(/^\d+[._ -]+/,'').replace(/[_-]+/g,' '),src:'audio/'+encodeURIComponent(name)}));
await writeFile(output+'/tracks.js','window.Y4NDRO_TRACKS = '+JSON.stringify(tracks)+';\n');
console.log('Sitio listo. Audios: '+tracks.length);
