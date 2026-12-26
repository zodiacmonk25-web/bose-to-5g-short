import {spawnSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
const cuts=[0,600,1320,2040,2880,3720,4620,5400];mkdirSync('out/scenes',{recursive:true});
for(let i=0;i<7;i++){const args=['remotion','render','src/index.ts','InvisibleWaves','out/scenes/scene-'+(i+1)+'.mp4','--codec=h264','--crf=18','--frames='+cuts[i]+'-'+(cuts[i+1]-1),'--log=error'];const r=spawnSync('npx',args,{stdio:'inherit',shell:process.platform==='win32'});if(r.status!==0)process.exit(r.status??1);}