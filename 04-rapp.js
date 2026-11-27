const RAPP={parent:'Follow the league and claim your child. Approved automatically.',coach:'Approved by the principal of your school (the principal gets an email).',principal:'Approved automatically if your email matches the one the organiser registered for your school. Otherwise the league organiser approves.',official:'Approved by the league organiser.',organiser:'Approved by an existing league organiser.'};
const OK=r=>({role:r,status:'approved'}),RSC=(r,sc,tm)=>({role:r,school:sc,teams:tm,status:'approved'});
const APPT={};let offSp='rugby';
const offOf=(k,g)=>APPT[k+'|'+g],isOff=(k,g)=>!!me&&offOf(k,g)==me.id,offName=(k,g)=>{const u=USERS.find(x=>x.id==offOf(k,g));return u?u.name:''};
const ALLT=['rugby|U/9A','rugby|U/11A','rugby|1st (U13A)','netball|U/11A','hockey|U/10A','chess|Team (5 boards)'];
const teamLbl=t=>{const[sp,g]=t.split('|');return cap(sp)+' · '+g};
const USERS=[
{id:'u1',email:'coach.lm@demo.co.za',pin:'1111',name:'Coach · Lucas Meyer',roles:[RSC('coach',H,ALLT),OK('official')]},
{id:'u8',email:'coach.lm2@demo.co.za',pin:'8888',name:'Coach 2 · Lucas Meyer (U/10A only)',roles:[RSC('coach',H,['rugby|U/10A'])]},
{id:'u2',email:'coach.nr@demo.co.za',pin:'2222',name:'Coach · NRS',roles:[RSC('coach',A,ALLT)]},
{id:'u3',email:'hoof.lm@demo.co.za',pin:'3333',name:'Principal · Lucas Meyer',roles:[RSC('principal',H)]},
{id:'u4',email:'hoof.nr@demo.co.za',pin:'4444',name:'Principal · NRS',roles:[RSC('principal',A)]},
{id:'u5',email:'official@demo.co.za',pin:'5555',name:'Match official',roles:[OK('official')]},
{id:'u6',email:'organiser@demo.co.za',pin:'6666',name:'League organiser',roles:[OK('organiser')]},
{id:'u7',email:'parent@demo.co.za',pin:'7777',name:'Parent (demo)',roles:[OK('parent')]}];
schools.find(x=>x.n==H).pe='hoof.lm@demo.co.za';schools.find(x=>x.n==A).pe='hoof.nr@demo.co.za';
const LEAGUES=[{id:'nkzn',n:'NKZN Super League',d:'10 schools · 2 pools · Rugby, Netball, Hockey, Chess'}];
let me=null,guest=false,league=null,lq='',OUTBOX=[];
let rgf={roles:{parent:true},teams:{}};let rtSp='rugby';
const ar=r=>me?me.roles.filter(x=>x.status=='approved'&&(!r||x.role==r)):[];
const hasR=r=>ar(r).length>0,isCo=sc=>ar('coach').some(x=>x.school==sc),coachOf=(sc,sp,g)=>ar('coach').some(x=>x.school==sc&&(x.teams||[]).includes(sp+'|'+g)),isPr=sc=>ar('principal').some(x=>x.school==sc);
const roleNames=()=>ar().map(x=>RL[x.role]).filter((v,i,a)=>a.indexOf(v)==i).join(' + ');
const mySchools=()=>{const a=schools.filter(x=>x.a),l=hasR('organiser')?a:a.filter(x=>ar().some(r=>r.school==x.n));return l.length?l:a.filter(x=>x.n==mySchool)};
function mail(to,sub){OUTBOX.unshift({to,sub});OUTBOX.length=Math.min(OUTBOX.length,6)}
const NOTIFY_URL='https://ehvshebhwrvozlecmckr.supabase.co/functions/v1/notify',NQ={};
function notify(kind,d){try{const k=kind+JSON.stringify(d),t=Date.now();if(NQ[k]&&t-NQ[k]<30000)return;NQ[k]=t;fetch(NOTIFY_URL,{method:'POST',headers:{'Content-Type':'application/json',apikey:'sb_publishable_assUN8FeBnyBC0iLFVrMww_Urf_lxF2'},body:JSON.stringify(Object.assign({kind},d))}).catch(()=>{})}catch(e){}}
const approversOf=(role,sc)=>role=='coach'?USERS.filter(u=>u.roles.some(x=>x.role=='principal'&&x.school==sc&&x.status=='approved')).map(u=>u.email).concat((schools.find(x=>x.n==sc)||{}).pe||[]):USERS.filter(u=>u.roles.some(x=>x.role=='organiser'&&x.status=='approved')).map(u=>u.email);
function loginAs(u){me=u;guest=false;myPar=u.id;const staff=ar().some(x=>x.role!='parent');role=staff?'school':'parent';const sc=ar().find(x=>x.school);if(sc)mySchool=sc.school;if(staff)league=LEAGUES[0];scr=league?'dash':'lg';R(0)}
function doLogin(){const em=(document.getElementById('lu').value||'').trim().toLowerCase(),u=USERS.find(x=>x.email==em&&x.pin==String(document.getElementById('lp').value||'').trim());if(!u){alert('Wrong email or PIN.');return}loginAs(u)}
function demoLogin(id){loginAs(USERS.find(u=>u.id==id))}
function guestGo(){me=null;guest=true;myPar=null;role='parent';scr='lg';R(0)}
function logout(){me=null;guest=false;myPar=null;league=null;role='parent';scr='login';R(0)}
function toSignup(){rgf={roles:{parent:true},teams:{}};scr='signup';R(0)}
function doSignup(){const f=rgf,em=(f.e||'').trim().toLowerCase(),rs=Object.keys(f.roles).filter(r=>f.roles[r]);
if(!(f.n||'').trim()||!/^\S+@\S+\.\S+$/.test(em)){alert('Please enter your name and a valid email address.');return}
if(!/^\d{4,6}$/.test(f.p||'')||f.p!==f.p2){alert('The PIN must be 4 to 6 digits and both PINs must match.');return}
if(!rs.length){alert('Choose at least one role.');return}
if(USERS.some(u=>u.email==em)){alert('This email is already registered. Please sign in.');return}
const sc=rgf.school||(document.getElementById('rs')||{}).value||schools[0].n,tm=Object.keys(rgf.teams||{}).filter(t=>rgf.teams[t]);
if(rs.includes('coach')&&!tm.length){alert('Choose at least one team that you coach.');return}
const u={id:'u'+Date.now()+Math.random().toString(36).slice(2,7),email:em,pin:f.p,name:f.n.trim(),cell:f.c||'',roles:[]},note=[];
rs.forEach(r=>{const x={role:r,school:(r=='coach'||r=='principal')?sc:undefined,teams:r=='coach'?tm:undefined,status:'pending'};
if(r=='parent')x.status='approved';
if(r=='principal'&&((schools.find(q=>q.n==sc)||{}).pe||'')==em)x.status='approved';
u.roles.push(x);if(x.status=='pending'){const to=approversOf(r,sc);mail(to.join(', ')||'(organiser)','Access request: '+u.name+' wants to be '+RL[r]+(x.school?' at '+x.school:'')+(x.teams?' ('+x.teams.map(teamLbl).join(', ')+')':''));notify('access_request',{school:x.school||'',role:r,who:u.name,teams:(x.teams||[]).map(teamLbl).join(', ')});note.push(RL[r]+' – waiting for '+(r=='coach'?'the principal of '+sc:'the league organiser'))}});
USERS.push(u);loginAs(u);alert('Registered.'+(note.length?'\n\nWaiting for approval:\n'+note.join('\n')+'\n\nUntil then you can use the app as a parent (view only).':''))}
function decideReq(uid,i,ok){const u=USERS.find(x=>x.id==uid),x=u&&u.roles[i];if(!x||x.status!='pending')return;
const allowed=x.role=='coach'?(isPr(x.school)||hasR('organiser')):(x.role!='parent'&&hasR('organiser'));if(!allowed){alert('You are not allowed to decide this request.');return}
x.status=ok?'approved':'rejected';mail(u.email,'Your '+RL[x.role]+' access was '+(ok?'approved':'rejected'));R(1)}
function reqTeam(){const x0=ar('coach').find(x=>x.school==mySchool)||ar('coach')[0];if(!x0)return;const t=rtSp+'|'+(document.getElementById('rtg').value||GLs(rtSp)[0]);
if(me.roles.some(x=>x.role=='coach'&&x.school==x0.school&&(x.teams||[]).includes(t)&&x.status!='rejected')){alert('You already coach, or have requested, this team.');return}
me.roles.push({role:'coach',school:x0.school,teams:[t],status:'pending'});mail(approversOf('coach',x0.school).join(', ')||'(organiser)','Access request: '+me.name+' wants to coach '+teamLbl(t)+' at '+x0.school);notify('access_request',{school:x0.school,role:'coach',who:me.name,teams:teamLbl(t)});R(1)}
const teamCard=()=>{const L=ar('coach');return L.length?`<div class="c"><h3>My teams</h3>${L.map(x=>`<div style="padding:3px 0"><b>${x.school}</b><br><small>${(x.teams||[]).map(teamLbl).join(' · ')}</small></div>`).join('')}<small>Coach another team?</small><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><select onchange="rtSp=this.value;R(1)">${['rugby','netball','hockey','chess'].map(q=>`<option value="${q}" ${q==rtSp?'selected':''}>${cap(q)}</option>`).join('')}</select><select id="rtg">${GLs(rtSp).map(g=>`<option>${g}</option>`).join('')}</select></div><button class="g" onclick="reqTeam()">Request this team</button></div>`:''};
const coachesIn=(u,k,g)=>u.roles.some(r=>r.status=='approved'&&r.role=='coach'&&(r.school==H||r.school==A)&&(r.teams||[]).includes(k+'|'+g));
const offList=()=>USERS.filter(u=>u.roles.some(r=>r.role=='official'&&r.status=='approved'));
function appoint(k,g,uid,quiet){if(!hasR('organiser'))return false;if(!uid){delete APPT[k+'|'+g];if(!quiet)R(1);return true}
const u=USERS.find(x=>x.id==uid);if(!u)return false;if(coachesIn(u,k,g)){if(!quiet)alert(u.name+' coaches in this match and cannot also be the match official.');return false}
APPT[k+'|'+g]=uid;mail(u.email,'You have been appointed match official: '+spN(k)+' · '+g+' · '+H+' vs '+A);if(!quiet)R(1);return true}
function appointAll(k,uid){const skip=[];(k=='rugby'?AG:SP[k].ag).forEach(g=>{if(!appoint(k,g,uid,true)&&uid)skip.push(g)});if(skip.length)alert('Not appointed (he or she coaches in these matches): '+skip.join(', '));R(1)}