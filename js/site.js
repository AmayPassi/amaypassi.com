(function(){
var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s)};
function pills(el,items,cur,on){el.innerHTML='';items.forEach(function(it){var b=document.createElement('button');b.type='button';b.className='pill press';b.textContent=it.label;b.setAttribute('aria-pressed',String(it.key===cur));b.addEventListener('click',function(){on(it.key)});el.appendChild(b)})}

/* tabs */
var panels=[].slice.call(document.querySelectorAll('#panels .panel'));var tabs=$('tabs');
function show(i,focus){panels.forEach(function(p,j){p.hidden=j!==i});[].forEach.call(tabs.children,function(t,j){t.setAttribute('aria-selected',String(j===i));t.tabIndex=j===i?0:-1});if(focus){tabs.children[i].focus()}if(tabs.scrollWidth>tabs.clientWidth){var t=tabs.children[i];tabs.scrollLeft=t.offsetLeft-12}fitReel()}
panels.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.className='tab press';b.setAttribute('role','tab');b.innerHTML='<span class="n">'+(i+1)+'</span><span></span>';b.lastChild.textContent=p.getAttribute('data-tab');b.addEventListener('click',function(){show(i)});b.addEventListener('keydown',function(e){var k=e.key,n=-1;if(k==='ArrowRight'||k==='ArrowDown')n=(i+1)%panels.length;if(k==='ArrowLeft'||k==='ArrowUp')n=(i-1+panels.length)%panels.length;if(n>-1){e.preventDefault();show(n,true)}});tabs.appendChild(b)});

/* 1 location rule */
var S={claims:{label:'Claims platform',hubs:{'Lisbon':'primary hub','Kraków':'secondary hub','Pune':'support hub'}},data:{label:'Data warehouse',hubs:{'Kraków':'primary hub','Manila':'secondary hub'}},desk:{label:'Workplace support',hubs:null}};
var K={cloud:{label:'Cloud engineer',m:{'Lisbon':'1st preferred','Kraków':'2nd preferred'}},dataeng:{label:'Data engineer',m:{'Kraków':'1st preferred','Pune':'support'}},analyst:{label:'Service desk analyst',m:{'Manila':'1st preferred'}}};
var loc={s:'claims',k:'cloud'};
function locDraw(){pills($('locServices'),Object.keys(S).map(function(k){return{key:k,label:S[k].label}}),loc.s,function(k){loc.s=k;locDraw()});pills($('locSkills'),Object.keys(K).map(function(k){return{key:k,label:K[k].label}}),loc.k,function(k){loc.k=k;locDraw()});
var hubs=S[loc.s].hubs,m=K[loc.k].m,head,note,rows=[];
if(!hubs){head='This service has no location rule, so the suggestion follows the skill.';rows=Object.keys(m).map(function(c){return[c,m[c]+' for the skill']});note='The requester can still choose another location, with a reason.'}
else{var sh=Object.keys(hubs).filter(function(c){return m[c]});if(sh.length){head='Suggested: where the service and the skill agree.';rows=sh.map(function(c){return[c,hubs[c]+' for the service, '+m[c]+' for the skill']});var left=Object.keys(hubs).filter(function(c){return !m[c]});note=left.length?'Left out: '+left.join(', ')+'. The service runs there, but the skill is not mandated there.':'Every service location is also mandated for this skill.'}
else{head='No shared location. The form shows both lists and asks for a reason.';rows=Object.keys(hubs).map(function(c){return[c,hubs[c]+' for the service']}).concat(Object.keys(m).map(function(c){return[c,m[c]+' for the skill']}));note='A reason is required before the request can be submitted.'}}
var o=$('locOut');o.innerHTML='';var p=document.createElement('p');p.className='big';p.textContent=head;p.style.marginBottom='10px';o.appendChild(p);rows.forEach(function(r){var d=document.createElement('div');d.className='row';var b=document.createElement('b');b.textContent=r[0];var s=document.createElement('span');s.textContent=r[1];d.appendChild(b);d.appendChild(s);o.appendChild(d)});var n=document.createElement('p');n.className='muted';n.style.marginTop='10px';n.textContent=note;o.appendChild(n)}

/* 2 waterfall */
var D=[{k:'demand',name:'New demand',short:'Demand',d:64},{k:'gains',name:'Productivity gains',short:'Gains',d:-38},{k:'moves',name:'Transfers',short:'Moves',d:-12},{k:'temp',name:'Temporary effects',short:'Temp',d:9}];
var off={};var base=1200,floor=1120,sc=1.3;
function sg(n){return n===0?'0':(n>0?'+':'−')+Math.abs(n)}
function brDraw(){var bars=[{n:'Start',v:base.toLocaleString('en-US'),h:(base-floor)*sc,mb:0,c:'var(--ink)'}],cur=base;
D.forEach(function(d){if(off[d.k]){bars.push({n:d.short,v:'off',h:4,mb:(cur-floor)*sc,c:'var(--line)'})}else{var nx=cur+d.d;bars.push({n:d.short,v:sg(d.d),h:Math.abs(d.d)*sc,mb:(Math.min(cur,nx)-floor)*sc,c:d.d>0?'var(--accent)':'var(--muted)'});cur=nx}});
bars.push({n:'Latest',v:cur.toLocaleString('en-US'),h:(cur-floor)*sc,mb:0,c:'var(--ink)'});
var ch=$('brChart'),nm=$('brNames');
if(!ch.children.length){bars.forEach(function(){var c=document.createElement('div');c.className='col';c.innerHTML='<div class="val"></div><div class="bar"></div>';ch.appendChild(c);nm.appendChild(document.createElement('div'))})}
bars.forEach(function(b,i){var c=ch.children[i];c.firstChild.textContent=b.v;var e=c.lastChild;e.style.height=Math.round(b.h)+'px';e.style.marginBottom=Math.round(b.mb)+'px';e.style.background=b.c;nm.children[i].textContent=b.n});
var net=cur-base;$('brSum').textContent='Baseline '+base.toLocaleString('en-US')+'. Latest month '+cur.toLocaleString('en-US')+'. Net change '+sg(net)+'.';
var ck=$('brChecks');if(!ck.children.length){D.forEach(function(d){var l=document.createElement('label');var i=document.createElement('input');i.type='checkbox';i.checked=true;i.addEventListener('change',function(){off[d.k]=!i.checked;brDraw()});var s=document.createElement('span');s.textContent=d.name+' ('+sg(d.d)+')';l.appendChild(i);l.appendChild(s);ck.appendChild(l)})}}

/* 3 reorg */
var reMode='old';
var RE={old:{heads:['Unit','Before','After','Reported change'],rows:[['Apps','40','29','−11'],['Platform','30','0','−30'],['Cloud','0','30','+30'],['Support','30','42','+12']],foot:['Total','100','101','+1'],note:'The report says the reorganisation added one person. A reorganisation only moves people, so that cannot be true.'},
new:{heads:['Unit','Plan before','Restated plan','What happened'],rows:[['Apps','40','30','10 people moved to Support'],['Platform','30','0','Renamed to Cloud'],['Cloud','0','30','Takes over Platform’s plan'],['Support','30','40','Received 10 people from Apps']],foot:['Total','100','100','Totals match'],note:'Following each person shows one rename and one real transfer. The stray +1 was two joiners and one leaver, which are not reorganisation moves.'}};
function reDraw(){pills($('reTabs'),[{key:'old',label:'The standard report'},{key:'new',label:'My method'}],reMode,function(k){reMode=k;reDraw()});var r=RE[reMode],t=$('reTable');t.innerHTML='';
var th=t.createTHead().insertRow();r.heads.forEach(function(h){var c=document.createElement('th');c.scope='col';c.textContent=h;th.appendChild(c)});var tb=t.createTBody();r.rows.forEach(function(row){var tr=tb.insertRow();row.forEach(function(v,i){var c=document.createElement(i?'td':'th');if(!i)c.scope='row';c.textContent=v;tr.appendChild(c)})});var tf=t.createTFoot().insertRow();r.foot.forEach(function(v,i){var c=document.createElement(i?'td':'th');if(!i)c.scope='row';c.textContent=v;tf.appendChild(c)});$('reNote').textContent=r.note}

/* 4 pipeline */
var pl={s:'clean',ran:false};var PN={clean:'A normal month',idchange:'Some IDs changed',lost:'Some edits cannot be matched'};
function plDraw(){pills($('plScen'),Object.keys(PN).map(function(k){return{key:k,label:PN[k]}}),pl.s,function(k){pl.s=k;pl.ran=false;plDraw()});var o=$('plOut');o.innerHTML='';
if(!pl.ran){var p=document.createElement('p');p.className='muted';p.textContent='Nothing has run yet. Choose a month, then run the load.';o.appendChild(p);return}
var st=[['Back up the current table','A copy is saved before anything changes.','Done','g'],['Rebuild calculated columns','Joiners, leavers and movers are recalculated.','Done','g']],v='Load complete. The report shows the new month with every edit intact.';
if(pl.s==='clean'){st.push(['Restore manual edits','Every edit matched.','Done','g'],['Check for lost edits','None at risk.','Done','g'],['Load in one transaction','Loaded, then verified.','Done','g'])}
else if(pl.s==='idchange'){st.push(['Restore manual edits','3 edits missed the first match and were recovered by person ID.','Recovered',''],['Check for lost edits','None at risk.','Done','g'],['Load in one transaction','Loaded, then verified.','Done','g'])}
else{st.push(['Restore manual edits','2 edits have no match.','Flagged',''],['Check for lost edits','Loading now would erase 2 edits.','Stopped','k'],['Load in one transaction','Not run. Nothing was written.','Skipped','g']);v='Load paused. The table is untouched until someone resolves the 2 edits.'}
st.forEach(function(s){var d=document.createElement('div');d.className='status';var b=document.createElement('b');b.textContent=s[0];var sm=document.createElement('small');sm.textContent=s[1];var c=document.createElement('span');c.className='chip '+s[3];c.textContent=s[2];d.appendChild(b);d.appendChild(c);d.appendChild(sm);o.appendChild(d)});var p2=document.createElement('p');p2.className='big';p2.style.marginTop='14px';p2.textContent=v;o.appendChild(p2)}
$('plRun').addEventListener('click',function(){pl.ran=true;plDraw()});

/* 5 grid */
var T=[['Engineering',42,45],['Data',18,20],['Design',9,9],['Operations',27,25]];var proj=T.map(function(t){return t[2]}),saved=proj.slice(),everSaved=false,plan=100;
function grDraw(){var t=$('grTable');t.innerHTML='';var th=t.createTHead().insertRow();['Team','Today','Year-end projection','Change'].forEach(function(h){var c=document.createElement('th');c.scope='col';c.textContent=h;th.appendChild(c)});var tb=t.createTBody();
T.forEach(function(r,i){var tr=tb.insertRow();var a=document.createElement('th');a.scope='row';a.textContent=r[0];tr.appendChild(a);tr.insertCell().textContent=r[1];var c=tr.insertCell();var w=document.createElement('div');w.className='stepper';var m=document.createElement('button');m.type='button';m.className='step press';m.textContent='−';m.setAttribute('aria-label','Lower the '+r[0]+' projection');m.addEventListener('click',function(){proj[i]=Math.max(0,proj[i]-1);grDraw()});var s=document.createElement('span');s.textContent=proj[i];var p=document.createElement('button');p.type='button';p.className='step press';p.textContent='+';p.setAttribute('aria-label','Raise the '+r[0]+' projection');p.addEventListener('click',function(){proj[i]++;grDraw()});w.appendChild(m);w.appendChild(s);w.appendChild(p);c.appendChild(w);tr.insertCell().textContent=sg(proj[i]-r[1])});
var ta=T.reduce(function(a,r){return a+r[1]},0),tp=proj.reduce(function(a,b){return a+b},0);var tf=t.createTFoot().insertRow();var f=document.createElement('th');f.scope='row';f.textContent='Total';tf.appendChild(f);tf.insertCell().textContent=ta;tf.insertCell().textContent=tp;tf.insertCell().textContent=sg(tp-ta);
var g=tp-plan;$('grPlan').textContent='Projected '+tp+' against a plan of '+plan+': '+(g===0?'on plan.':Math.abs(g)+(g>0?' over plan.':' under plan.'));var u=proj.filter(function(v,i){return v!==saved[i]}).length;$('grNote').textContent=u?u+(u===1?' unsaved change.':' unsaved changes.'):(everSaved?'Saved. Everyone with access now sees these numbers.':'No changes since the last monthly snapshot.')}
$('grSave').addEventListener('click',function(){saved=proj.slice();everSaved=true;grDraw()});

/* 6 review */
var RV={sales:{label:'Sales dashboard',rows:[['Colours match the theme','Pass',''],['One font family throughout','Pass',''],['Every page has a title','Pass',''],['A button clears all filters','Fix','k'],['A contact person is shown','Fix','k']],v:'Not yet certified: 2 items to fix. The review lists exactly where.'},ops:{label:'Operations dashboard',rows:[['Colours match the theme','Pass',''],['One font family throughout','Pass',''],['Every page has a title','Pass',''],['A button clears all filters','Pass',''],['A contact person is shown','Pass','']],v:'Silver badge awarded. A live data-model check would unlock Gold.'}};var rv='sales';
function rvDraw(){pills($('rvPick'),Object.keys(RV).map(function(k){return{key:k,label:RV[k].label}}),rv,function(k){rv=k;rvDraw()});var o=$('rvOut');o.innerHTML='';RV[rv].rows.forEach(function(r){var d=document.createElement('div');d.className='status';var b=document.createElement('b');b.textContent=r[0];b.style.fontWeight='500';var c=document.createElement('span');c.className='chip '+r[2];c.textContent=r[1];d.appendChild(b);d.appendChild(c);o.appendChild(d)});var p=document.createElement('p');p.className='big';p.style.marginTop='14px';p.textContent=RV[rv].v;o.appendChild(p)}

/* 7 reel */
var reel=$('reel'),rt=null;
function fitReel(){if(reel&&reel.clientWidth){reel.style.setProperty('--rs',reel.clientWidth/1280)}}
if(reel){$('reelBtn').addEventListener('click',function(){reel.classList.remove('playing','ended');void reel.offsetWidth;reel.classList.add('playing');clearTimeout(rt);rt=setTimeout(function(){reel.classList.add('ended');$('reelBtnText').textContent='Play it again'},33200)});window.addEventListener('resize',fitReel);if(window.ResizeObserver){new ResizeObserver(fitReel).observe(reel)}}


/* theme toggle: default day, visitor choice persists */
var tt=$('themeToggle');
function themeDraw(){var d=document.documentElement.dataset.theme==='dark';if(tt){tt.textContent=d?'Day':'Dark';tt.setAttribute('aria-pressed',String(d));tt.setAttribute('aria-label',d?'Switch to day mode':'Switch to dark mode')}}
if(tt){tt.addEventListener('click',function(){var d=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=d;try{localStorage.setItem('theme',d)}catch(e){}themeDraw()});themeDraw()}
/* button shine + magnetic pull (hover-capable, motion-safe only) */
[].forEach.call(document.querySelectorAll('.btn'),function(b){var sh=document.createElement('span');sh.className='shine';sh.setAttribute('aria-hidden','true');b.appendChild(sh)});
if(window.matchMedia&&matchMedia('(hover:hover) and (prefers-reduced-motion: no-preference)').matches){
[].forEach.call(document.querySelectorAll('.btn,.dock a'),function(el){
el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect();var x=(e.clientX-r.left-r.width/2)/r.width,y=(e.clientY-r.top-r.height/2)/r.height;el.style.transform='translate('+(x*6)+'px,'+(y*4)+'px)'});
el.addEventListener('mouseleave',function(){el.style.transform=''});
});}

panels.forEach(function(p,i){var n=(i+1)%panels.length;var nb=document.createElement('button');nb.type='button';nb.className='btn press';nb.style.marginTop='20px';nb.textContent=(n?'Next skill: ':'Back to the first skill: ')+panels[n].getAttribute('data-tab');nb.addEventListener('click',function(){show(n);var y=tabs.getBoundingClientRect().top+window.pageYOffset-12;window.scrollTo(0,y)});p.appendChild(nb)});
locDraw();brDraw();reDraw();plDraw();grDraw();rvDraw();show(0);
})();
