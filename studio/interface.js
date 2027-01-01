const by=id=>document.getElementById(id),db=Object.fromEntries(designs.map(e=>[e.id,e]));
const papers={letter:[8.5,11],a4:[210/25.4,297/25.4],a5:[148/25.4,210/25.4],photo:[4,6],legal:[8.5,14]};
let q={},sizes={},latest=location.hash==='#newest',sel=false,index=0,pages=[],settings,edit,visible=[],storeKey='hunt-club-v2';
let inputs=['paper','pw','ph','margin','gap'];
const cardSize=e=>sizes[e.id]||e.size;
const dimensions=v=>v.w.toFixed(2)+' × '+v.h.toFixed(2)+' in';
const escapeText=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
function getState(){return {version:2,q,sizes,params:Object.fromEntries(inputs.map(k=>[k,by(k).value])),cut:by('cuts').checked}}
function restore(state){
 if(!state||state.version!==2||!state.params||!state.sizes||!state.q)throw Error('Invalid file');
 let newQ={},newSizes={};for(const id of Object.keys(db)){let n=state.q[id],s=state.sizes[id];if(Number.isInteger(n)&&n>0&&n<=20)newQ[id]=n;
 if(typeof s==='number'&&s>=.55&&s<=23)newSizes[id]=s}
 if(![...Object.keys(papers),'custom'].includes(state.params.paper))throw Error('Unknown paper');
 q=newQ;sizes=newSizes;for(const k of inputs)by(k).value=state.params[k];by('cuts').checked=!!state.cut;
}
try{restore(JSON.parse(localStorage.getItem(storeKey)))}catch{}
for(let [key,field] of [['theme','topic'],['mood','tone']])for(let t of [...new Set(designs.map(e=>e[field]))].sort())by(key).add(new Option(t,t));
function saveAs(data,type,file){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=file;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function showPage(){
 let page=pages[index];
 by('preview').innerHTML=page?docSVG(page,db,settings,true):'<p>'+(Object.keys(q).length?'Check the page settings.':'Select a sticker to start your first sheet.')+'</p>';
 by('pages').hidden=!page;by('pageNo').textContent='Sheet '+(index+1)+' / '+pages.length;
 by('back').disabled=!index;by('next').disabled=index>=pages.length-1
}
function layout(){
 const isCustom=by('paper').value==='custom';by('custom').hidden=!isCustom;
 let [W,H]=isCustom?[by('pw').valueAsNumber,by('ph').valueAsNumber]:papers[by('paper').value];
 let M=by('margin').valueAsNumber,G=by('gap').valueAsNumber;
 const list=[];let low=0;
 for(let e of designs){let n=q[e.id]||0,s=cardSize(e);if(n&&e.px/s<250)low++;for(let i=0;i<n;i++)list.push(item(e,s))}
 by('total').textContent=list.length+' PRINT'+(list.length===1?'':'S');
 let invalid=!(W>=2&&W<=48&&H>=2&&H<=48&&M>=0&&M<=5&&G>=0&&G<=3&&2*M<Math.min(W,H));
 settings={W,H,M,G,cut:by('cuts').checked};let out=invalid?{pages:[],failed:[]}:fit(list,settings);
 pages=out.pages;index=Math.min(index,Math.max(pages.length-1,0));
 let issue=invalid?'Check paper (2–48 in), margins (0–5 in) and gaps (0–3 in).':out.failed.length?'Too large for this paper: '+out.failed.join(', ')+'. Resize these designs or use larger stock.':'';
 by('status').textContent=issue||(low?low+' design(s) below 250 ppi. Try a smaller size.':list.length?'Print at 100% on matching paper.':'Your selections will fill pages automatically.');
 by('status').classList.toggle('warn',!!issue||low>0);by('clear').disabled=!list.length;
 by('pdf').disabled=by('svg').disabled=!pages.length||!!issue;
 by('jump').textContent='Sheets ('+pages.length+') ↓';showPage();try{localStorage.setItem(storeKey,JSON.stringify(getState()))}catch{}
}
function card(e){
 let n=q[e.id]||0,dim=dimensions(item(e,cardSize(e))),id=e.id;
 return '<article class="card'+(n?' sel':'')+'" data-id="'+id+'"><button class="pick" data-act="toggle" aria-pressed="'+!!n+'" aria-label="Select '+escapeText(e.title)+'"><img loading="lazy" alt="" src="data:image/webp;base64,'+e.thumb+'"><span>'+(n?'✓':'+')+'</span></button><div class="body"><small>'+id+'<span class="tone">'+escapeText(e.tone.toUpperCase())+'</span></small><h3>'+escapeText(e.title)+'</h3><div class="sub">'+escapeText(e.topic)+'</div><div class="count"><button class="dim" title="Inspect and resize" data-act="edit" aria-label="Resize '+id+'">'+dim+'</button><div class="adjust"><button aria-label="Remove a copy" data-act="minus" '+(n?'':'disabled')+'>−</button><output>'+n+'</output><button aria-label="Add a copy" data-act="plus" '+(n>=20?'disabled':'')+'>+</button></div></div></div></article>'
}
function filter(){
 let term=by('query').value.trim().toLowerCase(),t=by('theme').value,m=by('mood').value;
 visible=(latest?designs.slice(-50):designs).filter(e=>(!sel||q[e.id])&&(!t||e.topic===t)&&(!m||e.tone===m)&&[e.id,e.title,e.topic,e.tone].join(' ').toLowerCase().includes(term));
 if(by('order').value==='new')visible.reverse();
 by('grid').innerHTML=visible.map(card).join('');by('found').textContent=visible.length+' / '+designs.length;
 by('empty').hidden=!!visible.length;by('latest').classList.toggle('on',latest);by('latest').setAttribute('aria-pressed',latest);by('only').classList.toggle('on',sel);by('only').setAttribute('aria-pressed',sel)
}
function inspect(){let a=by('edge').valueAsNumber/1.06,ppi=Math.round(edit.px/a);
 by('resolution').textContent=a>=.6/1.06&&a<=24/1.06?dimensions(item(edit,a))+' · '+ppi+' ppi'+(ppi<250?' · May look soft':''):'Choose 0.6 to 24 inches.';
 by('resolution').classList.toggle('warn',ppi<250);by('accept').disabled=!by('edge').checkValidity()||!a}
by('grid').onclick=event=>{
 let btn=event.target.closest('button');if(!btn)return;
 let el=btn.closest('article'),id=el.dataset.id,e=db[id],act=btn.dataset.act,n=q[id]||0;
 if(act==='edit'){edit=e;by('big').src='data:image/jpeg;base64,'+e.jpeg;by('info').textContent=id+' / '+e.topic;by('caption').textContent=e.title;by('edge').value=(cardSize(e)*1.06).toFixed(3);inspect();by('detail').showModal();return}
 let next=act==='toggle'?n?0:1:act==='plus'?n+1:n-1;
 if(next>0)q[id]=Math.min(next,20);else delete q[id];
 if(sel&&!q[id])filter();else {el.outerHTML=card(e);let b=document.querySelector('[data-id="'+id+'"] [data-act="'+act+'"]');if(b&&!b.disabled)b.focus({preventScroll:true})}layout()
}
by('edge').oninput=inspect;by('reset').onclick=()=>{by('edge').value=(edit.size*1.06).toFixed(3);inspect()};
by('close').onclick=()=>by('detail').close();
by('accept').onclick=()=>{sizes[edit.id]=by('edge').valueAsNumber/1.06;by('detail').close();filter();layout()};
for(let k of ['query','theme','mood','order'])by(k).oninput=filter;
for(let k of [...inputs,'cuts'])by(k).oninput=()=>{index=0;layout()};
function setLatest(value){latest=value;if(value)by('order').value='new';try{history.replaceState(null,'',location.href.split('#')[0]+(value?'#newest':''))}catch{}}
window.addEventListener('hashchange',()=>{latest=location.hash==='#newest';if(latest)by('order').value='new';filter()});
by('latest').onclick=()=>{setLatest(!latest);filter()};by('only').onclick=()=>{sel=!sel;filter()};
by('clear').onclick=()=>{q={};sel=false;filter();layout()};
by('add').onclick=()=>{visible.forEach(e=>q[e.id]=q[e.id]||1);filter();layout()};
by('back').onclick=()=>{index--;showPage()};by('next').onclick=()=>{index++;showPage()};
by('jump').onclick=()=>by('panel').scrollIntoView({behavior:'smooth'});
new IntersectionObserver(([entry])=>{
 by('jump').classList.toggle('obscured',entry.isIntersecting);
}).observe(by('panel'));
by('save').onclick=()=>saveAs(JSON.stringify(getState(),null,2),'application/json','Hunt-Club-picks.json');
by('load').onclick=()=>by('file').click();
by('file').onchange=async ev=>{try{if(!ev.target.files[0])return;restore(JSON.parse(await ev.target.files[0].text()));for(let k of ['query','theme','mood'])by(k).value='';setLatest(false);sel=false;filter();layout()}catch{alert('Choose a JSON file created with Save picks.')}ev.target.value=''};
by('svg').onclick=()=>saveAs(docSVG(pages[index],db,settings),'image/svg+xml','Sheet-'+(index+1)+'-cut.svg');
by('pdf').onclick=async()=>{let b=by('pdf');b.disabled=true;const label=b.innerHTML;b.textContent='Preparing PDF…';try{saveAs(await makePDF(pages,db,settings),'application/pdf','Hunt-Club-sheets.pdf')}catch(e){alert(e.message)}finally{b.innerHTML=label;layout()}};
filter();layout();
