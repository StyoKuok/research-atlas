import atlas from '../data/atlas.json';
export const data=atlas;
export const rootId='question';
export const records=new Map(data.nodes.map(n=>[n.id,{...n}]));
export const papers=new Map(data.papers.map(p=>[p.id,p]));
export const tree=new Map(),parents=new Map();
export const branchColors={field:'#5c7ad9',lab:'#be8e48',personal:'#209f92',agenda:'#9270ce'};
function virtual(id,title,summary,branch){records.set(id,{id,title,summary,detail:summary,group:'category',objectType:'Research branch',status:'Research synthesis',refs:[],tools:[],branch});}
function connect(parent,ids){tree.set(parent,ids.filter(id=>records.has(id)));for(const id of tree.get(parent))parents.set(id,parent);}
virtual('branch-field','Research landscape','Research paradigms → technical routes → representative papers and their boundaries.','field');
virtual('branch-lab','AutoMan × Synergy','Established research, current directions and the collaborators advancing them.','lab');
virtual('branch-personal','My research trajectory','Questions, methods, experiments and findings inside my investigations.','personal');
virtual('branch-agenda','Doctoral research agenda','Three testable aims connecting existing evidence to future robot interaction.','agenda');
virtual('field-models','World models & representations','What information must a predictive representation preserve for a useful action?','field');
virtual('field-interaction','Physical interaction & sensing','Contact dynamics, tactile observations and structured physical inference.','field');
virtual('field-learning','Planning, evidence & adaptation','Evidence acquisition, transferable skills and knowledge that survives change.','field');
virtual('lab-directions','Collaborators → future directions','Six directional analyses: established mechanisms, technical tensions and proposed experiments.','lab');
virtual('personal-information','Information that reaches the policy','World-model navigation and controlled tests of history/context use.','personal');
virtual('personal-decisions','Evidence for a new action','Visual physical prediction, geometric evidence and sparse field reconstruction.','personal');
virtual('personal-execution','Knowledge that survives execution','Whole-body planning, real-robot integration and controlled dynamics correction.','personal');
connect(rootId,['branch-field','branch-lab','branch-personal','branch-agenda']);
connect('branch-field',['field-models','field-interaction','field-learning']);
connect('field-models',['cluster-world','cluster-value','cluster-belief']);
connect('field-interaction',['cluster-physics','cluster-touch','cluster-haptic']);
connect('field-learning',['cluster-planning','cluster-evidence','cluster-context','cluster-memory','cluster-skills']);
connect('branch-lab',['automan','synergy','lab-directions']);
connect('lab-directions',data.directions.map(d=>d.id));
connect('automan',['hybrid','ua','dipp','dyna','futurelab']);
connect('synergy',['box','potential','metric','haptic','joint']);
connect('branch-personal',['personal-information','personal-decisions','personal-execution']);
connect('personal-information',['magnetic','meta']);
connect('personal-decisions',['vis','object','pdl']);
connect('personal-execution',['dynamo','handover','residual','robotics']);
connect('branch-agenda',['assess','probe','revise','test','training']);
for(const c of data.clusters)connect(c.id,data.papers.filter(p=>p.cluster===c.key).sort((a,b)=>Number(a.year)-Number(b.year)).map(p=>p.id));
for(const n of data.nodes.filter(n=>n.group==='project'))connect(n.id,data.nodes.filter(x=>x.parent===n.id).sort((a,b)=>(a.rank||0)-(b.rank||0)).map(x=>x.id));
for(const d of data.directions)connect(d.id,data.nodes.filter(n=>n.parent===d.id&&n.group==='author').map(n=>n.id));
// Every research object keeps one canonical identity. Cross-links provide other memberships.
for(const id of records.keys())if(id!==rootId&&!parents.has(id)&&!id.startsWith('branch-')){
 const n=records.get(id);const parent=['decision','belief','retain','contact','acquire'].includes(id)?'field-models':n.group==='author'?'lab-directions':'branch-agenda';
 tree.set(parent,[...(tree.get(parent)||[]),id]);parents.set(id,parent);
}
// One graph identity per research object. Expansion exposes semantic neighborhoods,
// not a unique-parent tree. The hierarchy above serves catalog lookup only.
export const seedIds=['question','decision','belief','contact','acquire','retain','automan','synergy','joint','magnetic','meta','vis','object','pdl','residual','dynamo','assess','probe','revise','test'];
export const defaults=new Set();
export function ancestorIds(id){return [];}
export function descendants(id){return tree.get(id)||[];}
export function branchOf(id){const n=records.get(id);if(id===rootId)return 'root';if(!n)return 'field';if(n.group==='category')return n.branch||'field';if(['project','stage','method'].includes(n.group))return 'personal';if(['lab','joint','direction','author'].includes(n.group))return 'lab';if(n.group==='agenda')return 'agenda';return 'field';}
export function relatedIds(id){const n=records.get(id),out=new Set();for(const c of tree.get(id)||[])out.add(c);for(const e of data.edges)if(e.source===id||e.target===id)out.add(e.source===id?e.target:e.source);const dir=data.directions.find(d=>d.id===id);if(dir){dir.papers.forEach(x=>out.add(x));dir.targets.forEach(x=>out.add(x));}if(n?.group==='project')data.nodes.filter(x=>x.parent===id).forEach(x=>out.add(x.id));return [...out].filter(x=>records.has(x)&&!x.startsWith('branch-')&&records.get(x).group!=='category');}
export function visibleIds(expanded){const out=new Set(seedIds);for(const id of expanded){out.add(id);relatedIds(id).forEach(x=>out.add(x));}return [...out].filter(x=>records.has(x));}
const anchors={
 question:[0,0],decision:[-900,-330],belief:[-1060,160],contact:[-300,650],acquire:[450,650],retain:[1320,300],automan:[-100,-690],synergy:[800,-530],joint:[450,-300],magnetic:[-1230,-550],meta:[-1420,-100],vis:[-730,-20],object:[-650,300],pdl:[-780,650],residual:[990,700],dynamo:[150,940],assess:[550,100],probe:[700,420],revise:[1360,-20],test:[1520,700],handover:[-300,1030],robotics:[-750,1050],training:[600,-850]
};
export function computeLayout(expanded,manual={},explicitIds=null){
 const ids=explicitIds||visibleIds(expanded),positions=new Map(),sideMap=new Map(),home=new Map();
 const hash=id=>[...id].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
 for(const id of ids){if(anchors[id]){const [x,y]=anchors[id];positions.set(id,{x,y});home.set(id,{x,y});continue;}const n=records.get(id);let around=n.parent&&anchors[n.parent]?n.parent:null;if(!around){const adjacent=data.edges.filter(e=>e.source===id||e.target===id).map(e=>e.source===id?e.target:e.source).filter(x=>anchors[x]);around=adjacent[0]||({field:'decision',lab:'automan',personal:'vis',agenda:'revise'}[branchOf(id)]);}
 const a=anchors[around]||[0,0],h=hash(id),angle=(h%360)*Math.PI/180,r=370+(Math.floor(h/360)%4)*90;const pt={x:a[0]+Math.cos(angle)*r,y:a[1]+Math.sin(angle)*r};positions.set(id,pt);home.set(id,{...pt});}
 // Deterministic spring relaxation permits overlapping conceptual neighborhoods,
 // while soft anchors keep the argument recognizable. Dragged positions are pinned.
 const edges=data.edges.filter(e=>positions.has(e.source)&&positions.has(e.target)&&e.kind!=='coauthor');
 for(let k=0;k<130;k++){
  const force=new Map(ids.map(id=>[id,{x:0,y:0}]));
  for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){const a=positions.get(ids[i]),b=positions.get(ids[j]);let dx=b.x-a.x,dy=b.y-a.y;if(Math.abs(dx)+Math.abs(dy)<.1){dx=.1;dy=.2;}const nx=Math.abs(dx)/330,ny=Math.abs(dy)/150;if(nx<1&&ny<1){const pushX=(330-Math.abs(dx))*.22,pushY=(150-Math.abs(dy))*.2;if(nx>ny){force.get(ids[i]).x-=Math.sign(dx)*pushX;force.get(ids[j]).x+=Math.sign(dx)*pushX;}else{force.get(ids[i]).y-=Math.sign(dy)*pushY;force.get(ids[j]).y+=Math.sign(dy)*pushY;}}else{const d2=dx*dx+dy*dy;if(d2<1e6){const repel=3500/Math.max(d2,10000);force.get(ids[i]).x-=dx*repel*.008;force.get(ids[j]).x+=dx*repel*.008;force.get(ids[i]).y-=dy*repel*.008;force.get(ids[j]).y+=dy*repel*.008;}}}
  for(const e of edges){const a=positions.get(e.source),b=positions.get(e.target),dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy)||1,desired=e.kind==='contains'?320:570,pull=(dist-desired)*.002;force.get(e.source).x+=dx/dist*pull;force.get(e.source).y+=dy/dist*pull;force.get(e.target).x-=dx/dist*pull;force.get(e.target).y-=dy/dist*pull;}
  for(const id of ids){const p=positions.get(id),h=home.get(id),f=force.get(id),strength=anchors[id]?.12:.018;if(manual[id]){Object.assign(p,manual[id]);continue;}p.x+=Math.max(-18,Math.min(18,f.x+(h.x-p.x)*strength));p.y+=Math.max(-18,Math.min(18,f.y+(h.y-p.y)*strength));}
 }
 for(const id of ids)sideMap.set(id,positions.get(id).x<0?'left':'right');return {positions,sideMap};
}
export const shortTitles={'question':'Revisable physical world models','assess':'01 · What must be represented?','probe':'02 · What evidence is worth acquiring?','revise':'03 · When can knowledge be reused?','test':'Experiments & four-year roadmap','training':'Why joint training?','magnetic':'Magnetic world-model navigation','meta':'STTRL-DVO · magnetic Meta-RL','vis':'Predicting Physics, Choosing Actions','object':'ObjectTwin','pdl':'Sparse physical stress reconstruction','residual':'Residual dynamics','dynamo':'DynaMo · from plan to execution','handover':'Real-robot handover','cluster-world':'World models & imagination','cluster-context':'History & embodiment','cluster-value':'Decision-aware representations','cluster-planning':'Prediction, geometry & planning','cluster-touch':'Tactile evidence & feedback','cluster-physics':'Contact & structured dynamics','cluster-evidence':'Active evidence & dual control','cluster-skills':'Skills & composition','cluster-memory':'Continual learning & revision','cluster-belief':'Predictive states & uncertainty','cluster-haptic':'Joint haptic manipulation line'};
export function label(id){return shortTitles[id]||records.get(id)?.title||id;}
export function statusLabel(n){if(n.group==='paper'){const p=papers.get(n.id);return [p?.year,p?.sourceType||'Primary record'].filter(Boolean).join(' · ');}if(n.group==='agenda')return 'Proposed';if(n.group==='project')return n.id==='meta'?'Co-first · under review':n.id==='object'?'First author · under review':'Research project';return n.objectType||n.group;}
export const relationLabels={foundation:'Develops from',lineage:'Related research',contains:'Includes',collaboration:'Directional contributor',coauthor:'Coauthored',pivot:'Reveals / advances',bridge:'Motivates',proposal:'Proposed extension',trace:'Question evolves',uses:'Uses'};

export const entryTopics=[
 {id:'entry-support',title:'Prediction → usable knowledge',summary:'What makes a prediction useful for action?',group:'entry',journey:'support',status:'Scientific question',refs:[],tools:[]},
 {id:'entry-evidence',title:'Contact → worthwhile evidence',summary:'When is another interaction worth its cost?',group:'entry',journey:'evidence',status:'Scientific question',refs:[],tools:[]},
 {id:'entry-reuse',title:'Adaptation → validated reuse',summary:'What should a robot retain after adapting?',group:'entry',journey:'reuse',status:'Scientific question',refs:[],tools:[]}
];entryTopics.forEach(n=>records.set(n.id,n));
