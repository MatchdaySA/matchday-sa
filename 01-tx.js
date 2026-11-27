const TX={dash:['Home','Tuis'],fix:['Fixtures','Wedstryde'],rep:['Match Report','Wedstrydverslag'],tab:['Tables','Tabelle'],sch:['Schools','Skole'],adm:['Admin','Admin'],
more:['More','Meer'],demo:['Match Report Demo','Wedstrydverslag Demo'],tg:['One League • All Sports','Een Liga • Alle Sportsoorte'],res:['Result','Uitslag'],tr:['Tries','Drieë'],bo:['Bonus','Bonus'],tot:['Total','Totaal'],pen:['Penalty','Boete'],
home:['Home','Tuis'],away:['Visitors','Besoekers'],next:['Next step','Volgende stap'],sample:['Sample data – not real results','Voorbeelddata – nie regte uitslae nie']};
const t=k=>TX[k]?TX[k][0]:k;
let lang='en',scr='dash',tab='sch',phase=0,season=2026,pools=2,role='parent',mySchool='Lucas Meyer',SR={},fx=[{h:'Lucas Meyer',a:'NRS',d:'2026-03-14'},{h:'Paulpietersburg Primary School',a:'Pongola Akademie',d:''},{h:'Huttenpark Primary School',a:'Drakensberg Primary School',d:''}],seasons=[{y:2026,st:'Active (dry run)',g:'Super 8 League Guidelines 2026'},{y:2027,st:'Planning',g:'Super 10 Guidelines · 10 schools in 2 pools'}];
const PL=()=>Array.from({length:pools},(_,i)=>i+1);
const SB=()=>season==2026?'':`<div class="w ok">Season ${season}: the 2026 guidelines apply. 10 schools in 2 pools of 5. The data below is still the 2026 prototype sample.</div>`;
const steps=['Match created','Teams & lists verified','Match played','Compliance & incidents','Confirmations','Locked'];
const AG=['1st (U13A)','U/11A','2nd (U13B)','U/10A','U/9A'];let pub=false,auto=false,bm='new';const BM=n=>bm=='new'?(n>=3?1:0):Math.min(n,3);
let schools=[["Lucas Meyer",1,1],["NRS",1,1],["Paulpietersburg Primary School",1,1],["Pongola Akademie",1,1],["Laerskool Piet Retief",1,1],["Huttenpark Primary School",2,1],["Drakensberg Primary School",2,1],["Arborpark Primary School",2,1],["Monument Primary School",2,1],["Dundee Junior",2,1]].map(a=>({n:a[0],p:a[1],a:!!a[2]}));
const base={"Lucas Meyer":[3,12],"NRS":[3,10],"Paulpietersburg Primary School":[3,8],"Pongola Akademie":[3,6],"Laerskool Piet Retief":[3,4],"Huttenpark Primary School":[3,11],"Drakensberg Primary School":[3,9],"Arborpark Primary School":[3,7],"Monument Primary School":[3,5],"Dundee Junior":[3,3]};
const H='Lucas Meyer',A='NRS';
let M={host:H,date:'2026-03-14',lv:{},s:{},tech:true,obj:{on:false,txt:'',ok:false},inc:[],so:[],sig:{}};
AG.forEach(g=>{M.s[g]={ht:0,hp:0,hc:0,hk:0,hd:0,at:0,ap:0,ac:0,ak:0,ad:0};M.lv[g]={h:false,a:false}});
const INC={cc:['Breach of Code of Conduct',-2],sub:['Substitutes not in technical area',-2],red:['Red card (15 min off + suspended next game)',-2],yel:['Yellow card',0],blue:['Blue card (concussion)',0]};
let ptb=true;
const pts=(x,d)=>5*x[d+'t']+7*x[d+'p']+2*x[d+'c']+3*x[d+'k']+3*x[d+'d'];
function calc(g){const w=wo(g,'rugby');if(w)return w;const x=M.s[g],o={h:{},a:{}},HP=pts(x,'h'),AP=pts(x,'a'),d=Math.abs(HP-AP);
[['h',HP,AP,x.ht+(ptb?x.hp:0)],['a',AP,HP,x.at+(ptb?x.ap:0)]].forEach(([k,f,ag,tr])=>{let r=f>ag?5:f==ag?2:(d<=7?1:0);o[k].res=r;o[k].fl=false;o[k].bo=BM(tr);o[k].cap=false;
let p=0;if(!M.lv[g][k])p-=1;if(!M.tech&&k=='h')p-=1;M.inc.forEach(i=>{if(i.g==g&&i.side==k)p+=INC[i.t][1]});o[k].pen=p;o[k].tot=r+o[k].bo+p});return o}
function sums(){const z={h:0,a:0};AG.forEach(g=>{if(!isPub('rugby',g))return;const c=calc(g);z.h+=c.h.tot;z.a+=c.a.tot});return z}
const UH={};const pushU=(k,f)=>(UH[k]=UH[k]||[]).push(f);
function undo(k){const f=(UH[k]||[]).pop();if(f){f();R(1)}}
function st(g,k,d){const o=M.s[g][k];M.s[g][k]=Math.max(0,o+d);pushU('rugby|'+g,()=>{M.s[g][k]=o});R(1)}
function cardTxt(id,v){Object.values(RS).forEach(r=>r.cards.forEach(c=>{if(c.id==id)c.reason=v}))}
const canP=()=>role=='school'&&mySchool==H;
const TN={};let pk=null,lsMin='';const EVS={};
const nx=key=>{const u=(TL[key]||[]).map(i=>TN[key+'|'+i]);let n=1;while(u.includes(n))n++;return n};
const lbl=(k,key)=>k=='rugby'?{t:['Try',5],p:['Penalty try',7],c:['Conversion',2],k:['Penalty kick',3],d:['Drop goal',3]}[key]:['Goal',1];
function pname(sc,sp,g,num){const key=sc+'|'+sp+'|'+g,id=(TL[key]||[]).find(i=>TN[key+'|'+i]==num),p=players.find(x=>x.id==id);return p?p.nm+' '+p.sn:''}
function askP(k,g,side,key){if(key=='p'){scoreEv(k,g,side,key,0);return}pk={k,g,side,key};pkn='';R(1)}
function doScore(num){const mv=(document.getElementById('pkmin')||{}).value;lsMin=String(mv||'').replace(/[^0-9+]/g,'');const o=pk;pk=null;scoreEv(o.k,o.g,o.side,o.key,num)}
function scoreEv(k,g,side,key,num){const L=lbl(k,key),sc=side=='h'?H:A,ak=k+'|'+g,ev={id:Date.now(),side,type:L[0],pts:L[1],num,name:num?pname(sc,k,g,num):'',min:clkMin(k,g),time:new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})};
(EVS[ak]=EVS[ak]||[]).push(ev);if(window.MDB)MDB.evIns(k,g,side,sc,ev);if(k=='rugby')st(g,side+key,1);else sp2(k,g,side,1);const u=UH[ak].pop();UH[ak].push(()=>{u();EVS[ak]=EVS[ak].filter(x=>x!==ev);if(window.MDB)MDB.evDel(ev)})}
const MR={};
const rg=(k,g)=>MR[k+'|'+g]||(MR[k+'|'+g]={k,g,sig:{},who:{},pc:false,lock:false,pub:false,ob:'',ok:false,rp:'',sat:0,auto:false});
const isPub=(k,g)=>wo(g,k)?true:(m=>m.lock&&m.pub)(rg(k,g));
const scoreOf=(k,g)=>k=='rugby'?{h:pts(M.s[g],'h'),a:pts(M.s[g],'a')}:(rs(k).s[g]||{h:0,a:0});
function lp(k,g){if(k=='rugby')return calc(g);const o=c2(k).find(q=>q.g==g),f=d=>({res:o[d].re,bo:o[d].bo,pen:o[d].p,tot:o[d].t});return{h:f('h'),a:f('a')}}
const CLK={};let pkn='';
const ck=(k,g)=>CLK[k+'|'+g]||(CLK[k+'|'+g]={st:'idle',el:0,t0:0,hel:0,len:15,half2:false});
const cel=c=>c.el+(c.st=='run'?Date.now()-c.t0:0);
const chalf=c=>c.half2?cel(c)-c.hel:cel(c);
const fmt=ms=>{const t=Math.floor(Math.max(0,ms)/1000);return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
const clkMin=(k,g)=>{const c=CLK[k+'|'+g];return c&&c.st!='idle'?String(Math.floor(cel(c)/6e4)+1):''};
function clk(k,g,a){const c=ck(k,g),n=Date.now();
if(a=='start'&&(c.st=='idle'||c.st=='pause'||c.st=='break')){if(c.st=='break')c.half2=true;c.t0=n;c.st='run'}
else if(a=='pause'&&c.st=='run'){c.el+=n-c.t0;c.st='pause'}
else if(a=='half'&&(c.st=='run'||c.st=='pause')&&!c.half2){if(c.st=='run')c.el+=n-c.t0;c.hel=c.el;c.st='break'}
else if(a=='fin'&&c.st!='idle'&&c.st!='fin'){if(c.st=='run')c.el+=n-c.t0;c.st='fin';liveTab='finish'}
R(1)}
const _iv=setInterval(()=>{const e=document.getElementById('clk');if(!e||!e.dataset)return;const c=CLK[e.dataset.k+'|'+e.dataset.g];if(!c)return;e.textContent=fmt(chalf(c));if(c.st=='run'&&chalf(c)>=c.len*6e4)e.style.color='var(--ac)'},1000);if(_iv&&_iv.unref)_iv.unref();
function doScore(num){const o=pk;pk=null;pkn='';scoreEv(o.k,o.g,o.side,o.key,num)}
const kpTxt=()=>{const n=pkn?+pkn:0,nm=n?pname(pk.side=='h'?H:A,pk.k,pk.g,n):'';return n?`<b>#${n}</b> ${nm?esc(nm):'<span style="color:var(--wt)">not on the team list</span>'}`:'<span style="color:var(--mu)">Type the shirt number</span>'};
function kp(d){if(d=='b')pkn=pkn.slice(0,-1);else if(pkn.length<2)pkn+=d;const e=document.getElementById('kpd');if(e)e.innerHTML=kpTxt()}
function kpOk(){if(pkn)doScore(+pkn)}
const kpHtml=()=>{const L=lbl(pk.k,pk.key);return `<div style="position:fixed;left:0;right:0;bottom:0;z-index:40;background:var(--card);border-top:2px solid var(--pr);padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));box-shadow:0 -6px 20px #0004"><div class="r"><b>${L[0]} +${L[1]} · ${esc(pk.side=='h'?H:A)}</b><button class="g" onclick="pk=null;pkn='';R(1)">✕</button></div><div id="kpd" style="font-size:20px;min-height:34px;margin:4px 0">${kpTxt()}</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${[1,2,3,4,5,6,7,8,9,'b',0,'ok'].map(d=>`<button class="${d=='ok'?'b':'g'}" style="padding:12px 0;font-size:20px" onclick="${d=='ok'?'kpOk()':`kp('${d}')`}">${d=='b'?'⌫':d=='ok'?'✔':d}</button>`).join('')}</div><button class="g" style="width:100%;margin-top:6px" onclick="doScore(0)">Score without a player number</button></div>`};
const feedHtml=(k,g)=>{const ic=k=='rugby'?'🏉':SP[k].ic,tm=x=>x.min?x.min+"'":x.time,it=[...(EVS[k+'|'+g]||[]).map(e=>[e.id,`<div class="r"><b>${ic} ${e.type}${e.pts?' · +'+e.pts:''}</b><small>${tm(e)}</small></div>${e.num?'#'+e.num+' '+(esc(e.name)||'(not on team list)'):'Player not recorded'} · ${e.side=='h'?H:A}`]),...(rs(k).cards||[]).filter(v=>v.g==g&&v.id).map(v=>[v.id,`<div class="r"><b>${v.type}</b><small>${tm(v)}</small></div>${esc(v.player)||'Player not entered'} · ${v.side=='h'?H:A}`])].sort((a,b)=>b[0]-a[0]);
return `<div class="c"><h3>📣 Match commentary</h3>${it.map(x=>`<div style="padding:7px 0;border-bottom:1px solid var(--bd)">${x[1]}</div>`).join('')||'<span style="color:var(--mu)">No events yet. Scores and cards appear here as they happen.</span>'}</div>`};
const TM={},NTP={v:5};
const has=(sc,sp,g)=>TM[sc+'|'+sp+'|'+g]!==false;
function setTm(sc,sp,g,v){TM[sc+'|'+sp+'|'+g]=v;R(1)}