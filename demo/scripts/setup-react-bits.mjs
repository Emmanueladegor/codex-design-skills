// Fetch the upstream example for local use; component code is not bundled in this repository.
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const base = new URL('../', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('react-bits-source.json',base),'utf8'));
const target = new URL('src/components/SplitText.tsx',base);
const hash = value => createHash('sha256').update(value).digest('hex');
try {
  const existing = await readFile(target,'utf8').catch(error=>{if(error.code==='ENOENT')return null;throw error});
  if (existing !== null) {
    if (hash(existing)!==manifest.sha256) throw new Error('Existing SplitText.tsx differs; preserve your edits before replacing it.');
    console.log('React Bits component already present and checksum verified.');
  } else {
    const response=await fetch(manifest.url,{signal:AbortSignal.timeout(30000)});
    if(!response.ok)throw new Error(`Registry request failed: ${response.status}`);
    const registry=await response.json();
    const component=registry.files?.find(file=>file.path===manifest.file)?.content;
    if(typeof component!=='string'||hash(component)!==manifest.sha256)throw new Error('Upstream component changed. Review it and update react-bits-source.json before retrying.');
    await mkdir(new URL('src/components/',base),{recursive:true});
    await writeFile(target,component,{flag:'wx'});
    console.log('Fetched React Bits SplitText from its official registry; checksum verified.');
  }
  console.log('Usage terms: '+manifest.license);
} catch(error) { console.error(error.message);process.exitCode=1; }
