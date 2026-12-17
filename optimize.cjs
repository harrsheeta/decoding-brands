const fs=require('node:fs'), path=require('node:path'),crypto=require('node:crypto');
const read=f=>fs.readFileSync(f,'utf8');
const put=(file,bytes)=>{
 const dest=path.resolve('dist',file.replace(/^\//,''));
 if(!dest.startsWith(path.resolve('dist')+path.sep))throw Error(file);
 fs.mkdirSync(path.dirname(dest),{recursive:true});
 fs.writeFileSync(dest,bytes);
};
const version=(name,raw,ext)=>{
 const url='/vault/'+name+'-'+crypto.createHash('sha256').update(raw).digest('hex').slice(0,14)+'.'+ext;
 put(url,raw);return url;
};
module.exports=function build(source){
 const [top,tail]=source.split('<script>');
 let js=tail.split('</script>')[0];
 const previews=JSON.parse(read('previews.json'));
 function take(start,end,replacement){
  const i=js.indexOf(start),j=js.indexOf(end,i+start.length);
  if(i<0||j<0)throw Error(start);
  const data=js.slice(i+start.length,j);
  js=js.slice(0,i)+replacement+js.slice(j);
  return data;
 }
 const media=JSON.parse(take('const embedded=',';const resolved=', 'const embedded={}'));
 Object.assign(media,JSON.parse(take('Object.assign(embedded,',');render();','void(0')));
 take('const resolved=', 'const categories=', 'function hydrate(){}\n');
 const cat=JSON.parse(take('catalog=[{',';texts=', '/*CATALOG*/').replace(/^/,'[{'));
 const cards=JSON.parse(take('catalog.push(...',');Object.assign(texts,','catalog.push(.../*ATHER*/'));
 const extraTypes={};
 const omit=new Set();
 const removed=cards.find(a=>a.file==='ather-5-experimental.txt');
 if(removed){
  for(const g of removed.gallery)omit.add('/media/'+g.file);
  omit.add(removed.hover);omit.add('/media/'+removed.file);
  fs.rmSync('dist/prompts/ather/'+removed.file,{force:true});
 }
 const extras={
  'B-Roll & Transition':[0,3,4,11,12,13,16],
  'B-Roll Ideas':[0,3,4,11,12,13,16],
  'Article Animation':[0],
  'Graph Animation':[9,10,11,12,13,15,16,17,18,19,20],
  'Motion Graphics':[0,13,15,16,17,18,19,20,21],
  'Timeline Animation':[16,19,20],
  '1/2/3 Cards':[9,10,11,12,15,19,20],
  'Text Animation':[3,7,8,13,14,22,23,24]
 };
 for(const [format,list] of Object.entries(extras))for(const i of list){
  (extraTypes[cards[i].file]??=[]).push(format);
 }
 for(const a of cat.filter(a=>a.track)){
  if(a.clip&&!previews[a.file])a.note="No verified preview for this version. "+(a.note||"");
  if(a.clip){omit.add('/media/'+a.clip);delete a.clip;delete a.pk;}
  if(previews[a.file])Object.assign(a,previews[a.file]);
 }
 const local={};
 for(const [key,data] of Object.entries(media)){
  if(omit.has(key))continue;
  const bytes=Buffer.from(data.slice(data.indexOf(',')+1),'base64');
  put(key,bytes);
  if(/\.(wav|mp3)$/i.test(key))local[key]=true;
 }
 const usable=cards.filter(a=>a!==removed);
 js=js.replace('/*CATALOG*/',()=> 'catalog='+JSON.stringify(cat))
   .replace('/*ATHER*/',()=>JSON.stringify(usable))
   .replace('const embedded={}',()=> 'const embedded='+JSON.stringify(local))
   .replace('void(0);render();','');
 if(removed)js=js.replace(/Object.assign\(texts,(\{[^\n]+?\})\);(?=\s*$)/,(_,v)=>{
  const prompts=JSON.parse(v);delete prompts[removed.file];return 'Object.assign(texts,'+JSON.stringify(prompts)+');';
 });
 take('function mediaBytes(', 'function fakePeaks(', 'function mediaUrl(key){return key}\n');
 js=js.replace('mediaBytes(key).buffer','await (await fetch(key)).arrayBuffer()')
  .replace('a.track&&a.clip','a.track&&a.remote').replace('"music clips"','"track previews"')
  .replaceAll('"Store preview · streamed from "+a.store','"Track preview · "+(a.provider||a.store)')
  .replaceAll('Evidence clips are narration-reduced samples from the matched timestamps.','Play a catalog preview to hear the track. Timestamps open the source video.')
  .replaceAll('extLink(a.url,', 'previewCredit(a)+extLink(a.url,')
  .replace("+'</p><div class=\"mt-actions\">'+previewCredit(a)", "+'</p>'+(a.remote?wavePlayer(id,a.remote,'Track preview · '+a.provider):'')+'<div class=\"mt-actions\">'+previewCredit(a)")
  .replace('items.map(a=>a.type||categories[a.category])','items.flatMap(formatsOf)')
  .replace('items.filter(a=>(a.type||categories[a.category])===type)','items.filter(a=>formatsOf(a).includes(type))')
  .replace('[a.title,a.description,a.type,categories[a.category]', '[a.title,a.description,a.project,...formatsOf(a),categories[a.category]')
  .replace('new Set(items.map(a=>a.type))','new Set(items.flatMap(formatsOf))')
  .replace('video loop muted playsinline preload="metadata"', 'video loop muted playsinline preload="none"')
  .replace('const sync=()=>{if(Number.isFinite(video.duration))',`const warm=()=>{if(video.preload==='none'){video.preload='auto';if(video.readyState===0)video.load()}};
  panel.addEventListener('pointerenter',warm,{once:true});panel.addEventListener('focusin',warm,{once:true});
  const sync=()=>{if(Number.isFinite(video.duration))`)
  .replace('video.pause();status.textContent="";','video.pause();warm();status.textContent="";')
  .replaceAll('<img src="\'+p.thumb+\'" alt="">','<img loading="lazy" decoding="async" src="\'+p.thumb+\'" alt="">')
  .replaceAll('<img src="/art/\'+k+', '<img loading="lazy" src="/art/\'+k+')
  .replace('let home=!page;', 'if(page==="sound"||page.startsWith("projects"))return;let home=!page;');
 const mascot=JSON.parse(js.match(/const PEAK_ASCII=("[^\n]+?");/)[1]);
 js+='\nconst extraTypes='+JSON.stringify(extraTypes)+';\n'+read('ui.js')+`
 function previewCredit(a){return a.previewPage?extLink(a.previewPage,'Listen on Apple Music ↗','preview-credit'):''}
 P.audio.addEventListener('error',()=>{
  if(P.cur<0)return;
  P.bar.querySelector('.np-title').textContent='Preview unavailable';
  P.bar.querySelector('.np-sub').textContent='Open the track on '+(catalog[P.cur].store||'the source site');
 });
 render();
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  const boot=document.getElementById('boot');
  boot.classList.add('ready');
  setTimeout(()=>boot.remove(),220);
 }));
 `;
 const script=version('app',js,'js');
 const style=top.split('<style>')[1].split('</style>')[0].replace(/data:font\/(otf|ttf);base64,([\w+/=]+)/g,(_,ext,base)=>version('font',Buffer.from(base,'base64'),ext)).replaceAll('@font-face{','@font-face{font-display:swap;')+'\n'+read('vault.css');
 const css=version('style',style,'css');
 const toggle='<button id="mode" type="button" aria-label="Dark mode" aria-pressed="false"><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M21 14a9 9 0 0 1-11-11A9.1 9.1 0 1 0 21 14Z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg></button>';
 const html=top.split('<style>')[0]+'<link rel="preload" as="script" href="'+script+'"><link rel="preload" as="style" href="'+css+'">'+read('loader.html').replace('MARK',mascot)+'<link rel="stylesheet" href="'+css+'">'+top.split('<body>')[1].replace('</header>',toggle+'</header>')+'<script defer src="'+script+'" onerror="document.querySelector(\'#boot span\').textContent=\'Refresh to retry\'"></script></body></html>';
 put('index.html',html);
};
