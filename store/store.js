'use strict';
const $ = id => document.getElementById(id);
let noteAction=false;
function say(message) {
  $('status').textContent=message;
  $('noteStatus').textContent=noteAction?message:'';
}
const palette = {paper:['#f6ebd6','#231f1b'],dark:['#1c2333','#ffedc9'],peach:['#ffc5a0','#37251e'],mint:['#b9e0d5','#153637']};
let items = [], demo = true, art = null;
const dimensions = () => $('size').value === 'ios' ? [1320,2868] : [1080,1920];
const nn = n => String(n).padStart(2,'0');

const counted = new Set();
function count(app, ev='start') {
  if (location.hostname !== 'trungledang.github.io' || navigator.doNotTrack==='1' || navigator.globalPrivacyControl || counted.has(app)) return;
  counted.add(app);
  const source=new URLSearchParams(location.search).get('from');
  const ref=['bluesky','hub','github','editor'].includes(source)?'shot-'+source:'direct';
  fetch('https://indie-craft-studio-api.cf-studio-api.workers.dev/e', {
    method:'POST', credentials:'omit', referrerPolicy:'no-referrer', keepalive:true,
    headers:{'Content-Type':'application/json'}, body:JSON.stringify({app,ev,ref})
  }).catch(()=>{});
}
count('shotcraft-store','view');
$('inquiry').onclick = () => count('shotcraft-contact');
$('kit').onclick = () => count('shotcraft-kit');

// A fictional audio player, drawn locally so the demo needs no customer files.
function example(n) {
  const c=document.createElement('canvas'); c.width=1000; c.height=2090;
  const g=c.getContext('2d');
  const colors=[['#ef865a','#ffdc90','#9d3525'],['#4b9d96','#b7e2b2','#134e4a'],['#59588f','#ffb89a','#262449']][n];
  const word=(s,x,y,size,font='Be',color='#fff5d9')=>{
    g.font='500 '+size+'px '+font; g.textAlign='center'; g.fillStyle=color; g.fillText(s,x,y);
  };
  function disk(x,y,r,color) {g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
  g.fillStyle='#15181b';g.fillRect(0,0,1000,2090);
  const sky=g.createLinearGradient(0,0,0,1040);
  sky.addColorStop(0,colors[0]);sky.addColorStop(1,colors[1]);
  g.fillStyle=sky;g.fillRect(0,0,1000,1140);g.save();g.beginPath();g.rect(0,0,1000,1140);g.clip();
  disk([675,370,590][n],500,182,'#fff0c5');
  for(let j=0;j<10;j++){
    g.fillStyle=colors[2];g.globalAlpha=.32+.073*j;
    g.beginPath();g.moveTo(0,1140);
    for(let x=0;x<=1000;x+=2) {
      const t=x/155+j*1.8+n;
      g.lineTo(x,590+j*57+Math.sin(t)*70+Math.sin(t*2.25)*22+Math.sin(x*.13)*2+Math.cos(x*.46)*2);
    }
    g.lineTo(1000,1140);g.fill();
  }
  g.restore();
  word('9:41',105,73,34);word('•••  ▰',894,73,32);
  word('S O U N D S C A P E S',500,199,36);
  word('‹',76,204,72);word('♡',920,206,66);
  word(['First light','Rain garden','After hours'][n],500,1320,110,'Lora');
  word(['Field recordings   /   Vol. 1','Soft piano   /   Vol. 2','Night walks   /   Vol. 3'][n],500,1410,39);
  for(let j=0;j<84;j++){
    const h=20+74*Math.abs(Math.cos(n+j*.35)*Math.sin(j*7));
    g.fillStyle=j<25+12*n?colors[1]:'#555558';g.fillRect(86+10*j,1570-h/2,6,h);
  }
  word('0'+(n+1)+':20',124,1694,36);word('05:00',875,1694,36);
  disk(500,1840,101,colors[1]);word('Ⅱ',500,1869,80,'Be','#15181b');
  word('◀',210,1862,60);word('▶',790,1862,60);
  g.fillStyle='white';g.fillRect(345,2033,310,10);
  return c;
}

function caption(g,str,w,h) {
  if(!str.trim()) return true;
  const text=str.trim().normalize('NFC');
  let best, lineHeight;
  // Split between words, or grapheme clusters for scripts without spaces.
  const spaces=/\s/u.test(text);
  const parts=spaces?text.split(/\s+/u):typeof Intl.Segmenter==='function'?
    Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(text),s=>s.segment):Array.from(text);
  for(let size=Math.floor(w*.09);size>=w*.044;size-=2) {
    g.font='600 '+size+'px Be, sans-serif';lineHeight=size*1.24;
    const width=s=>g.measureText(s).width;
    if(width(text)<=w*.89) {best=[text];break}
    if(size*2.55>h*.155)continue;
    let diff=Infinity;
    for(let i=1;i<parts.length;i++){
      const a=parts.slice(0,i).join(spaces?' ':''),b=parts.slice(i).join(spaces?' ':'');
      const wa=width(a),wb=width(b);
      if(Math.max(wa,wb)<=w*.89 && Math.abs(wa-wb)<diff){best=[a,b];diff=Math.abs(wa-wb)}
    }
    if(best)break;
  }
  if(!best)return false;
  g.textAlign='center';g.textBaseline='middle';g.direction=/^[\u0590-\u08ff]/u.test(text)?'rtl':'ltr';
  const dy=lineHeight;
  best.forEach((line,i)=>g.fillText(line,w/2,h*.105+(i-(best.length-1)/2)*dy));
  return true;
}
function paint(c,it,preview=false) {
  const [w,h]=dimensions(),r=preview ? .36 : 1;
  c.width=Math.round(w*r); c.height=Math.round(h*r);
  const g=c.getContext('2d',{alpha:false});g.scale(c.width/w,c.height/h);
  g.imageSmoothingQuality='high';
  const [bg,ink]=palette[$('theme').value];
  g.fillStyle=bg;g.fillRect(0,0,w,h);
  if(art) {
    const s=Math.max(w/art.width,h/art.height);
    g.drawImage(art,(w-art.width*s)/2,(h-art.height*s)/2,art.width*s,art.height*s);
    const shade=g.createLinearGradient(0,0,0,h*.52);
    shade.addColorStop(0,'#10111adc');shade.addColorStop(1,'#10111a22');g.fillStyle=shade;g.fillRect(0,0,w,h);
  }
  g.fillStyle=art?'white':ink;
  const ok=caption(g,it.title,w,h);
  const top=it.title.trim()?h*.21:h*.046,bottom=h*.046;
  const scale=Math.min(w*.90/it.pic.width,(h-top-bottom)/it.pic.height);
  const dw=it.pic.width*scale,dh=it.pic.height*scale,x=(w-dw)/2,y=top+(h-top-bottom-dh)/2;
  g.fillStyle='#161719';g.shadowColor='#08080a44';g.shadowBlur=42*r;g.shadowOffsetY=16*r;
  g.beginPath();g.roundRect(x-11,y-11,dw+22,dh+22,12);g.fill();g.shadowColor='transparent';
  g.drawImage(it.pic,x,y,dw,dh);
  return ok;
}
function refresh(){
  const invalid=items.findIndex(i=>!i.valid);
  $('zip').disabled=invalid>=0 || !items.length;
  say(invalid>=0?'Shorten caption '+(invalid+1)+' to fit two lines.':demo?'Fictional audio app · Add your own images to replace all three examples.':
    items.length+' of 8 screens · Review the order and each caption before export.');
}
function render(){
  $('replace').hidden=demo;
  $('reuse').hidden=demo;
  $('sheets').replaceChildren();
  items.forEach((it,i)=>{
    const el=document.createElement('article');
    el.innerHTML='<canvas></canvas><label>Caption '+nn(i+1)+'<input maxlength="96" dir="auto" placeholder="Optional caption"></label><div class="row"><small></small></div>';
    const c=el.querySelector('canvas'), input=el.querySelector('input');
    el.querySelector('small').textContent=it.name;input.value=it.title;
    function update(){
      it.title=input.value;it.valid=paint(c,it,true);
      input.setAttribute('aria-invalid',String(!it.valid));
      c.setAttribute('aria-label','Preview '+(i+1)+' '+it.title);
    }
    update();input.oninput=()=>{update();refresh()};
    const action=(s,label,fn,rebuild=true)=>{
      const btn=document.createElement('button');btn.textContent=s;btn.title=label;
      btn.setAttribute('aria-label',label+' '+(i+1));btn.onclick=()=>{
        fn();
        if(!rebuild)return;
        const moved=items.indexOf(it);
        const next=moved<0?Math.min(i,items.length-1):moved;
        render();
        if(moved<0 && demo){$('choose').focus();return}
        const target=$('sheets').children[next];
        const repeat=moved>=0 && Array.from(target.querySelectorAll('button')).find(b=>b.title===label);
        (repeat || target.querySelector('input')).focus();
      };
      el.querySelector('.row').append(btn);
    };
    if(i)action('←','Move earlier',()=>items.splice(i-1,0,items.splice(i,1)[0]));
    if(i+1<items.length)action('→','Move later',()=>items.splice(i+1,0,items.splice(i,1)[0]));
    if(!demo){
      action('Swap','Swap image',()=>pick(i),false);
      action('×','Remove screen',()=>{items.splice(i,1);if(!items.length)examples()});
    }
    $('sheets').append(el);
  });
  refresh();
}
function examples() {
  demo=true;
  items=['Wake up gently','Find your focus','Drift off to sleep'].map((title,i)=>({name:'Example '+nn(i+1),title,pic:example(i)}));
}
async function read(file,isArt=false) {
  if(!['image/png','image/webp','image/jpeg'].includes(file.type)||file.size>16*1024*1024)
    throw Error('Choose a PNG, JPEG or WebP up to 16 MB each.');
  let pic;
  try{pic=await createImageBitmap(file)}catch{throw Error('Cannot decode this image. Choose a valid PNG, JPEG or WebP.')}
  try {
    if(!isArt && pic.width>=pic.height)throw Error('Only portrait screenshots work here. No changes made.');
    const scale=Math.min(1,1320/pic.width,2868/pic.height);
    const c=document.createElement('canvas'); c.width=Math.max(1,Math.round(pic.width*scale));c.height=Math.max(1,Math.round(pic.height*scale));
    const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(pic,0,0,c.width,c.height);
    return c;
  } finally {pic.close()}
}
async function run(fn,notes=false) {
  const area=document.querySelector('main');
  const previous=document.activeElement;
  noteAction=notes;
  area.inert=true;
  try{await fn()}catch(e){say(e.message||'Could not complete this step. Try a smaller batch.')}
  finally{
    area.inert=false;noteAction=false;
    if(previous?.isConnected && previous!==document.body)previous.focus({preventScroll:true});
    else if(previous?.title==='Swap image' && typeof mode==='number')
      $('sheets').children[mode]?.querySelector('button[title="Swap image"]')?.focus();
  }
}
function byName(list) {
  const map=new Map(list.map(x=>[x.name,x]));
  if(map.size!==list.length)throw Error('Duplicate filenames. Give each screen a unique name or use Swap. No changes made.');
  return map;
}
let mode='add';
function pick(next){
  mode=next;
  $('files').multiple=typeof mode!=='number';
  $('files').click();
}
$('choose').onclick=()=>pick('add');
$('replace').onclick=()=>pick('update');
$('files').onchange=()=>run(async()=>{
  const batch=Array.from($('files').files);$('files').value='';
  if(!batch.length)return;
  const next=demo?[]:items.slice();
  if(typeof mode==='number'){
    next[mode]={name:batch[0].name,pic:await read(batch[0]),title:items[mode].title};
  }else if(mode==='update'){
    const current=byName(items), updates=byName(batch);
    const unknown=batch.filter(f=>!current.has(f.name));
    if(unknown.length) {
      if(unknown.length!==items.length || batch.length!==items.length)
        throw Error('Unmatched filename: '+unknown[0].name+'. Use Swap for a renamed image. No changes made.');
      batch.sort(sortFiles);
      const pairs=items.map((it,i)=>it.name+' → '+batch[i].name).join('\n');
      if(!confirm('All filenames changed. Keep captions in the following order?\n\n'+pairs+'\n\nCancel to use Swap instead.'))return;
      for(const [i,f] of batch.entries())next[i]={...items[i],pic:await read(f),name:f.name};
    }else{
      for(const [i,it] of items.entries()){
        if(updates.has(it.name))next[i]={...it,pic:await read(updates.get(it.name))};
      }
    }
  }else{
    if(batch.length+next.length>8)throw Error('Up to 8 per set. Remove a screen or choose fewer files.');
    for(const file of batch.sort(sortFiles))next.push({name:file.name,pic:await read(file),title:''});
  }
  items=next;demo=false;render();
});
function sortFiles(a,b){return a.name.localeCompare(b.name,'en',{numeric:true})}
function folder(value) {
  if(typeof value!=='string'||value.length>24||!/^[a-z]{2,3}(-[a-z0-9]{2,8}){0,3}$/i.test(value)||/^(con|prn|aux|nul)$/i.test(value))
    throw Error('Use a language label such as en-US, ja-JP or zh-Hans.');
  return value;
}
function download(blob,name) {
  const a=document.createElement('a');
  a.download=name;a.href=URL.createObjectURL(blob);
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
$('save').onclick=()=>run(async()=>{
  byName(items);
  const locale=folder($('locale').value.trim());
  const data={shotcraft:1,locale,screens:items.map(({name,title})=>({name,title}))};
  download(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),'ShotCraft-'+locale+'-captions.json');
  say('Check your downloads. Next time add images with these filenames, then load the JSON.');
},true);
$('load').onclick=()=>$('notes').click();
$('notes').onchange=()=>run(async()=>{
  const file=$('notes').files[0];$('notes').value='';
  if(!file)return;
  const bad=Error('Choose a valid ShotCraft captions JSON file. No changes made.');
  if(file.size>65536)throw bad;
  let data;
  try{data=JSON.parse(await file.text())}catch{throw bad}
  if(data?.shotcraft!==1||!Array.isArray(data.screens)||data.screens.length>8)throw bad;
  const locale=folder(data.locale),current=byName(items);
  if(data.screens.some(s=>typeof s?.name!=='string'||typeof s.title!=='string'||s.title.length>96||/[\r\n]/.test(s.title)))throw bad;
  const saved=byName(data.screens);
  if(saved.size!==current.size || items.some(it=>!saved.has(it.name)))
    throw Error('Add the same set of filenames as the saved captions. No changes made.');
  const next=data.screens.map(({name,title})=>({...current.get(name),title}));
  if(items.some(it=>it.title && it.title!==saved.get(it.name).title) &&
    !confirm('Replace your current captions with the saved set?'))return;
  items=next;$('locale').value=locale;render();
  if(!demo && items.every(it=>it.valid))say('Restored captions and order for '+locale+'. Check your size and backdrop before export.');
},true);
$('photo').onclick=()=>{
  if(art){art=null;$('photo').textContent='Use artwork';render()}
  else $('art').click();
};
$('art').onchange=()=>run(async()=>{
  const file=$('art').files[0];$('art').value='';
  if(file){art=await read(file,true);$('photo').textContent='Remove artwork';render()}
});
$('size').onchange=render;
$('theme').onchange=()=>{art=null;$('photo').textContent='Use artwork';render()};
$('zip').onclick=()=>run(async()=>{
  const locale=folder($('locale').value.trim());
  const files={},c=document.createElement('canvas');
  const prefix=$('size').value+'-'+dimensions().join('x');
  for(const [i,it] of items.entries()){
    say('Preparing image '+(i+1)+' of '+items.length+'…');
    if(!paint(c,it))throw Error('Check caption '+(i+1));
    const blob=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.96));
    if(!blob||blob.type!=='image/jpeg')throw Error('JPEG export is unavailable in this browser.');
    files[locale+'/'+nn(i+1)+'-'+prefix+'.jpg']=new Uint8Array(await blob.arrayBuffer());
  }
  c.width=c.height=1;
  const zip=new Blob([fflate.zipSync(files,{level:0})],{type:'application/zip'});
  download(zip,'ShotCraft-'+prefix+'-'+locale+'.zip');
  say('ZIP created · '+items.length+' JPEGs in '+locale+'. Check your downloads.');
  count(demo?'shotcraft-sample':'shotcraft-'+$('size').value+'-zip');
});
run(async()=>{
  await Promise.all([document.fonts.load('600 60px Be'),document.fonts.load('500 90px Lora'),document.fonts.ready]);
  examples();render();
});
