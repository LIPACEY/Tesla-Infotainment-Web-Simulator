// Regenerate the offline vector tile decoder and its copyright notices.
import {createRequire} from 'node:module';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {dirname,join,delimiter} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url)),require=createRequire(import.meta.url);
const {build}=require('esbuild');
const target=join(root,'src/vendor/tiles');
await mkdir(target,{recursive:true});
const names=['@mapbox/vector-tile','@mapbox/point-geometry','pbf'];
const licenses=[];
for(const n of names){
  const dir=dirname(require.resolve(n));
  const file=n===names[0]?'LICENSE.txt':'LICENSE';
  const {version}=JSON.parse(await readFile(join(dir,'package.json'),'utf8'));
  licenses.push(n+' '+version+'\n\n'+await readFile(join(dir,file),'utf8'));
}
await writeFile(join(target,'LICENSES.txt'),licenses.join('\n\n'));
await build({
  stdin:{contents:"export {VectorTile} from '@mapbox/vector-tile'; export {default as Pbf} from 'pbf';",resolveDir:root},
  nodePaths:process.env.NODE_PATH?.split(delimiter),
  bundle:true,format:'esm',target:'es2022',minify:true,legalComments:'inline',
  banner:{js:'// @mapbox/vector-tile, @mapbox/point-geometry and pbf — see LICENSES.txt'},
  outfile:join(target,'decoder.js')
});
