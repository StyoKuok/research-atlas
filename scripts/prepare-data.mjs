import {mkdir,copyFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
await mkdir(path.join(root,'public','data'),{recursive:true});
await mkdir(path.join(root,'public','assets'),{recursive:true});
for(const name of ['atlas.json','journeys.json','references.bib'])await copyFile(path.join(root,'data',name),path.join(root,'public','data',name));
for(const name of ['research-proposal.pdf','favicon.svg'])await copyFile(path.join(root,'assets',name),path.join(root,'public','assets',name));
console.log('Prepared public research data and proposal from canonical sources.');
