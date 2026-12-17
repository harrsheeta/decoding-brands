const modeButton=document.querySelector('#mode');
function syncMode(){
 const dark=document.documentElement.dataset.mode==='dark';
 modeButton.setAttribute('aria-pressed',String(dark));
 modeButton.title=dark?'Switch to light mode':'Switch to dark mode';
}
syncMode();
modeButton.onclick=()=>{
 const root=document.documentElement;
 root.dataset.mode=root.dataset.mode==='dark'?'light':'dark';
 try{localStorage.setItem('db-theme',root.dataset.mode)}catch{}
 syncMode();
};
const formatsOf=a=>[...new Set([a.type||categories[a.category],...(a.extraFormats||[])])];
const projectAssets=catalog.filter(a=>a.project==='ather');
for(const a of projectAssets) a.extraFormats=extraTypes[a.file]||[];
const originalRender=render;
let activeFormat='All';
render=function(){
 originalRender();
 if(!location.hash.startsWith('#/projects/ather')){activeFormat='All';return}
 const grid=main.querySelector('.assets');
 if(!grid)return;
 const toolbar=document.createElement('div');
 toolbar.className='filters project-types';
 toolbar.setAttribute('aria-label','Animation categories');
 toolbar.setAttribute('role','group');
 const types=['All',...new Set(projectAssets.flatMap(formatsOf))];
 const matches=(a,t)=>t==='All'||formatsOf(a).includes(t);
 function update(){
  let count=0;
  Array.from(grid.children).forEach((el,i)=>{
   const show=matches(projectAssets[i],activeFormat);
   el.hidden=!show;
   if(show)count++;
  });
  for(const b of toolbar.children){
   const chosen=b.dataset.format===activeFormat;
   b.classList.toggle('on',chosen);
   b.setAttribute('aria-pressed',String(chosen));
  }
  grid.parentElement.querySelector('.section-head .meta').textContent=count+(count===1?' prompt':' prompts');
 }
 for(const t of types){
  const b=document.createElement('button');
  b.dataset.format=t;
  b.innerHTML=esc(t)+'<span>'+projectAssets.filter(a=>matches(a,t)).length+'</span>';
  b.onclick=()=>{activeFormat=t;update()};
  toolbar.append(b);
 }
 grid.before(toolbar);
 update();
};
