function fit(list,settings) {
 const {W,H,M,G}=settings, pages=[], failed=[],EPS=1e-6;
 let free=()=>[{x:M,y:M,w:W-2*M+G,h:H-2*M+G}];
 function add(page,v){
 let best=null;
 for(const r of page.space){
 if(v.w+G>r.w+EPS||v.h+G>r.h+EPS)continue;
 let dx=r.w-v.w-G,dy=r.h-v.h-G,score=Math.min(dx,dy)*100+Math.max(dx,dy)+r.y*.0001;
 if(!best||score<best.score)best={r,score}
 }
 if(!best)return false;
 let {x,y}=best.r,X=x+v.w+G,Y=y+v.h+G,tmp=[];
 for(let r of page.space){
 let R=r.x+r.w,B=r.y+r.h;
 if(R<=x+EPS||B<=y+EPS||r.x>=X-EPS||r.y>=Y-EPS){tmp.push(r);continue}
 if(x>r.x+EPS)tmp.push({...r,w:x-r.x});
 if(y>r.y+EPS)tmp.push({...r,h:y-r.y});
 if(R>X+EPS)tmp.push({...r,x:X,w:R-X});
 if(B>Y+EPS)tmp.push({...r,y:Y,h:B-Y});
 }
 page.space=tmp.filter((r,i)=>!tmp.some((s,j)=>i!==j&&r.x>=s.x-EPS&&r.y>=s.y-EPS&&r.x+r.w<=s.x+s.w+EPS&&r.y+r.h<=s.y+s.h+EPS&&(i>j||r.w*r.h<s.w*s.h-EPS)));
 page.items.push({...v,x,y});return true
 }
 for(const v of list.sort((a,b)=>b.w*b.h-a.w*a.h||b.h-a.h)){
 if(pages.some(page=>add(page,v)))continue;
 let next={space:free(),items:[]};if(add(next,v))pages.push(next);else failed.push(v.id)
 }
 return {pages:pages.map(p=>p.items),failed:[...new Set(failed)]}
}
function item(e,size){
 return {id:e.id,size,w:(e.w+.06)*size,h:(e.h+.06)*size}
}
function contourPath(e,v,scale=1,off=0){
 return e.points.map(([x,y],i)=>(i?'L':'M')+((v.x+x*v.w)*scale).toFixed(4)+' '+((v.y+y*v.h)*scale).toFixed(4)).join(' ')+'Z'
}
function docSVG(page,db,s,art=false){
 let drawings=page.map(v=>{
 const e=db[v.id],d=contourPath(e,v,100);
 return '<g id="'+e.id+'-'+page.indexOf(v)+'">'+(art?'<image x="'+100*(v.x+v.size*.03)+'" y="'+100*(v.y+v.size*.03)+'" width="'+100*v.size*e.w+'" height="'+100*v.size*e.h+'" href="data:image/webp;base64,'+e.thumb+'"/>':'')+
 ((s.cut||!art)?'<path d="'+d+'" fill="none" stroke="'+(art?'#70808a':'#000')+'" stroke-linejoin="round" stroke-width="'+(art?.75:.25)+'"/>':'')+'</g>'
 }).join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+s.W+'in" height="'+s.H+'in" viewBox="0 0 '+s.W*100+' '+s.H*100+'">'+drawings+'</svg>'
}
async function makePDF(pages,db,s){
 let doc=await PDFLib.PDFDocument.create(),loaded={};
 doc.setTitle('Hunt Club | Sticker sheets');doc.setAuthor('Cyber Security Stickers');
 for(let page of pages){
 let paper=doc.addPage([s.W*72,s.H*72]);
 for(let v of page){let e=db[v.id];
 if(!loaded[v.id])loaded[v.id]=await doc.embedJpg(e.jpeg);
 paper.drawImage(loaded[v.id],{x:(v.x+.03*v.size)*72,y:(s.H-v.y-(e.h+.03)*v.size)*72,width:e.w*v.size*72,height:e.h*v.size*72});
 if(s.cut)paper.drawSvgPath(contourPath(e,v,72),{x:0,y:s.H*72,borderWidth:.4,borderColor:PDFLib.rgb(.56,.6,.62),borderLineCap:1});
 }}
 return await doc.save()
}
if(typeof module!=='undefined'&&module.exports)module.exports={fit,item,docSVG,makePDF};
