/** Prepare a portable static copy at dist/ for hosting under any prefix.
 * This script has no network, Git, credential, or deployment steps.
 */
import {fileURLToPath} from 'node:url';
import {resolve,dirname,relative,sep} from 'node:path';
import {mkdir,readdir,readFile,writeFile,lstat,stat} from 'node:fs/promises';

const root=fileURLToPath(new URL('../',import.meta.url));
const out=resolve(root,'dist');
const pathInRoot=p=>resolve(root,p);
const slash=p=>p.split(sep).join('/');
const wanted=new Set([
  '.nojekyll','index.html','NOTICE.md','tools/prepare-map.py',
  'public/assets/avatars/SOURCES.md',
  'public/assets/cabin.svg','public/assets/rear-cabin.svg','public/assets/favicon.svg',
  'public/assets/map/hf.js','public/assets/map/sh.js','public/assets/map/SOURCES.md',
  'public/models/highland/CREDITS.md','public/models/highland/LICENSE-CC-BY-4.0.txt',
  'public/models/highland/highland.glb','public/models/highland/UPSTREAM.md',
  'public/local/highland.bin','public/local/highland.js','public/local/tesla.js',
  'src/vendor/LICENSE','src/vendor/tiles/LICENSES.txt',
]);
const include=[
  ['src',/\.(?:css|js)$/],
  ['public/assets/avatars',/\/(?:dusk|alley|salt|sunrise|cat|stars|forest|tide|rain|snow)\.webp$/],
  ['public/assets/cameras',/\/(?:front|rear|left|right)\.webp$/],
  ['public/assets/covers',/\/(?:mix-\d\.webp|cover-[a-z-]+\.svg)$/],
  ['public/models/highland',/\.webp$/],
];
async function walk(base,action){
  for(const d of await readdir(base,{withFileTypes:true})){
    const path=resolve(base,d.name);
    if(d.isSymbolicLink())throw Error('Cannot package a symlink: '+path);
    if(d.isDirectory())await walk(path,action);
    else if(d.isFile())action(path);
  }
}
for(const [folder,pattern] of include)await walk(pathInRoot(folder),path=>{
  const name=slash(relative(root,path));
  if(pattern.test(name))wanted.add(name);
});
await mkdir(out,{recursive:true});
if((await lstat(out)).isSymbolicLink())throw Error('dist/ must be a plain folder.');
// Never delete unknown files or accidentally include them in a release.
await walk(out,path=>{
  if(!wanted.has(slash(relative(out,path))))throw Error('Unexpected file in dist/: '+path);
});
let bytes=0;
for(const name of [...wanted].sort()){
  const dest=resolve(out,name);
  if(!dest.startsWith(out+sep))throw Error('Invalid output path');
  await mkdir(dirname(dest),{recursive:true});
  const content=await readFile(pathInRoot(name));
  if(name==='index.html' && content.includes('public/assets/fonts/')){
    throw Error('Research fonts must not be shipped');
  }
  await writeFile(dest,content);
  bytes+=(await stat(dest)).size;
}
// Check paths against the exact, case-sensitive upload list. A local Windows
// preview can otherwise hide a missing or mis-capitalized file on a Linux host.
const entry=await readFile(resolve(out,'index.html'),'utf8');
for(const [,target] of entry.matchAll(/(?:href|src)\s*=\s*["']\.\/([^"'?#]+)(?:[?#][^"']*)?["']/g)){
  if(!wanted.has(target))throw Error('Missing entry asset in dist/: '+target);
}
const outputFiles=[...wanted];
if(outputFiles.filter(p=>p.includes('/avatars/')&&p.endsWith('.webp')).length!==10)throw Error('Missing driver portraits');
for(const n of ['motion','variants']){
  const count=outputFiles.filter(f=>f.includes('/'+n+'/')&&f.endsWith('.webp')).length;
  if(count<(n==='motion'?33:80))throw Error('Missing '+n+' frames');
}
for(const name of outputFiles.filter(n=>n.endsWith('.md'))){
  const doc=await readFile(resolve(out,name),'utf8');
  for(const [,target] of doc.matchAll(/\]\((?!https?:|#)([^)]+)\)/g)){
    const file=slash(relative(out,resolve(dirname(resolve(out,name)),target.split('#')[0])));
    if(!wanted.has(file))throw Error('Missing attribution link: '+file);
  }
}
console.log('静态预览已生成，共 '+wanted.size+' 个文件，'+(bytes/1048576).toFixed(1)+' MiB。');
console.log('直接上传整个 dist 文件夹，入口为 dist/index.html。');
console.log('仅预览部署目录可运行 npm run preview，默认地址 http://127.0.0.1:4174/');
