const fs = require('node:fs');
const read = file => fs.readFileSync(file, 'utf8');
const folder = 'projects/ather/';
const project = JSON.parse(read(folder + 'project.json'));
const cards = [], texts = {}, media = {};
for (const file of fs.readdirSync(folder).filter(f => /^\d+\.json$/.test(f)).sort()) {
  const {card, media:images} = JSON.parse(read(folder + file));
  cards.push(card);
  Object.assign(media, images);
  const prompt = read('prompts/ather/' + card.file);
  texts[card.file] = prompt;
  media['/media/' + card.file] = 'data:text/plain;base64,' + Buffer.from(prompt).toString('base64');
}
const json = value => JSON.stringify(value).replaceAll('<','\\u003c');
const data = 'projects.ather='+json(project)+';catalog.push(...'+json(cards)+');Object.assign(texts,'+json(texts)+');Object.assign(embedded,'+json(media)+');';
let source = read('index.html');
const changes = [
  [
    "if(!asset.gallery)return \"\";\n const images=asset.gallery.map",
    "if(!asset.gallery)return \"\";\n if(asset.project===\"ather\"){\n const first=asset.gallery[0];\n return '<h3>Storyboard</h3><figure class=\"selected-still\"><img src=\"/media/'+first.file+'\" alt=\"'+esc(first.label)+'\"><figcaption>'+esc(first.label)+'</figcaption></figure><div class=\"still-list\">'+asset.gallery.map((g,i)=>'<button class=\"still-choice\" data-still=\"'+i+'\" aria-pressed=\"'+(i===0)+'\"><img src=\"/media/'+g.file+'\" alt=\"\"><span>'+esc(g.label)+'</span></button>').join(\"\")+'</div><h3>Animation prompt</h3>';\n }\n const images=asset.gallery.map"
  ],
  [
    "+(isPrompt?'<div class=\"snippet",
    "+(a.project==='ather'?'<button class=\"copy\" data-open=\"'+id+'\">Storyboard \u00b7 '+a.gallery.length+' frames</button>':'')+(isPrompt?'<div class=\"snippet"
  ]
];
changes.push([';render();</script>', ';'+data+'render();</script>']);
for (const [before,after] of changes) {
  if (!source.includes(before)) throw Error('Check the Asset Vault template near '+before);
  source = source.replace(before, () => after);
}
fs.mkdirSync('dist',{recursive:true});
for (const dir of ['assets','prompts']) fs.cpSync(dir,'dist/'+dir,{recursive:true});
fs.writeFileSync('dist/index.html',source);
