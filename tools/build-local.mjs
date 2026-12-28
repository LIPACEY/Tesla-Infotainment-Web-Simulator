/** Build the WebGL data and the two scripts for opening the demo from disk. */
import { packVehicle } from './pack-vehicle.mjs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const root = fileURLToPath(new URL('../', import.meta.url));
const { build } = createRequire(import.meta.url)('esbuild');
const local = resolve(root, 'public/local');
await mkdir(local, { recursive: true });
const worker=await build({
  absWorkingDir:root,entryPoints:['src/map-worker.js'],bundle:true,
  minify:true,format:'iife',target:'es2022',charset:'utf8',write:false,
});
await build({
  absWorkingDir: root,
  define:{__MAP_WORKER_CODE__:JSON.stringify(worker.outputFiles[0].text)},
  entryPoints: ['src/tesla.js'],
  bundle: true, minify: true, format: 'iife', charset: 'utf8',
  target: 'es2022', legalComments:'inline',
  outfile: resolve(local, 'tesla.js'),
  banner: { js: '/* Generated from src/ by tools/build-local.mjs. Three.js is licensed under the MIT License. */' },
  plugins: [{
    name: 'use-project-three',
    setup(build) {
      build.onResolve({ filter: /^three($|\/addons\/)/ }, ({ path }) => ({
        path: resolve(root, 'src/vendor', path === 'three' ? 'three.module.js' : path.slice(6)),
      }));
    },
  }],
});
const model = await readFile(resolve(root, 'public/models/highland/highland.glb'));
const bytes=gzipSync(packVehicle(model),{level:8});
await writeFile(resolve(local,'highland.bin'),bytes);
console.log('实时车模数据 '+(model.length/1048576).toFixed(2)+' → '+(bytes.length/1048576).toFixed(2)+' MiB。');
const compressed=bytes.toString('base64');
await writeFile(resolve(local,'highland.js'),
  '// 2024 Tesla Model 3 — RBLXSupercars, CC BY 4.0. See ../models/highland/CREDITS.md\n' +
  'window.Model3Highland("' + compressed + '");\n');
console.log('已更新本地版。双击 index.html 即可打开。');
