function openSheet(key){const[sc,sp,g]=key.split('|'),opp=sc==H?A:H,d0=(fx[0]||{}).d||'';
const P=(TL[key]||[]).map(id=>({p:players.find(x=>x.id==id),n:+TN[key+'|'+id]||0})).filter(o=>o.p).sort((a,b)=>a.n-b.n);
const e=x=>esc(String(x==null?'':x)),fd=d=>{const m=/^(\d{4})-(\d\d)-(\d\d)/.exec(d||'');return m?m[3]+'/'+m[2]+'/'+m[1]:''},ag=d=>{const b=new Date(d);return isNaN(b)?'':Math.floor((Date.now()-b)/315576e5)};
const row=a=>'<tr>'+a.map(c=>'<td>'+c+'</td>').join('')+'</tr>',nm=o=>o?e(o.p.sn+', '+o.p.nm):'';
const mg='<h3>MANAGEMENT DETAILS</h3><table>'+row(['No.','SURNAME','NAME','ROLE'])+['Manager','Coach','Other'].map((r,i)=>row([i+1,'','',r])).join('')+'</table><p>SCHOOL STAMP</p>';
let b='',t=sp.toUpperCase()+' SUPER 8 LEAGUE TEAM LIST - 2026',n5=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16];
if(sp=='chess')b='<h2>'+t+'</h2><table class="i">'+row(['NAME OF SCHOOL',e(sc),'DATE',e(d0)])+row(['OPPONENTS',e(opp),'VENUE',e(H)])+'</table><h3>PLAYERS DETAIL</h3><table>'+row(['Rating','NAME AND SURNAME'])+n5.slice(0,5).map((k,i)=>row([k,P[i]?e(P[i].p.nm+' '+P[i].p.sn):''])).join('')+'</table>'+mg;
else if(sp=='hockey')b='<h2>'+t+'</h2><table class="i">'+row(['NAME OF SCHOOL',e(sc),'DATE',e(d0)])+row(['OPPONENTS',e(opp),'AGE GROUP',e(g)])+'</table><h3>PLAYERS DETAIL</h3><table>'+row(['No.','SURNAME','NAME','DATE OF BIRTH','C/VC'])+n5.map((k,i)=>row([k,P[i]?e(P[i].p.sn):'',P[i]?e(P[i].p.nm):'',P[i]?fd(P[i].p.dob):'',''])).join('')+'</table>'+mg;
else if(sp=='netball')b='<h2>'+t+'</h2><table class="i">'+row(['NAME OF SCHOOL',e(sc),'AGE GROUP',e(g)])+row(['PROVINCE','','DATE OF SUBMISSION',e(new Date().toLocaleDateString())])+'</table><table>'+row(['','NAME','SURNAME','POS','POS','POS','POS'])+n5.slice(0,7).map((k,i)=>row([k,P[i]?e(P[i].p.nm):'',P[i]?e(P[i].p.sn):'','','','',''])).join('')+row(['','SUBSTITUTION','','','','',''])+[7,8].map((k,i)=>row([i+1,P[k]?e(P[k].p.nm):'',P[k]?e(P[k].p.sn):'','','','',''])).join('')+'</table><p>SIGNATURE OF OPPONENT\u2019S COACH: ____________ &nbsp; NAME OF COACH: ____________ CELL NO.: ____________</p><p>SCHOOL STAMP</p>';
else{const pos={15:'Full back',14:'Right wing',13:'Right centre',12:'Left centre',11:'Left wing',10:'Fly half',9:'Scrum half',8:'Number eight',7:'Right flanker',6:'Left flanker',5:'Right lock',4:'Left lock',3:'Tight head prop',2:'Hooker',1:'Loose head prop'},rp=P.filter(o=>o.n>15||o.n<1),f=o=>o?[e(o.p.nm[0]+'. '+o.p.sn),e(o.p.nm),'','',fd(o.p.dob)+' ('+ag(o.p.dob)+')']:['','','','','/ / ( )'];let r='';for(let k=15;k>=1;k--)r+=row([k,pos[k],...f(P.find(o=>o.n==k))]);for(let k=16;k<=Math.max(22,15+rp.length);k++)r+=row([k,k==16?'Hooker':k==17?'Prop':'',...f(rp[k-16])]);
b='<h2>SOUTH AFRICAN RUGBY UNION - TEAM SHEET (BokSmart)</h2><table class="i">'+row(['COMPETITION/AGE GRADE',e(g),'MATCH NUMBER',''])+row(['TEAM',e(sc),'OPPOSING TEAM',e(opp)])+row(['TEAM COACH 1 (name)','','BokSmart (BS) No. COACH 1','BS-'])+row(['TEAM COACH 2 (name)','','BokSmart (BS) No. COACH 2','BS-'])+row(['MATCH REFEREE (name)','','BokSmart (BS) No. Referee','BS-'])+row(['VENUE',e(H),'DATE',e(d0)])+'</table><h3>TEAM LIST</h3><table>'+row(['','','Initials &amp; Surname','Name','Player Reg #','Suspected/Confirmed Concussion? (only note if YES)','DOB (&amp; Age)'])+r+'</table><p>I hereby certify that the above information is correct. Team Manager: ____________ Mobile: ____________ Medical Doctor (HPCSA MD-): ____________ Physiotherapist (HPCSA PT-): ____________ Date: ________ Signed: ____________</p>'}
const w=window.open('','_blank');if(!w){alert('Please allow pop-ups to open the team list.');return}
w.document.write('<html><head><meta charset="utf-8"><title>'+t+'</title><style>body{font:13px Arial;margin:16px}table{border-collapse:collapse;width:100%;margin-bottom:8px}td{border:1px solid #444;padding:4px 6px;height:18px}h2{font-size:16px}.i td:nth-child(odd){background:#ddd;font-weight:bold}@media print{button{display:none}}</style></head><body><button onclick="print()">Print / Save as PDF</button>'+b+'</body></html>');w.document.close()}

function Docs(){let h=`<h2>Documents</h2><div style="display:flex;gap:6px;margin-bottom:10px">${[['lib','Library'],['ap','Approvals'+(role=='school'&&pend().length?' ('+pend().length+')':'')]].map(([k,l])=>`<button class="${dt==k?'b':'g'}" style="flex:1" onclick="dt='${k}';R(1)">${l}</button>`).join('')}</div>`;
if(dt=='lib')h+=`<div class="c"><h3>Original documents</h3>${libHtml()}<div class="w">The league's original documents, exactly as issued. Open or download them any time.</div></div>`;
if(dt=='ap'&&role=='school')h+=pendHtml();
if(dt=='ap'&&role=='parent')h+='<div class="w">Approvals are for the school and the organiser.</div>';
return h}
let PF={},CO=[],RF=[];
const cap=x=>x?x[0].toUpperCase()+x.slice(1):'';
const SQ={rugby:23,netball:11,hockey:15,chess:5};
const ALLG=[...new Set([...AG,...Object.values(SP).flatMap(c=>c.ag)])];
const GL=()=>tsp=='rugby'?AG:SP[tsp].ag;
function setLv(sp,g,d,v){if(sp=='rugby'){if(M.lv[g])M.lv[g][d]=v}else{const l=rs(sp).lv[g]=rs(sp).lv[g]||{};l[d]=v}}
const chips=()=>`<div style="display:flex;gap:6px;margin-bottom:10px">${['rugby','netball','hockey','chess'].map(q=>`<button class="${tbs==q?'b':'g'}" style="flex:1;padding:8px 2px" onclick="tbs='${q}';R(1)">${q=='rugby'?'🏉':SP[q].ic}</button>`).join('')}</div>`;
function TabG(){const k=tbs,r=rs(k),pu=SP[k].ag.some(g=>isPub(k,g)),z=c2(k).reduce((a,o)=>isPub(k,o.g)?({h:a.h+o.h.t,a:a.a+o.a.t}):a,{h:0,a:0});
let h=`<h2>${t('tab')} · ${SP[k].n} · ${season}</h2>`+chips()+SB()+`<div class="w">${t('sample')}. Two pools of 5; within pool first, then cross-pool semi-finals.</div>`;
PL().forEach(pl=>{const rows=schools.filter(x=>x.p==pl&&x.a).map((x,i)=>{let pts=((i+1)*7+k.length*3)%13+2,p=3;if(pu){if(x.n==H){pts+=z.h;p++}if(x.n==A){pts+=z.a;p++}}return{n:x.n,pl:p,pts}}).sort((a,b)=>b.pts-a.pts);SR[pl]=rows;
h+=`<div class="c"><h3>Pool ${pl}</h3><table><tr><th>School</th><th>P</th><th>Pts</th></tr>${rows.map(q=>`<tr><td>${q.n}${pu&&(q.n==H||q.n==A)?' ●':''}</td><td>${q.pl}</td><td><b>${q.pts}</b></td></tr>`).join('')}</table></div>`});
return h+`<div class="c"><h3>Semi-finals (cross-pool)</h3>${semis()}</div>`+(pu?'<div class="w ok">● published result included</div>':'<div class="w">Table changes only after a locked result is confirmed by the Board.</div>')}
const q2=x=>esc(x).replace(/"/g,'&quot;');
const FLD={co:[['n','Name &amp; surname'],['c','Cell'],['r','Role (Manager / Coach / Other)'],['bs','BokSmart no. (rugby)']],rf:[['n','Name &amp; surname'],['c','Cell'],['lv','Qualification / grade (SAHA, Netball SA, local referee association)']]};
function addO(kd){const g=i=>document.getElementById(i).value;if(!g('o_n')){alert('Name required');return}const o={sc:mySchool,sp:g('osp'),st:'Submitted'};FLD[kd].forEach(([k])=>o[k]=g('o_'+k));(kd=='co'?CO:RF).push(o);R(1)}
function vf(kd,i){(kd=='co'?CO:RF)[i].st='Verified';R(1)}
function pf(k,v){const o=PF[mySchool]=PF[mySchool]||{st:'Draft'};o[k]=v}
const PFL=[['pr','Principal name &amp; surname'],['pc','Principal cell'],['em','School email'],['ve','Venue / sports grounds'],['sc','Sport coordinator (name, cell)']];