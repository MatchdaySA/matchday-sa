[['Pongola Akademie','rugby','2nd (U13B)'],['Pongola Akademie','rugby','U/10A'],['Lucas Meyer','rugby','2nd (U13B)'],['Lucas Meyer','rugby','U/10A'],['Pongola Akademie','hockey','1st Boys'],['Arborpark Primary School','hockey','1st Boys'],['Paulpietersburg Primary School','hockey','1st Boys'],['Lucas Meyer','hockey','1st Boys'],['Pongola Akademie','hockey','U/10A']].forEach(([a,b,c])=>TM[a+'|'+b+'|'+c]=false);
function wo(g,sp){const hh=has(H,sp,g),ha=has(A,sp,g);if(hh&&ha)return null;const z=w=>({res:0,bo:0,pen:0,tot:0,fl:false,cap:false,wo:w});const o={h:z(!hh),a:z(!ha)};if(hh)o.h.res=o.h.tot=NTP.v;if(ha)o.a.res=o.a.tot=NTP.v;return o}
const TMH=()=>`<div class="c"><h3>Teams ${mySchool} has</h3><div class="w">Untick every team your school does not have. When the opponent has that team and you do not, the opponent is awarded <b>${NTP.v}</b> league points automatically and no match is played.</div>`+[['rugby','🏉 Rugby',AG],...Object.entries(SP).map(([k,c])=>[k,c.ic+' '+c.n,c.ag])].map(([k,l,gs])=>`<div style="padding:6px 0;border-top:1px solid var(--bd)"><b>${l}</b>`+gs.map(g=>`<label class="k"><input type="checkbox" ${has(mySchool,k,g)?'checked':''} onchange="setTm('${mySchool}','${k}','${g}',this.checked)">${g}</label>`).join('')+'</div>').join('')+`</div>`;
const SGL={hc:['Home coach',()=>H],ac:['Visiting coach',()=>A],mo:['Match official',()=>''],ph:['Principal',()=>H],pa:['Principal',()=>A]};
const elig=(q,k,g)=>!!me&&({hc:coachOf(H,k,g),ac:coachOf(A,k,g),mo:isOff(k,g),ph:isPr(H),pa:isPr(A)})[q];
const all3=m=>m.sig.hc&&m.sig.ac&&m.sig.mo;
function signAs(k,g,q){const m=rg(k,g);if(m.lock||m.sig[q])return;
if(!me){alert('Please sign in first.');return}
if(!elig(q,k,g)){alert('Only '+((q=='hc'||q=='ac')?'the coach of the '+cap(k)+' '+g+' team of '+SGL[q][1]():q=='mo'?'the match official appointed by the organiser for this match':'the '+SGL[q][0].toLowerCase()+(SGL[q][1]()?' of '+SGL[q][1]():''))+' can sign here, with their own login.');return}
if((q=='ph'||q=='pa')&&!all3(m)){alert('The principals sign after both coaches and the match official.');return}
if((q=='ph'||q=='pa')&&m.ob&&!m.ok){alert('Resolve the objection first.');return}
const pin=prompt('Enter your PIN to sign as '+me.name);if(pin===null)return;if(String(pin)!==me.pin){alert('Wrong PIN. Not signed.');return}
m.sig[q]=1;m.who[q]={n:me.name,at:new Date().toLocaleString([], {day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})};
if(all3(m)&&!m.sat){m.sat=Date.now();notify('report_pending',{home:H,away:A,sport:spN(k),age:g})}if(m.sig.ph&&m.sig.pa){m.lock=true;m.pub=true}R(1)}
const sgRow=(m,k,g,q,L)=>{const lab=SGL[q][0]+(SGL[q][1]()?' · '+SGL[q][1]():''),pre=(q=='ph'||q=='pa')&&!all3(m);
return `<div class="r" style="padding:6px 0;border-bottom:1px solid var(--bd)"><span>${lab}${m.sig[q]=='auto'?'<br><small>auto-approved after 24 h</small>':m.who[q]?`<br><small>${esc(m.who[q].n)} · ${m.who[q].at}</small>`:''}</span>`+(m.sig[q]?'<span class="tag" style="background:var(--ok)">✔ signed</span>':pre?'<span class="tag">Waits for the others</span>':elig(q,k,g)&&!L?`<button class="b" onclick="signAs('${k}','${g}','${q}')">Sign</button>`:'<span class="tag" style="background:var(--wa);color:var(--wt)">⏳ Pending</span>')+`</div>`};
const dueTx=o=>{o.sat=o.sat||Date.now();return `<div class="w">⏳ Waiting for both principals. If they have not both approved by <b>${new Date(o.sat+864e5).toLocaleString([], {weekday:'short',hour:'2-digit',minute:'2-digit'})}</b> (24 h after the last signature), the result is approved automatically so the tables can update.</div>`};
function skip24(k,g){const o=rg(k,g);o.sat=(o.sat||Date.now())-864e5;R(1)}
const pBlock=(m,k,g,L)=>L?`<div class="w ok">🔒 ${m.auto?'Auto-approved after 24 h':'Approved by both principals'} and locked. Result loaded to the league table.</div>`:sgRow(m,k,g,'ph',L)+sgRow(m,k,g,'pa',L)+(all3(m)?(m.ob&&!m.ok?'<div class="w">An unresolved objection blocks approval.</div>':dueTx(m)+`<button class="g" style="font-size:12px" onclick="skip24('${k}','${g}')">Test only: skip 24 h</button>`):'<div class="w">The principals sign after both coaches and the match official.</div>');
function autoAp(){const X=Date.now()-864e5;Object.values(MR).forEach(m=>{if(!m.lock&&all3(m)&&m.sat&&m.sat<=X&&!(m.ob&&!m.ok)){m.lock=true;m.pub=true;m.auto=true;m.sig.ph=m.sig.ph||'auto';m.sig.pa=m.sig.pa||'auto'}})}
const spN=k=>k=='rugby'?'Rugby':SP[k].n;
function pend(){const o=[];if(!me)return o;
players.filter(p=>isPr(p.sc)&&p.cl&&!p.cert).forEach(p=>o.push({t:'Player profile',d:`${esc(p.sn)}, ${esc(p.nm)} · ${p.g}`,bad:bad(p)&&'Fix the errors on the profile first',fn:`players.find(q=>q.id=='${p.id}').cert=true;R(1)`}));
USERS.forEach(u=>u.roles.forEach((x,i)=>{if(x.status!='pending'||u===me)return;const ok=x.role=='coach'?(isPr(x.school)||hasR('organiser')):(x.role!='parent'&&hasR('organiser'));if(ok)o.push({t:'Access request',d:`${esc(u.name)} (${esc(u.email)}) · ${RL[x.role]}${x.school?' · '+x.school:''}${x.teams?' · '+x.teams.map(teamLbl).join(', '):''}`,fn:`decideReq('${u.id}',${i},true)`,fn2:`decideReq('${u.id}',${i},false)`})}));
Object.values(MR).forEach(m=>{if(m.lock)return;['hc','ac','mo','ph','pa'].forEach(q=>{if(!elig(q,m.k,m.g)||m.sig[q])return;const pr=q=='ph'||q=='pa',cl=CLK[m.k+'|'+m.g];if(pr?!all3(m):!(cl&&cl.st=='fin'))return;o.push({t:'Match report',d:`${spN(m.k)} · ${m.g} · ${H} vs ${A} · sign as ${SGL[q][0].toLowerCase()}`,bad:pr&&m.ob&&!m.ok&&'Objection unresolved',fn:`signAs('${m.k}','${m.g}','${q}')`})})});return o}
const pendHtml=()=>{const L=pend();return `<div class="c"><h3>Needs your approval or signature (${L.length})</h3>`+(L.map(x=>`<div style="padding:7px 0;border-bottom:1px solid var(--bd)"><span class="tag">${x.t}</span> ${x.d}<br>${x.bad?`<div class="w">${x.bad}</div>`:''}<button class="b" ${x.bad?'disabled':''} onclick="${x.fn}">Approve</button>${x.fn2?` <button class="g" onclick="${x.fn2}">Reject</button>`:''}</div>`).join('')||'Nothing waiting. ✔')+`<div style="font-size:12px;color:var(--mu);margin-top:6px">Match reports are auto-approved 24 h after the last signature if not actioned.</div></div>`};
const apCard=()=>{const L=pend(),n=L.length;return `<div class="c"><div class="r"><h3>Needs your approval</h3><span class="tag" style="${n?'background:var(--wa);color:var(--wt)':''}">${n}</span></div>${n?L.slice(0,3).map(x=>`<div style="padding:3px 0"><span class="tag">${x.t}</span> ${x.d}</div>`).join('')+(n>3?`<small>+ ${n-3} more</small><br>`:''):'Nothing waiting.'}<button class="b" style="margin-top:6px" onclick="dt='ap';openScreen('docs')">Open approvals</button></div>`};
const ns=(g,k)=>`<span class="n"><button onclick="st('${g}','${k}',-1)">−</button><b>${M.s[g][k]}</b><button onclick="st('${g}','${k}',1)">+</button></span>`;
function setRole(r){
  role=r;
  scr='dash';
  R(0);
}
function openScreen(s,tv){
  scr=s;
  if(tv!==undefined) tab=tv;
  R(0);
}

function R(keep){
if(window.MDB)MDB.touch();autoAp();
if(!me&&!guest&&scr!='signup')scr='login';else if(me&&!league&&scr!='login'&&scr!='signup'&&scr!='lg')scr='lg';else if(guest&&!league&&scr!='lg'&&scr!='login'&&scr!='signup')scr='lg';
if(me){role=ar().some(x=>x.role!='parent')?'school':'parent';if(role=='school'){const ms=mySchools();if(ms.length&&!ms.some(x=>x.n==mySchool))mySchool=ms[0].n}}
if(!can(scr))scr='dash';
if(keep===undefined)keep=scr===R.l;R.l=scr;const savedY=keep?window.scrollY:0;
document.getElementById('tg').textContent=(league?league.n:'Live scoring | Admin')+(me?' · '+(roleNames()||'Parent'):guest?' · Guest':'');
document.getElementById('roles').innerHTML=me?`<span style="font-size:11px;text-align:right;line-height:1.2">${esc(me.name)}</span><button class="topRole" onclick="logout()">Sign out</button>`:guest?`<button class="topRole" onclick="logout()">Sign in</button>`:'';
const ks=[['dash','⌂','dash'],['fix','▦','fix'],['live','▶','live'],['tab','☰','tab'],['more','⋯','more']];
document.getElementById('nv').style.display=(scr=='login'||scr=='lg'||scr=='signup')?'none':'';document.getElementById('nv').innerHTML=ks.map(([k,i,l])=>`<button class="${scr==k||(k=='more'&&(scr=='sch'||scr=='adm'||scr=='org'||scr=='plr'||scr=='sr'||scr=='docs'||scr=='reg'||scr=='demo'))?'on':''}" onclick="scr='${k}';R(0)"><div style="font-size:17px">${i}</div>${t(l)}</button>`).join('');
document.getElementById('m').innerHTML=({dash:Dash,fix:Fix,live:Live,rep:Rep,tab:Tab,sch:Sch,adm:Adm,more:More,plr:Plr,kids:Kids,sr:SR2,docs:Docs,reg:Reg,demo:DemoReport,org:Org,login:Login,lg:LeaguePick,signup:Signup})[scr]();if(keep){requestAnimationFrame(()=>window.scrollTo(0,savedY))}else{window.scrollTo(0,0)}}
const PERM={parent:['dash','fix','live','tab','more','kids'],school:['dash','fix','live','tab','more','sr','rep','plr','docs','reg','demo','adm','sch','org']};
const can=s=>s=='login'||s=='lg'||s=='signup'||(['org','adm','sch'].includes(s)?hasR('organiser'):s=='kids'?(!!me&&hasR('parent')):PERM[role].includes(s));