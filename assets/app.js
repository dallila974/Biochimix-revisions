
const A=document.getElementById('app');
let P=reviewProgress.get('rev',{});
const rec=(m,ok)=>{P=reviewProgress.record(m,ok)};
const sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const AA=`Glycine|G|Gly|C₂H₅NO₂|–H|Apolaire aliphatique|c
Alanine|A|Ala|C₃H₇NO₂|–CH₃|Apolaire aliphatique|n
Valine|V|Val|C₅H₁₁NO₂|–CH(CH₃)₂|Apolaire aliphatique|e
Leucine|L|Leu|C₆H₁₃NO₂|–CH₂–CH(CH₃)₂|Apolaire aliphatique|e
Isoleucine|I|Ile|C₆H₁₃NO₂|–CH(CH₃)–CH₂–CH₃|Apolaire aliphatique|e
Proline|P|Pro|C₅H₉NO₂|–CH₂–CH₂–CH₂– (cycle relié à l’azote)|Apolaire aliphatique|c
Méthionine|M|Met|C₅H₁₁NO₂S|–CH₂–CH₂–S–CH₃|Apolaire aliphatique|e
Phénylalanine|F|Phe|C₉H₁₁NO₂|–CH₂–C₆H₅|Aromatique|e
Tryptophane|W|Trp|C₁₁H₁₂N₂O₂|–CH₂–indole|Aromatique|e
Tyrosine|Y|Tyr|C₉H₁₁NO₃|–CH₂–C₆H₄–OH|Aromatique|c
Sérine|S|Ser|C₃H₇NO₃|–CH₂–OH|Polaire non chargé|n
Thréonine|T|Thr|C₄H₉NO₃|–CH(OH)–CH₃|Polaire non chargé|e
Cystéine|C|Cys|C₃H₇NO₂S|–CH₂–SH|Polaire non chargé|c
Asparagine|N|Asn|C₄H₈N₂O₃|–CH₂–CONH₂|Polaire non chargé|n
Glutamine|Q|Gln|C₅H₁₀N₂O₃|–CH₂–CH₂–CONH₂|Polaire non chargé|c
Acide aspartique|D|Asp|C₄H₇NO₄|–CH₂–COOH|Acide|n
Acide glutamique|E|Glu|C₅H₉NO₄|–CH₂–CH₂–COOH|Acide|n
Lysine|K|Lys|C₆H₁₄N₂O₂|–(CH₂)₄–NH₂|Basique|e
Arginine|R|Arg|C₆H₁₄N₄O₂|–(CH₂)₃–NH–C(=NH)–NH₂|Basique|c
Histidine|H|His|C₆H₉N₃O₂|–CH₂–imidazole|Basique|e`.split('\n').map(l=>{const [n,a,b,f,r,c,e]=l.split('|');return{n,a,b,f,r,c,e}});
const ESS={e:'Essentiel',n:'Non essentiel',c:'Conditionnellement essentiel'};
const FAM=['Apolaire aliphatique','Aromatique','Polaire non chargé','Acide','Basique'];
// ---------- QCM générique ----------
function qcm(box,mod,gen){
 const q=gen();let n=0;
 box.innerHTML=`<div class="card"><p class="q">${q.t}</p><div class="opts">${q.o.map((x,i)=>`<button class="op" data-i="${i}">${x}</button>`).join('')}</div><div class="fb"></div><div class="row"><button class="b2" id="hi">Obtenir un indice</button><button class="b2" id="co">Voir la correction</button><button class="b" id="nx">Question suivante</button></div></div>`;
 const fb=box.querySelector('.fb'),ops=[...box.querySelectorAll('.op')];let end=0;
 const fin=ok=>{end=1;rec(mod,ok)};
 ops.forEach((b,i)=>b.onclick=()=>{if(end)return;if(q.o[i]===q.a){b.classList.add('ok');fb.innerHTML='✓ Bonne réponse ! '+q.e;fin(n==0);ops.forEach(x=>x.disabled=1)}else{n++;b.classList.add('ko');b.disabled=1;fb.textContent='Pas tout à fait. Réessaie (tu peux demander un indice).'}});
 box.querySelector('#hi').onclick=()=>fb.textContent='Indice : '+q.h;
 box.querySelector('#co').onclick=()=>{ops.forEach((x,i)=>{x.disabled=1;if(q.o[i]===q.a)x.classList.add('ok')});if(!end)fin(false);fb.textContent='Correction : '+q.a+'. '+q.e};
 box.querySelector('#nx').onclick=()=>qcm(box,mod,gen);
}
const gAA=()=>{const a=pick(AA),t=Math.floor(Math.random()*5);
 if(t==0){const o=sh([a,...sh(AA.filter(x=>x!==a)).slice(0,3)]);return{t:`Quel acide aminé a pour chaîne latérale R : <span class="hl f">${a.r}</span> ?`,o:o.map(x=>x.n),a:a.n,e:`${a.n} (${a.b}, ${a.a}), formule ${a.f}.`,h:`C’est un acide aminé de la famille « ${a.c} ».`}}
 if(t==1){const o=sh([a,...sh(AA.filter(x=>x!==a)).slice(0,3)]);return{t:`Quel est le code à une lettre de ${a.n} ?`,o:o.map(x=>x.a),a:a.a,e:`${a.n} = ${a.b} = ${a.a}.`,h:`Son code à trois lettres est ${a.b}.`}}
 if(t==4){const o=sh([a,...sh(AA.filter(x=>x!==a)).slice(0,3)]);return{t:`<div class="aa">${aaSvg(aaSpec(a))}</div><p class="q">Quel est cet acide aminé ?</p>`,o:o.map(x=>x.n),a:a.n,e:`${a.n} (${a.b}, ${a.a}) : ${polOf(a.a).toLowerCase()}.`,h:`Chaîne latérale : ${a.r}. Famille : ${a.c}.`}}
 if(t==2)return{t:`À quelle famille appartient ${a.n} (chaîne R : ${a.r}) ?`,o:FAM,a:a.c,e:`Classification de Lehninger ; formule ${a.f}.`,h:'Regarde la nature de la chaîne R : cycle aromatique, groupe OH/SH/amide, COOH ou amine ?'};
 return{t:`${a.n} est-il essentiel chez l’adulte sain ?`,o:Object.values(ESS),a:ESS[a.e],e:'Essentiels : H, I, L, K, M, F, T, W, V. Conditionnels (selon l’état physiologique) : R, C, Q, G, P, Y.',h:'Il y a 9 acides aminés essentiels ; retiens-les avec leur code à une lettre.'}};
// ---------- Constructeur de chaîne R ----------
const FR=['H','CH₃','CH₂','OH','SH','NH₂','COOH','CONH₂','S'],BI=['CH₂','S'];
const IMIDAZOLE='imidazole',HIS_RING={r:'his',p:1};
const TASK={Glycine:['H'],Alanine:['CH₃'],Sérine:['CH₂','OH'],Cystéine:['CH₂','SH'],Méthionine:['CH₂','CH₂','S','CH₃'],'Acide aspartique':['CH₂','COOH'],'Acide glutamique':['CH₂','CH₂','COOH'],Asparagine:['CH₂','CONH₂'],Lysine:['CH₂','CH₂','CH₂','CH₂','NH₂'],Histidine:['CH₂',IMIDAZOLE]};
function checkR(ch,exp){ // moteur de validation séparé de l’UI
 if(!ch.length)return{s:'vide',m:'Ajoute des groupes à la chaîne.'};
 for(let i=0;i<ch.length-1;i++)if(!BI.includes(ch[i]))return{s:'val',m:`Valence : ${ch[i]} ne peut pas être suivi d’un autre groupe (il n’a qu’une liaison libre).`};
 if(BI.includes(ch.at(-1)))return{s:'val',m:`Valence : la chaîne finit par ${ch.at(-1)}, qui a encore une liaison libre.`};
 if(ch.join()==exp.join())return{s:'ok'};
 let k=0;while(k<ch.length&&ch[k]==exp[k])k++;
 return{s:'part',k,m:k?`Les ${k} premier(s) groupe(s) depuis le carbone α sont corrects, la suite est à revoir.`:'Le premier groupe lié au carbone α n’est pas le bon.'};
}
function build(box){
 const nm=pick(Object.keys(TASK)),exp=TASK[nm],pieces=exp.includes(IMIDAZOLE)?[...FR,IMIDAZOLE]:FR;let ch=[];
 const draw=()=>{box.innerHTML=`<div class="card"><p class="q">Construis la chaîne latérale R de l’acide aminé : <span class="hl">${nm.toLowerCase()}</span> (mode guidé).</p>
 <div class="small">Le squelette H₃N⁺–Cα(H)–COO⁻ est déjà là : ajoute les groupes à partir du carbone α.</div>
 <div class="aa">${aaSvg({rows:ch.map(piece=>piece===IMIDAZOLE?HIS_RING:piece),nh:'H₃N⁺',oh:'O⁻'})}</div>
 <div class="row">${pieces.map(piece=>`<button class="chip" data-f="${piece}">${piece===IMIDAZOLE?`<svg viewBox="57 0 116 92" width="80" height="64" style="display:block;margin-inline:auto;max-width:100%" aria-hidden="true">${aaImidazole(0,HIS_RING.p)}</svg>`:''}${piece}</button>`).join('')}</div>
 <div class="row" style="margin-top:8px"><button class="b2" id="un">Retirer le dernier</button><button class="b2" id="rs">Recommencer l’exercice</button></div>
 <div class="fb" id="fb"></div><div class="row"><button class="b" id="vf">Vérifier ma réponse</button><button class="b2" id="hi">Obtenir un indice</button><button class="b2" id="co">Voir la correction</button><button class="b" id="nx">Question suivante</button></div></div>`;
 const fb=box.querySelector('#fb'),c=box.querySelector('.card');
 box.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{ch.push(b.dataset.f);draw()});
 box.querySelector('#un').onclick=()=>{if(!ch.length)toast('Aucun groupe à retirer.');ch.pop();draw()};box.querySelector('#rs').onclick=()=>{if(!ch.length)toast('La chaîne est déjà vide.');ch=[];draw()};
 box.querySelector('#nx').onclick=()=>build(box);
 box.querySelector('#hi').onclick=()=>fb.textContent=`Indice : la chaîne compte ${exp.length} groupe(s) ; elle se termine par ${exp.at(-1)}.`;
 box.querySelector('#co').onclick=()=>{ch=[...exp];draw();box.querySelector('#fb').textContent='Correction : –'+exp.join('–')};
 box.querySelector('#vf').onclick=()=>{const r=checkR(ch,exp);c.classList.remove('ok','ko');
  if(r.s=='ok'){c.classList.add('ok');fb.textContent='✓ Bonne réponse ! Chaîne R correcte : –'+exp.join('–')+'.';rec('aa',1)}
  else{c.classList.add('ko');fb.textContent=(r.s=='part'?'Partiellement correct. ':'Incorrect. ')+r.m;rec('aa',0)}}};
 draw();
}
// ---------- Charge / pH ----------
const PK={Glycine:[2.34,9.60],Alanine:[2.34,9.69],'Acide aspartique':[1.88,9.60,3.65,'a'],'Acide glutamique':[2.19,9.67,4.25,'a'],Lysine:[2.18,8.95,10.53,'b'],Histidine:[1.82,9.17,6.00,'b'],Arginine:[2.17,9.04,12.48,'b'],Cystéine:[1.96,10.28,8.18,'a'],Tyrosine:[2.20,9.11,10.07,'a']};
function phTool(box){
 box.innerHTML=`<div class="card"><p class="q">Charge nette et pH</p><select id="sl" class="b2">${Object.keys(PK).map(k=>`<option value="${k}">${k}</option>`).join('')}</select>
 <div style="margin:10px 0">pH : <b id="pv">7.0</b> <input id="ph" type="range" min="0" max="14" step="0.1" value="7" style="width:60%"></div><div id="out"></div>
 <p class="small">pKa : valeurs de manuel (Lehninger), approximatives à ±0,2 selon les sources. pI = moyenne des deux pKa encadrant la forme neutre.</p></div>`;
 const up=()=>{const n=box.querySelector('#sl').value,p=PK[n],pH=+box.querySelector('#ph').value;box.querySelector('#pv').textContent=pH.toFixed(1);
  const fa=k=>100/(1+Math.pow(10,k-pH)); // % déprotoné (acide)
  let ch=-fa(p[0])/100+(100-fa(p[1]))/100,rows=[`α-COOH (pKa ${p[0]}) : ${pH>p[0]?'COO⁻':'COOH'} — ${fa(p[0]).toFixed(0)} % déprotoné`,`α-NH₃⁺ (pKa ${p[1]}) : ${pH>p[1]?'NH₂':'NH₃⁺'} — ${(100-fa(p[1])).toFixed(0)} % protoné`];
  let pI=(p[0]+p[1])/2;
  if(p[2]){if(p[3]=='a'){ch-=fa(p[2])/100;pI=(p[0]+p[2])/2;rows.push(`Chaîne R acide (pKa ${p[2]}) : ${fa(p[2]).toFixed(0)} % déprotonée`)}else{ch+=(100-fa(p[2]))/100;pI=(p[1]+p[2])/2;rows.push(`Chaîne R basique (pKa ${p[2]}) : ${(100-fa(p[2])).toFixed(0)} % protonée`)}}
  const z=Math.abs(ch)<.15?' → forme proche du zwitterion (neutre)':'';
  box.querySelector('#out').innerHTML=`<p>Charge nette ≈ <span class="hl"><b>${ch>0?'+':''}${ch.toFixed(2)}</b></span>${z} · pI ≈ <b>${pI.toFixed(2)}</b></p><ul>${rows.map(r=>`<li>${r}</li>`).join('')}</ul><p class="small">${pH<pI?'pH < pI : la molécule est globalement positive.':pH>pI?'pH > pI : la molécule est globalement négative.':'pH = pI : charge nette nulle.'}</p>`};
 box.querySelector('#sl').onchange=up;box.querySelector('#ph').oninput=up;up();
}
function fiches(box){box.innerHTML=`<div class="card wrap"><table><tr><th>Nom</th><th>1 l.</th><th>3 l.</th><th>Formule</th><th>Chaîne R</th><th>Famille</th><th>Besoin</th></tr>${AA.map(a=>`<tr><td>${a.n}</td><td>${a.a}</td><td>${a.b}</td><td>${a.f}</td><td class="f">${a.r}</td><td>${a.c}${/Met|Cys/.test(a.b)?' (soufré)':''}</td><td>${ESS[a.e]}</td></tr>`).join('')}</table>
<p class="small">Stéréochimie : les 19 acides aminés chiraux de la série protéinogène sont L ; glycine achirale. L ≠ S par définition (D/L est une convention), mais ils sont S sauf la L-cystéine, qui est R. Isoleucine (2S,3S) et thréonine (2S,3R) ont deux centres.</p></div>`}
function aaMod(){A.innerHTML=`<div class="cat"><h3 style="background:var(--ciel)">Biochimie · Les acides aminés</h3></div><nav id="sn"></nav><div id="bx"></div>`;
 const questions='Questions (QCM)',course=document.getElementById('aa-course');
 const T={'Galerie des 20':aaGal,[questions]:b=>qcm(b,'aa',gAA),'Construire la chaîne R':build,'Légender':aaLeg,'Retrouver la chaîne R':aaChain,'Charge et pH':b=>qcm(b,'aa',gCh)},sn=document.getElementById('sn'),bx=document.getElementById('bx');
 Object.entries(T).forEach(([label,render],index)=>{
   const tab=document.createElement('button');tab.textContent=label;
   tab.onclick=()=>{[...sn.children].forEach(item=>item.classList.remove('on'));tab.classList.add('on');if(course)course.hidden=label===questions;render(bx)};
   sn.appendChild(tab);if(!index)tab.click();
 });
}
// ---------- Stéréochimie R/S ----------
const MOL=[['Butan-2-ol',['OH','CH₂CH₃','CH₃','H']],['Acide lactique',['OH','COOH','CH₃','H']],['2-Chlorobutane',['Cl','CH₂CH₃','CH₃','H']],['Bromochlorofluorométhane',['Br','Cl','F','H']],['Alanine',['NH₂','COOH','CH₃','H']],['Glycéraldéhyde',['OH','CHO','CH₂OH','H']]];
const SLOT=[[0,1,0],[-.85,-.55,0],[.95,.15,.8],[.5,-.8,-.8]]; // x,y,z (z>0 : vers l’observateur)
const why={Butan: 'OH (O) > éthyle (C,C,H… plus long) > méthyle > H'};
const rs=v=>{const [a,b,c,d]=v,u=(p,q)=>p.map((x,i)=>x-q[i]),A1=u(a,d),B=u(b,d),C=u(c,d);
 const t=A1[0]*(B[1]*C[2]-B[2]*C[1])-A1[1]*(B[0]*C[2]-B[2]*C[0])+A1[2]*(B[0]*C[1]-B[1]*C[0]);return t<0?'R':'S'};
function cip(box){
 const [nm,pr]=pick(MOL),perm=sh([0,1,2,3]); // perm[slot]=priorité (0..3)
 const vec=pr.map((_,p)=>SLOT[perm.indexOf(p)]),truth=rs(vec);let order=[],ans=null;
 const draw=()=>{let g='';
  SLOT.forEach((s,i)=>{const p=perm[i],x=160+s[0]*95,y=105-s[1]*80,tx=160+s[0]*118,ty=108-s[1]*98,sel=order.indexOf(p);
   if(s[2]>0)g+=`<polygon points="160,105 ${x-7},${y-6} ${x+7},${y+6}" fill="var(--diagram-main)"/>`;
   else if(s[2]<0)g+=`<line x1="160" y1="105" x2="${x}" y2="${y}" stroke="var(--diagram-main)" stroke-width="5" stroke-dasharray="3 4"/>`;
   else g+=`<line x1="160" y1="105" x2="${x}" y2="${y}" stroke="var(--diagram-main)" stroke-width="3"/>`;
   g+=`<g data-p="${p}" style="cursor:pointer"><circle cx="${tx}" cy="${ty}" r="23" fill="${sel>=0?'var(--jau)':'var(--ciel)'}" stroke="var(--diagram-blue)" stroke-width="2"/><text x="${tx}" y="${ty+5}" text-anchor="middle" font-size="${pr[p].length>3?11:15}" fill="var(--diagram-main)">${pr[p]}</text>${sel>=0?`<text x="${tx+20}" y="${ty-16}" font-size="18" font-weight="700" fill="var(--pink-ink)">${sel+1}</text>`:''}</g>`});
  box.innerHTML=`<div class="card"><p class="q">Quelle est la configuration de la molécule <span class="hl">${nm}</span> : R ou S ?</p>
  <div class="small">Le centre stéréogène est le carbone au milieu du dessin. Trait plein = dans le plan, coin plein = vers toi, coin hachuré = vers l’arrière. Étape 1 : clique sur les substituants de la priorité 1 à la priorité 4 (règles CIP).</div>
  <svg class="diagram diagram--cip" viewBox="0 -30 320 246">${g}<circle cx="160" cy="105" r="5" fill="var(--diagram-main)"/></svg>
  <div class="row"><button class="b2" id="rk">Effacer les priorités</button><span style="align-self:center">Ordre choisi : <b>${order.map(p=>pr[p]).join(' > ')||'—'}</b></span></div>
  <p>Étape 2 : <button class="op ${ans=='R'?'sel':''}" data-r="R">R (horaire)</button> <button class="op ${ans=='S'?'sel':''}" data-r="S">S (antihoraire)</button></p>
  <div class="fb" id="fb"></div><div class="row"><button class="b" id="vf">Vérifier ma réponse</button><button class="b2" id="hi">Obtenir un indice</button><button class="b2" id="co">Voir la correction</button><button class="b" id="nx">Question suivante</button></div></div>`;
  const fb=box.querySelector('#fb'),c=box.querySelector('.card');
  box.querySelectorAll('g[data-p]').forEach(e=>e.onclick=()=>{const p=+e.dataset.p;if(!order.includes(p)&&order.length<4){order.push(p);draw()}});
  box.querySelector('#rk').onclick=()=>{if(!order.length)toast('Aucune priorité à effacer.');order=[];draw()};
  box.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{ans=b.dataset.r;draw()});
  box.querySelector('#nx').onclick=()=>cip(box);
  box.querySelector('#hi').onclick=()=>fb.textContent='Indice : le numéro atomique décide (Br > Cl > O > N > C > H) ; en cas d’égalité, compare les atomes suivants. Le substituant 4 doit pointer vers l’arrière.';
  const h4=SLOT[perm.indexOf(3)][2];
  const exp=()=>`Ordre CIP : ${pr.join(' > ')}. `+(h4>0?'Le substituant 4 pointe vers l’avant : le sens lu 1→2→3 est donc inversé, et la configuration est '+truth+'. ':h4<0?'Le substituant 4 pointe vers l’arrière : on lit directement 1→2→3, d’où '+truth+'. ':'')+`Configuration : (${truth}).`;
  box.querySelector('#co').onclick=()=>{fb.textContent=exp();rec('rs',0)};
  box.querySelector('#vf').onclick=()=>{c.classList.remove('ok','ko');
   if(order.length<4||!ans){fb.textContent='Il manque des éléments : classe les 4 substituants et choisis R ou S.';return}
   const good=order.every((p,i)=>p==i),wr=order.map((p,i)=>p==i?0:1);
   if(good&&ans==truth){c.classList.add('ok');fb.textContent='✓ Bonne réponse ! '+exp();rec('rs',1)}
   else if(!good){c.classList.add('ko');const k=wr.indexOf(1)+1;fb.textContent=`Partiellement correct : tes priorités s’arrêtent d’être justes à partir du rang ${k}. Compare les atomes directement liés au carbone (numéro atomique), puis les suivants.`;rec('rs',0)}
   else{c.classList.add('ko');fb.textContent='Priorités correctes, mais la configuration est inversée. '+(h4>0?'Indice : le substituant 4 est dirigé vers l’avant, il faut inverser le sens de rotation observé.':'Vérifie le sens 1→2→3 vu depuis le côté opposé au substituant 4.');rec('rs',0)}};
 };draw();
}
function stMod(){A.innerHTML=`<div class="cat"><h3 style="background:var(--rose)">Chimie · La stéréochimie</h3></div><div id="bx"></div><p class="small">À venir : construction libre de molécules, Fischer/Newman, relations d’isomérie, E/Z, nomenclature.</p>`;cip(document.getElementById('bx'))}
// ---------- Accueil & navigation ----------
function home(){const c=(k,t,col,s,f,ic)=>{const p=P[k]||{o:0,t:0},pc=p.t?Math.round(100*p.o/p.t):0;return`<div class="card cat"><h3 style="background:${col}">${t}</h3><div class="home-module-icon" aria-hidden="true">${ic}</div><b>${s}</b><div class="bar" role="progressbar" aria-label="Taux de réussite" aria-valuenow="${pc}"><i style="width:${pc}%"></i></div><div class="small">${p.t} exercice(s) · ${pc} % de réussite</div><a class="b" href="${PG[f]}">Commencer les exercices</a></div>`};
 const L={aa:['Acides aminés','aa'],gly:['Glycolyse','gly'],rs:['Stéréochimie R/S','st'],rp:['Représentations et atelier','rp']};
 const glycolysisIcon='<svg viewBox="0 0 104 44" width="104" height="44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><path d="m5 22 8-14h16l8 14-8 14H13Z M43 22h20m-6-5 6 5-6 5m15-5 10-10h12M72 22l10 10h12"/><circle cx="97" cy="12" r="3"/><circle cx="97" cy="32" r="3"/></svg>';
 A.innerHTML=`<div class="grid home-modules">${c('aa','Biochimie','var(--ciel)','Les 20 acides aminés standards','aa','⬡–NH₂')+c('gly','Biochimie','var(--ciel)','La glycolyse','gly',glycolysisIcon)+c('rs','Chimie','var(--rose)','La stéréochimie R/S','st','C*')+c('rp','Chimie','var(--petal)','Représentations et atelier','rp','⌬')}</div>
 <div class="card"><h3 style="margin:0 0 6px;font:22px Pacifico,cursive;color:var(--m)">Mes révisions</h3>${Object.keys(L).filter(k=>k==='gly'||P[k]).map(k=>{const score=P[k]||{o:0,t:0};return `<div>${L[k][0]} : ${score.o}/${score.t} réussis <a class="b2" href="${PG[L[k][1]]}">Reprendre</a></div>`}).join('')}</div>`}
const V={home,aa:aaMod,st:stMod},NV={home:'Accueil',aa:'Acides aminés',st:'Stéréochimie'};
const VIEW=document.body.dataset.view||'home',PG={"home": "index.html", "aa": "acides-amines.html", "gly": "/glycolyse.html#molecules", "st": "stereochimie-r-s.html", "rp": "representations-moleculaires.html", "cp": "mon-compte.html"};
function go(k){if(k==VIEW)V[k]();else location.href=PG[k]}
function later(m,k){try{sessionStorage.setItem('rev_toast',m)}catch(e){}location.href=PG[k]}
const LIB=window.__LIB||{molecules:[]};
const aaMark=1;
// ===== Acides aminés façon fiche « Les Astuces de Maria » =====
const ROWS={G:['H'],A:['CH₃'],V:[['CH','H₃C',1],'CH₃'],L:['CH₂',['CH','H₃C',1],'CH₃'],I:[['CH','H₃C',1],'CH₂','CH₃'],M:['(CH₂)₂','S','CH₃'],F:['CH₂',{r:'phe'}],Y:['CH₂',{r:'tyr',o:'OH'}],W:['CH₂',{r:'trp'}],S:['CH₂','*OH'],T:[['CH','HO',1],'CH₃'],C:['CH₂','*SH'],N:['CH₂',['C','O',2],'NH₂'],Q:['(CH₂)₂',['C','O',2],'NH₂'],D:['CH₂','*COO⁻'],E:['(CH₂)₂','*COO⁻'],K:['(CH₂)₄','*NH₃⁺'],R:['(CH₂)₃','NH',['C','H₂N',2],'*NH₂⁺'],H:['CH₂',HIS_RING],P:[]};
const PKA={G:[2.34,9.60],A:[2.34,9.69],V:[2.32,9.62],L:[2.36,9.60],I:[2.36,9.68],P:[1.99,10.96],M:[2.28,9.21],F:[1.83,9.13],W:[2.38,9.39],Y:[2.20,9.11,10.07,'a'],S:[2.21,9.15],T:[2.63,10.43],C:[1.96,10.28,8.18,'a'],N:[2.02,8.80],Q:[2.17,9.13],D:[1.88,9.60,3.65,'a'],E:[2.19,9.67,4.25,'a'],K:[2.18,8.95,10.53,'b'],R:[2.17,9.04,12.48,'b'],H:[1.82,9.17,6.00,'b']};
const FNC={ali:['#8BC34A','Fonction aliphatique'],aro:['#D2691E','Fonction aromatique'],oh:['#2E9E78','Fonction alcool'],sh:['#1CCFC0','Fonction thiol'],am:['#7C8CF0','Fonction amide'],ac:['#B5231A','Fonction acide'],ba:['#6A1B9A','Fonction basique'],im:['#D6247E','Fonction hétérocycle imidazole'],py:['#1B5E20','Fonction cycle pyrrolidine']};
const FNM={G:['ali',''],A:['ali',''],V:['ali',''],L:['ali',''],I:['ali',''],M:['ali','groupement soufré'],P:['py',''],F:['aro',''],Y:['aro','phénol'],W:['aro','indole'],S:['oh','hydroxyle'],T:['oh','hydroxyle'],C:['sh','Capacité à former des ponts disulfure'],N:['am',''],Q:['am',''],D:['ac','carboxylique'],E:['ac','carboxylique'],K:['ba','amine'],R:['ba','guanidine'],H:['im','base faible']};
const polOf=c=>'DE'.includes(c)?'Polaire chargé négativement':'KRH'.includes(c)?'Polaire chargé positivement':'STCNQY'.includes(c)?'Polaire neutre':'Non polaire';
const chg=(c,pH)=>{const p=PKA[c],fa=k=>1/(1+Math.pow(10,k-pH));let q=-fa(p[0])+(1-fa(p[1]));if(p[2])q+=p[3]=='a'?-fa(p[2]):(1-fa(p[2]));return q};
const pIof=c=>{const p=PKA[c];return p[2]?(p[3]=='a'?(p[0]+p[2])/2:(p[1]+p[2])/2):(p[0]+p[1])/2};
function aaSpec(a,pH){const c=a.a,p=PKA[c],r=JSON.parse(JSON.stringify(ROWS[c])),L=r.length-1,d=pH==null,sp={rows:r,nh:d||pH<p[1]?'H₃N⁺':'H₂N',oh:d||pH>p[0]?'O⁻':'OH',pro:c=='P'};
 if(c=='P'){sp.nh=d||pH<p[1]?'H₂N⁺':'HN';return sp}
 if(!d&&p[2]){const x=pH<p[2];if(c=='D'||c=='E')r[L]=x?'*COOH':'*COO⁻';else if(c=='K')r[L]=x?'*NH₃⁺':'*NH₂';else if(c=='R')r[L]=x?'*NH₂⁺':'*NH₂';else if(c=='C')r[L]=x?'*SH':'*S⁻';else if(c=='Y')r[1].o=x?'OH':'O⁻';else if(c=='H')r[1].p=x?1:0}
 return sp}
const aaText=(x,y,text,size=18)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="var(--diagram-ink)" font-family="Times New Roman,serif">${text}</text>`;
const aaBond=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--diagram-ink)" stroke-width="2" stroke-linecap="round"/>`;
const aaIon=(x,y,width,height)=>`<rect class="ion" x="${x}" y="${y}" width="${width}" height="${height}" rx="3" fill="var(--ciel)"/>`;
function aaImidazole(offset,protonated){
 const top=[115,4],rightN=[155,33],rightCH=[141,76],leftNH=[89,76],leftHC=[75,33];
 const bond=([x,y],[endX,endY],from,to,inset=0)=>{
  const dx=endX-x,dy=endY-y,shift=inset/Math.hypot(dx,dy);
  return aaBond(x+dx*from-dy*shift,y+dy*from+dx*shift,x+dx*to-dy*shift,y+dy*to+dx*shift);
 };
 return `<g transform="translate(0 ${offset})">${
  (protonated?aaIon(137,21,36,24):'')+
  bond(top,rightN,0,protonated?.52:.78)+
  bond(rightN,rightCH,protonated?.34:.27,.75)+bond(rightN,rightCH,protonated?.34:.27,.75,4.5)+
  bond(rightCH,leftNH,.26,.74)+bond(leftNH,leftHC,.24,.78)+
  bond(leftHC,top,.32,1)+bond(leftHC,top,.32,.89,4.5)+
  aaText(155,38,protonated?'NH⁺':'N',14)+aaText(141,81,'CH',14)+aaText(89,81,'NH',14)+aaText(75,38,'HC',14)
 }</g>`;
}
function aaSvg(sp){const T=aaText,L=aaBond,B=aaIon,W=(x,y)=>`<circle cx="${x}" cy="${y}" r="11" fill="var(--diagram-bg)"/>`;
 let g='',y=118,H=160;
 g+=B(148,6,84,76)+T(115,66,'C')+T(115,30,'H')+L(115,36,115,50)+L(126,60,154,60)+T(165,66,'C')+T(165,26,'O')+L(157,36,157,50)+L(173,36,173,50)+L(176,60,192,60)+T(206,66,sp.oh);
 if(sp.pro){const P={n:[60,60],a:[115,60],b:[133,106],c:[88,134],d:[42,106]},E=(p,q,tp,tq)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),u=[dx/l,dy/l];return L(p[0]+u[0]*tp,p[1]+u[1]*tp,q[0]-u[0]*tq,q[1]-u[1]*tq)};g+=B(28,45,64,30)+T(60,66,sp.nh)+E(P.n,P.a,34,12)+E(P.a,P.b,12,19)+E(P.b,P.c,19,19)+E(P.c,P.d,19,19)+E(P.d,P.n,19,20)+T(133,112,'CH₂',14)+T(88,140,'CH₂',14)+T(42,112,'CH₂',14);H=165}
 else{g+=B(12,42,72,34)+T(48,66,sp.nh)+L(86,60,104,60);const R=sp.rows;
  if(!R.length){g+=L(115,74,115,96)+`<rect x="92" y="98" width="46" height="34" rx="6" fill="none" stroke="var(--diagram-guide)" stroke-width="2" stroke-dasharray="5 4"/>`+T(115,122,'R');H=150}
  else{let py=76;R.forEach(it=>{
   if(typeof it=='string'||Array.isArray(it)){const t=typeof it=='string'?it:it[0],hl=t[0]=='*',tx=hl?t.slice(1):t;g+=L(115,py,115,y-18);if(hl)g+=B(115-tx.length*6-8,y-19,tx.length*12+16,26);g+=T(115,y,tx);
    if(Array.isArray(it)){const yc=y-6;g+=it[2]==2?L(76,yc-4.5,100,yc-4.5)+L(76,yc+4.5,100,yc+4.5):L(76,yc,100,yc);g+=T(52,y,it[1])}
    py=y+6;y+=40}
   else{const r=it.r;g+=L(115,py,115,r=='his'?y+4:y-2);
    if(r=='phe'||r=='tyr'){const cx=115,cy=y+24,v=[0,1,2,3,4,5].map(k=>[cx+26*Math.cos((-90+60*k)*Math.PI/180),cy+26*Math.sin((-90+60*k)*Math.PI/180)]);g+=`<polygon points="${v.map(p=>p.join(',')).join(' ')}" fill="none" stroke="var(--diagram-ink)" stroke-width="2" stroke-linejoin="round"/>`;[0,2,4].forEach(k=>{const a=v[k],b=v[k+1],f=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],m=p=>[cx+(p[0]-cx)*.72,cy+(p[1]-cy)*.72],A1=m(f(a,b,.15)),B1=m(f(a,b,.85));g+=L(A1[0],A1[1],B1[0],B1[1])});
     py=y+50;y+=64;if(r=='tyr'){y+=22;g+=L(115,py,115,y-18)+B(115-20,y-19,40,26)+T(115,y,it.o);py=y+6;y+=40}}
    else if(r=='his'){g+=aaImidazole(y,it.p);py=y+76;y+=104}
    else if(r=='trp'){const cy=y+19,tx=28;g+=`<g transform="translate(${tx},0)"><polygon points="112,${cy-13} 87.3,${cy-21} 72,${cy} 87.3,${cy+21} 112,${cy+13}" fill="none" stroke="var(--diagram-ink)" stroke-width="2"/><polygon points="112,${cy-13} 134.5,${cy-26} 157,${cy-13} 157,${cy+13} 134.5,${cy+26} 112,${cy+13}" fill="none" stroke="var(--diagram-ink)" stroke-width="2" stroke-linejoin="round"/>${L(90,cy-14,76,cy)}${L(117,cy-12,134.5,cy-21)}${L(139,cy+20,153,cy+12)}${L(153,cy-10,153,cy+10)}${W(87,cy+21)}${T(87,cy+26,'N',15)}${T(87,cy+42,'H',15)}</g>`;py=y+60;y+=76}}
  });H=y+8}}
 return`<svg viewBox="0 0 260 ${Math.max(H,160)}" data-h="${Math.max(H,160)}">${g}</svg>`}
// --- galerie + détail avec pH animé ---
function aaGal(b){b.innerHTML=`<p class="small">Clique sur un acide aminé pour le voir en détail et faire varier le pH.</p><div class="gl">${AA.map((a,i)=>`<div class="card gc" data-i="${i}" style="margin:0"><div class="aa">${aaSvg(aaSpec(a))}</div><b style="color:var(--m)">${a.n}</b><div class="small">${a.b} ou ${a.a}</div></div>`).join('')}</div><p class="small">Structures dessinées d’après les fiches « Les Astuces de Maria ». Bleu = fonction ionisable.</p>`;b.querySelectorAll('.gc').forEach(c=>c.onclick=()=>aaDet(b,+c.dataset.i))}
function aaDet(b,i){const a=AA[i],c=a.a,f=FNM[c],hp='GAVLIPMFW'.includes(c);
 b.innerHTML=`<button class="b2" id="bk">← Retour à la galerie</button><div class="card"><div class="grid" style="margin:0"><div class="aa" id="sv"></div><div><div style="color:var(--m);font-size:24px;font-weight:700">${a.n}</div><div>Abréviation : ${a.b} ou ${a.a} · ${a.f}</div><div class="band" style="background:${hp?'var(--selected)':'var(--ciel)'}">Propriétés : ${hp?'Hydrophobe':'Hydrophile'}</div><div>${polOf(c)}</div><div class="function-label" style="--function-color:${FNC[f[0]][0]}">${FNC[f[0]][1]}</div><div class="small">${f[1]?'('+f[1]+')':''}</div><div class="small">${ESS[a.e]} · ${a.c}${c=='G'?' · achiral':c=='C'?' · L-cystéine : R':' · série L (S)'}</div><hr style="border:0;border-top:1px solid var(--line)"><p>pH : <b id="pv"></b> <input id="ph" type="range" min="0" max="14" step="0.1" value="7" style="width:62%"></p><div id="ou"></div></div></div></div>`;
 const up=()=>{const pH=+b.querySelector('#ph').value,q=chg(c,pH),pI=pIof(c);b.querySelector('#pv').textContent=pH.toFixed(1);b.querySelector('#sv').innerHTML=aaSvg(aaSpec(a,pH));b.querySelector('#ou').innerHTML=`Charge nette ≈ <span class="hl"><b>${q>0?'+':''}${q.toFixed(2)}</b></span> · pI ≈ <b>${pI.toFixed(2)}</b><div class="bar"><i style="width:${Math.round(pH/14*100)}%"></i></div><span class="small">${Math.abs(q)<.15?'Forme proche du zwitterion. ':''}pH ${pH<pI?'<':'>'} pI : ${pH<pI?'globalement positif':'globalement négatif'}. pKa de manuel, approximatifs (écarts possibles de ±0,5 selon les sources).</span>`};
 b.querySelector('#ph').oninput=up;b.querySelector('#bk').onclick=()=>aaGal(b);up()}
// --- exercice : légender la structure ---
function aaLeg(b){const a=pick(AA.filter(x=>x.a!='P')),LB2=[['am','Groupement amine','Amine'],['ac','Groupement acide carboxylique','Carboxyle'],['ca','Carbone α','C α'],['ch','Chaîne latérale','Chaîne R']];let put={},sel=null,res=null;const sv0=aaSvg(aaSpec(a)),H=+sv0.match(/data-h="(\d+)"/)[1];
 const Z={am:['rect',12,42,72,34],ac:['rect',148,6,84,76],ca:['circ',115,60,18],ch:a.a=='H'?['rect',56,86,134,H-94]:['rect',70,86,120,H-94]};
 const draw=()=>{let z='';for(const k in Z){const s=Z[k],ok=res&&put[k]==k,ko=res&&put[k]&&put[k]!=k,col=ok?'var(--vert)':ko?'var(--pink-ink)':'var(--diagram-guide)',fill=ok?'var(--men)':ko?'var(--rose)':'transparent',sh=s[0]=='rect'?`<rect x="${s[1]}" y="${s[2]}" width="${s[3]}" height="${s[4]}" rx="8"`:`<circle cx="${s[1]}" cy="${s[2]}" r="${s[3]}"`;z+=`<g data-z="${k}" style="cursor:pointer">${sh} fill="${fill}" fill-opacity=".55" stroke="${col}" stroke-width="2.5" stroke-dasharray="${put[k]?'0':'6 4'}"/>${put[k]?`<text x="${s[0]=='rect'?s[1]+s[3]/2:s[1]}" y="${s[0]=='rect'?s[2]+s[4]-4:s[2]+34}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--diagram-main)">${LB2.find(x=>x[0]==put[k])[2]}</text>`:''}</g>`}
  b.innerHTML=`<div class="card"><p class="q">Légende la structure de ${a.n.toLowerCase()}</p><div class="small">Clique une étiquette puis une zone en pointillés, ou glisse-la.</div><div class="aa" style="max-width:300px;margin:auto">${sv0.replace('</svg>',z+'</svg>')}</div><div class="row" style="justify-content:center">${LB2.filter(x=>!Object.values(put).includes(x[0])).map(x=>`<button class="lb ${sel==x[0]?'sel':''}" draggable="true" data-l="${x[0]}">${x[1]}</button>`).join('')}</div><div class="fb">${res||''}</div><div class="row"><button class="b" id="vf">Vérifier ma réponse</button><button class="b2" id="hi">Obtenir un indice</button><button class="b2" id="rs">Recommencer l’exercice</button><button class="b" id="nx">Question suivante</button></div></div>`;
  b.querySelectorAll('.lb').forEach(e=>{e.onclick=()=>{sel=e.dataset.l;draw()};e.ondragstart=ev=>ev.dataTransfer.setData('t',e.dataset.l)});
  b.querySelectorAll('g[data-z]').forEach(e=>{const k=e.dataset.z;e.onclick=()=>{if(sel){put[k]=sel;sel=null;res=null;draw()}else if(put[k]){delete put[k];res=null;draw()}};e.ondragover=ev=>ev.preventDefault();e.ondrop=ev=>{ev.preventDefault();put[k]=ev.dataTransfer.getData('t');res=null;draw()}});
  b.querySelector('#rs').onclick=()=>{if(!Object.keys(put).length)toast('Aucune étiquette à retirer.');put={};sel=null;res=null;draw()};b.querySelector('#nx').onclick=()=>aaLeg(b);
  b.querySelector('#hi').onclick=()=>{b.querySelector('.fb').textContent='Indice : le carbone α porte l’hydrogène, l’amine, le carboxyle et la chaîne R.'};
  b.querySelector('#vf').onclick=()=>{const n=Object.keys(Z).filter(k=>put[k]==k).length;res=n==4?'✓ Bonne réponse ! Les quatre éléments sont bien placés.':`${n} bonne(s) réponse(s) sur 4 : les zones roses sont à revoir.`;rec('aa',n==4);draw()}};draw()}

// ===== Module Représentations (chimie) =====
const LB=LIB.molecules,MB={};LB.forEach(m=>MB[m.id]=m);
const LIB_PALETTE={'#123f78':'--diagram-main','#151a22':'--diagram-ink','#2c70b8':'--diagram-blue','#8cc8f5':'--diagram-guide','#f58fc2':'--diagram-pink','#ffffff':'--diagram-bg','#fff':'--diagram-bg'};
const sv=m=>`<div class="mv">${m.svg.replace(/width='\d+px' height='\d+px'/,'').replace(/#[\da-f]{3,6}\b/gi,color=>{const token=LIB_PALETTE[color.toLowerCase()];return token?`var(${token})`:color})}</div>`;
const uq=a=>[...new Set(a)];
const opts=(ans,pool)=>sh([ans,...sh(uq(pool).filter(x=>x!==ans)).slice(0,3)]);
function tabs(T,sn,bx){Object.keys(T).forEach((k,i)=>{const b=document.createElement('button');b.textContent=k;b.onclick=()=>{[...sn.children].forEach(x=>x.classList.remove('on'));b.classList.add('on');T[k](bx)};sn.appendChild(b);if(!i)b.click()})}
// --- Bibliothèque ---
function rpLib(b){const ty=uq(LB.map(m=>m.representation));
 b.innerHTML=`<div class="card"><select id="ft" class="b2"><option value="">Toutes (${LB.length})</option>${ty.map(t=>`<option value="${t}">${t}</option>`).join('')}</select> <select id="cp" class="b2"><option value="">Comparer avec…</option>${LB.map(m=>`<option value="${m.id}">${m.nom} · ${m.representation}</option>`).join('')}</select><p class="small">Les schémas sont des supports visuels ; les comparaisons reposent sur le SMILES isomérique et la formule brute, jamais sur l’image.</p><div id="gl" class="gl"></div></div>`;
 const f=()=>{const t=b.querySelector('#ft').value,p=MB[b.querySelector('#cp').value];
  b.querySelector('#gl').innerHTML=LB.filter(m=>!t||m.representation==t).map(m=>{
   let rel='';if(p&&p!==m)rel=m.smiles_isomerique==p.smiles_isomerique?'<span class="tg" style="background:var(--men)">Même molécule (même SMILES isomérique)'+(m.representation=='Newman'?', conformation à comparer':'')+'</span>':m.formule_brute==p.formule_brute?'<span class="tg" style="background:var(--selected)">Même formule brute, structure différente</span>':'<span class="tg" style="background:var(--petal)">Formule brute différente</span>';
   return`<div class="card" style="margin:0">${sv(m)}<b>${m.nom}</b><br><span class="tg" style="background:var(--ciel)">${m.representation}</span> ${rel}<div class="small">${m.formule_brute} · <span class="f">${m.smiles_isomerique}</span>${m.centres_CIP.length?'<br>CIP : '+m.centres_CIP.map(c=>'atome '+c.atome+' = '+c.configuration).join(', '):''}${m.liaisons_stereo.length?'<br>Double liaison : '+m.liaisons_stereo[0].configuration:''}<br>${m.note}</div></div>`}).join('')};
 b.querySelector('#ft').onchange=f;b.querySelector('#cp').onchange=f;f()}
// --- Exercices (corrigés depuis le JSON) ---
const FN={ethanol:'Alcool',propanone:'Cétone',acide_ethanoique:'Acide carboxylique',ethanoate_ethyl:'Ester',butan_2_one:'Cétone','2_methylpropane':'Alcane',cyclohexane:'Cycloalcane',ethanamine:'Amine',ethanamide:'Amide',ethanal:'Aldéhyde',ethyne:'Alcyne',propan_1_ol:'Alcool',propan_2_ol:'Alcool'};
const VS={lewis_eau:['AX₂E₂','coudée'],lewis_co2:['AX₂','linéaire'],lewis_nh3:['AX₃E','pyramide trigonale'],lewis_nh4:['AX₄','tétraédrique']};
const HY={'3d_methane':['du carbone du méthane','sp³'],'3d_ethene':['des carbones de l’éthène','sp²'],'3d_ethyne':['des carbones de l’éthyne','sp']};
const cls=t=>{t=((t%360)+360)%360;const d=Math.min(t,360-t);return d<5?['Éclipsée totale','dièdre 0°, les deux CH₃ face à face']:Math.abs(d-60)<5?['Décalée gauche','dièdre ±60°']:Math.abs(d-120)<5?['Éclipsée partielle','dièdre ±120°']:d>175?['Décalée anti','dièdre 180°, CH₃ opposés']:['Intermédiaire','entre deux conformations remarquables']};
const CN=['Éclipsée totale','Décalée gauche','Éclipsée partielle','Décalée anti'];
const gnom=()=>{const m=pick(LB.filter(x=>['Topologique','Cram','Fischer','Haworth','E/Z','Semi-développée'].includes(x.representation)));return{t:sv(m)+'<p class="q">Quel est le nom de cette molécule ?</p>',o:opts(m.nom,LB.filter(x=>x.representation==m.representation).map(x=>x.nom).concat(LB.map(x=>x.nom))),a:m.nom,e:`SMILES isomérique : ${m.smiles_isomerique} · ${m.formule_brute}.`,h:`Formule brute : ${m.formule_brute}. Représentation : ${m.representation}.`}};
const grs=()=>{const m=pick(LB.filter(x=>['Cram','Fischer'].includes(x.representation)&&x.centres_CIP.length<=1));const a=m.centres_CIP.length?m.centres_CIP[0].configuration:'Aucun centre stéréogène';return{t:sv(m)+'<p class="q">Y a-t-il un centre stéréogène et, si oui, quelle est sa configuration absolue ?</p>',o:['R','S','Aucun centre stéréogène'],a,e:`${m.nom} : ${a}. ${m.note}`,h:'Classe les 4 substituants (règles CIP), place le n° 4 vers l’arrière ; s’il est vers l’avant, inverse le résultat.'}};
const gez=()=>{const m=pick(LB.filter(x=>x.representation=='E/Z')),a=m.liaisons_stereo[0].configuration;return{t:sv(m)+'<p class="q">Quelle est la configuration de la double liaison ?</p>',o:['E','Z'],a,e:`${m.nom} : substituants prioritaires ${a=='E'?'de part et d’autre':'du même côté'} de la double liaison.`,h:'Compare, sur chaque carbone sp², le substituant prioritaire (numéro atomique le plus élevé).'}};
const gch=()=>{const m=pick(LB.filter(x=>['cram_butanol_r','cram_butanol_s','cram_lactique_s','cram_alanine_l','cram_cysteine_l','cram_glycine','fischer_tart_meso','fischer_tart_ss','fischer_d_gly'].includes(x.id)));const n=m.centres_CIP.length,a=n==0?'Achiral':/meso/.test(m.id)?'Composé méso':'Chiral';return{t:sv(m)+'<p class="q">Cette molécule est-elle chirale, achirale ou un composé méso ?</p>',o:['Chiral','Achiral','Composé méso'],a,e:`${m.nom} : ${n} centre(s) stéréogène(s)${a=='Composé méso'?' (R et S) ; plan de symétrie interne : achiral malgré 2 centres':''}.`,h:'Cherche un centre stéréogène, puis un éventuel plan de symétrie interne.'}};
const gfo=()=>{const m=MB[pick(Object.keys(FN))],a=FN[m.id];return{t:sv(m)+'<p class="q">Quelle est la fonction chimique principale ?</p>',o:opts(a,Object.values(FN).concat(['Éther'])),a,e:`${m.nom} : ${a}.`,h:'Repère l’atome d’oxygène ou d’azote et son environnement (C=O, O–H, N…).'}};
const gvs=()=>{const m=MB[pick(Object.keys(VS))],v=VS[m.id];return{t:sv(m)+`<p class="q">Géométrie moléculaire (VSEPR) de ${m.nom.toLowerCase()} ?</p>`,o:opts(v[1],['linéaire','coudée','pyramide trigonale','tétraédrique','trigonale plane']),a:v[1],e:`Type ${v[0]} : géométrie ${v[1]}.`,h:'Compte les atomes liés (X) et les doublets non liants (E) autour de l’atome central.'}};
const ghy=()=>{const m=MB[pick(Object.keys(HY))],v=HY[m.id];return{t:sv(m)+`<p class="q">Hybridation ${v[0]} ?</p>`,o:['sp','sp²','sp³'],a:v[1],e:`${m.nom} : hybridation ${v[1]}.`,h:'4 liaisons σ → sp³ ; 3 σ + 1 π → sp² ; 2 σ + 2 π → sp.'}};
const gcf=()=>({t:sv(MB.lewis_nh4)+'<p class="q">Charge formelle de l’azote dans NH₄⁺ ?</p>',o:['+1','0','−1','+2'],a:'+1',e:'N a 4 liaisons et 0 doublet : 5 − 4 = +1.',h:'Charge formelle = électrons de valence − liaisons − électrons des doublets non liants.'});
const gnw=()=>{const m=pick(LB.filter(x=>x.representation=='Newman')),d=m.projection.angle_diedre_CH3_deg,a=cls(d)[0];return{t:sv(m)+'<p class="q">Quelle conformation du butane cette projection de Newman (vue C2→C3) représente-t-elle ?</p>',o:CN,a,e:`Dièdre CH₃/CH₃ = ${d}° : ${a.toLowerCase()}.`,h:'Mesure l’angle entre les deux CH₃ : 0°, ±60°, ±120° ou 180°.'}};
const GEN=[gnom,grs,gez,gch,gfo,gvs,ghy,gcf,gnw];
function rpEx(b){b.innerHTML=`<p class="small">Exercices tirés de la bibliothèque : nommer, R/S, E/Z, chiralité, fonction, VSEPR, hybridation, charge formelle, conformation de Newman.</p><div id="q"></div>`;qcm(b.querySelector('#q'),'rp',()=>pick(GEN)())}
// --- Newman interactif ---
function nmSvg(th){const C=120,pol=(a,r)=>{const t=a*Math.PI/180;return[C+r*Math.sin(t),C-r*Math.cos(t)]};let s='';
 [0,120,240].forEach((d,i)=>{const [x,y]=pol(th+d,70),[x0,y0]=pol(th+d,40),[lx,ly]=pol(th+d,104);s+=`<line x1="${x0}" y1="${y0}" x2="${x}" y2="${y}" stroke="var(--diagram-guide)" stroke-width="5"/><text x="${lx}" y="${ly+4}" text-anchor="middle" font-size="13" fill="var(--diagram-blue)">${i?'H':'CH₃'}</text>`});
 s+=`<circle cx="${C}" cy="${C}" r="40" fill="var(--diagram-bg)" stroke="var(--diagram-main)" stroke-width="3"/>`;
 [0,120,240].forEach((d,i)=>{const [x,y]=pol(d,70),[lx,ly]=pol(d,86);s+=`<line x1="${C}" y1="${C}" x2="${x}" y2="${y}" stroke="var(--diagram-main)" stroke-width="5"/><text x="${lx}" y="${ly+4}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--diagram-main)">${i?'H':'CH₃'}</text>`});
 return`<svg class="diagram diagram--newman" viewBox="0 0 240 240">${s}</svg>`}
function rpNew(b){b.innerHTML=`<div class="card"><p class="q">Projection de Newman du butane (vue C2→C3)</p><div id="nm"></div><p>Dièdre CH₃(arrière) / CH₃(avant) : <b id="tv">180</b>° <input id="th" type="range" min="0" max="360" value="180" style="width:60%"></p><p id="cl"></p><p class="small">Avant : marine ; arrière : bleu clair. Le dièdre est calculé ; il distingue les conformères qui partagent le même SMILES.</p></div><div id="q"></div>`;
 const up=()=>{const t=+b.querySelector('#th').value;b.querySelector('#tv').textContent=t;b.querySelector('#nm').innerHTML=nmSvg(t);const c=cls(t);b.querySelector('#cl').innerHTML=`<span class="hl">${c[0]}</span> — ${c[1]}`};
 b.querySelector('#th').oninput=up;up();qcm(b.querySelector('#q'),'rp',gnw)}
// --- Modèles 3D (coordonnées du JSON) ---
function rp3d(b){const L=LB.filter(m=>m.modele_3d);b.innerHTML=`<div class="card"><select id="ms" class="b2">${L.map(m=>`<option value="${m.id}">${m.nom} (${m.formule_brute})</option>`).join('')}</select><p class="small">Fais glisser pour tourner la molécule (souris ou doigt). Conformère calculé, non expérimental.</p><svg id="s3" class="diagram diagram--3d" viewBox="-180 -140 360 280"></svg><div id="mi" class="small"></div></div>`;
 let rx=-.5,ry=.6,m=L[0];const S=b.querySelector('#s3'),CO={C:'var(--atom-carbon)',H:'var(--atom-hydrogen)',O:'var(--atom-oxygen)',N:'var(--atom-nitrogen)',S:'var(--atom-sulfur)'},RA={C:11,H:6,O:10,N:10,S:13};
 const draw=()=>{const P=m.modele_3d.atomes.map(a=>{let[x,y,z]=a.xyz.map(v=>v*55);const x1=x*Math.cos(ry)+z*Math.sin(ry),z1=-x*Math.sin(ry)+z*Math.cos(ry),y1=y*Math.cos(rx)-z1*Math.sin(rx),z2=y*Math.sin(rx)+z1*Math.cos(rx);return{x:x1,y:y1,z:z2,e:a.element}});
  const it=[];m.modele_3d.liaisons.forEach(k=>{const A=P[k.source],B=P[k.cible],o=k.ordre,ln=(w,c)=>`<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="${c}" stroke-width="${w}"/>`;it.push({z:(A.z+B.z)/2-.1,s:o>=3?ln(15,'var(--diagram-main)')+ln(11,'var(--diagram-bg)')+ln(3.5,'var(--diagram-main)'):o>=2?ln(10,'var(--diagram-main)')+ln(4,'var(--diagram-bg)'):ln(4,'var(--diagram-main)')})});
  P.forEach(a=>it.push({z:a.z,s:`<circle cx="${a.x}" cy="${a.y}" r="${RA[a.e]||10}" fill="${CO[a.e]||'var(--diagram-bg)'}" stroke="var(--diagram-main)" stroke-width="1.5"/>`+(a.e!='H'?`<text x="${a.x}" y="${a.y+4}" text-anchor="middle" font-size="11" fill="${a.e=='C'?'var(--atom-carbon-ink)':'var(--diagram-main)'}">${a.e}</text>`:'')}));
  S.innerHTML=it.sort((p,q)=>p.z-q.z).map(i=>i.s).join('')};
 const sel=()=>{m=MB[b.querySelector('#ms').value];b.querySelector('#mi').textContent=`SMILES : ${m.smiles_isomerique} · ${m.modele_3d.atomes.length} atomes (hydrogènes explicites)`;draw()};
 b.querySelector('#ms').onchange=sel;let d=null;S.onpointerdown=e=>{if(!e.isPrimary)return;d=[e.clientX,e.clientY];S.setPointerCapture(e.pointerId)};S.onlostpointercapture=()=>d=null;S.onpointermove=e=>{if(d&&e.isPrimary){ry+=(e.clientX-d[0])*.012;rx+=(e.clientY-d[1])*.012;d=[e.clientX,e.clientY];draw()}};sel()}
// --- Atelier : éditeur moléculaire ---
const VAL={C:4,H:1,O:2,N:3,S:2,P:3,F:1,Cl:1,Br:1,I:1},EC={C:'var(--diagram-main)',O:'var(--pink-ink)',N:'var(--diagram-blue)',S:'var(--atom-label-sulfur)',P:'var(--atom-label-phosphorus)',F:'var(--vert)',Cl:'var(--vert)',Br:'var(--vert)',I:'var(--vert)',H:'var(--muted)'};
function iso(A,B){const n=A.k.length;if(n!=B.k.length)return 0;const m=Array(n).fill(-1),u=Array(n).fill(0);
 const go=i=>{if(i==n)return 1;for(let j=0;j<n;j++){if(u[j]||A.k[i]!=B.k[j])continue;let ok=1;for(let p=0;p<i;p++)if((A.e[i+','+p]||0)!=(B.e[j+','+m[p]]||0)){ok=0;break}if(!ok)continue;m[i]=j;u[j]=1;if(go(i+1))return 1;u[j]=0;m[i]=-1}return 0};return go(0)?m.slice():0}
const jgraph=m=>{const e={};m.liaisons.forEach(l=>{e[l.source+','+l.cible]=e[l.cible+','+l.source]=l.ordre});return{k:m.atomes.map(a=>a.element+'|'+a.charge+'|'+a.hydrogenes),e}};
function mol(at,bd){const I={};at.forEach(a=>I[a.i]={a,s:0});bd.forEach(k=>{I[k.a].s+=k.o;I[k.b].s+=k.o});
 for(const i in I){const a=I[i].a;let v=a.el=='H'?1-Math.abs(a.q):a.el=='C'?4-Math.abs(a.q):VAL[a.el]+a.q;I[i].h=v-I[i].s;I[i].bad=I[i].h<0||(a.el=='H'&&I[i].s>1)}
 const hv=at.filter(a=>a.el!='H'),ix={};hv.forEach((a,j)=>ix[a.i]=j);const H={};hv.forEach(a=>H[a.i]=Math.max(0,I[a.i].h));let th=0;
 bd.forEach(k=>{const A=I[k.a].a,B=I[k.b].a;if(A.el=='H'&&B.el!='H')H[B.i]++;if(B.el=='H'&&A.el!='H')H[A.i]++});
 const e={};bd.forEach(k=>{if(k.a in ix&&k.b in ix)e[ix[k.a]+','+ix[k.b]]=e[ix[k.b]+','+ix[k.a]]=k.o});
 const c={};hv.forEach(a=>{c[a.el]=(c[a.el]||0)+1;th+=H[a.i]});at.filter(a=>a.el=='H'&&!bd.some(k=>(k.a==a.i||k.b==a.i)&&(I[k.a].a.el!='H'||I[k.b].a.el!='H'))).forEach(()=>th++);if(th)c.H=th;
 const f=Object.keys(c).sort((x,y)=>x=='C'?-1:y=='C'?1:x=='H'?-1:y=='H'?1:x<y?-1:1).map(x=>x+(c[x]>1?c[x]:'')).join('');
 let comp=0;const seen={};const adj={};bd.forEach(k=>{(adj[k.a]=adj[k.a]||[]).push(k.b);(adj[k.b]=adj[k.b]||[]).push(k.a)});at.forEach(a=>{if(!seen[a.i]){comp++;const st=[a.i];while(st.length){const x=st.pop();if(seen[x])continue;seen[x]=1;(adj[x]||[]).forEach(y=>st.push(y))}}});
 return{I,H,f,c,comp,hv,g:{k:hv.map(a=>a.el+'|'+a.q+'|'+H[a.i]),e}}}
const cnt=f=>{const c={};(f.match(/[A-Z][a-z]?\d*/g)||[]).forEach(x=>{const m=x.match(/([A-Z][a-z]?)(\d*)/);c[m[1]]=+(m[2]||1)});return c};
const ZN={H:1,C:6,N:7,O:8,F:9,P:15,S:16,Cl:17,Br:35,I:53};
function cipLabel(at,bd,M,id){const gA=i=>at.find(x=>x.i==i),nb=i=>bd.filter(k=>k.a==i||k.b==i).map(k=>({k,n:k.a==i?k.b:k.a})),c=gA(id),ns=nb(id),h=Math.max(0,M.I[id].h);
 if(ns.length+h!=4||c.el=='H')return{e:'nt'};
 const sph=(n,p)=>{let fr=[[n,p]],L=[[ZN[gA(n).el]]];for(let d=0;d<3;d++){const nx=[],zs=[];fr.forEach(([x,px])=>{if(x==null)return;nb(x).forEach(y=>{if(y.n==px)return;for(let t=0;t<y.k.o;t++){zs.push(ZN[gA(y.n).el]);nx.push(t?[null]:[y.n,x])}});for(let t=0;t<Math.max(0,M.I[x].h);t++){zs.push(1);nx.push([null])}});L.push(zs.sort((a,b)=>b-a));fr=nx}return L};
 const cm=(p,q)=>{const D=Math.max(p.length,q.length);for(let d=0;d<D;d++){const a=p[d]||[],b=q[d]||[],N=Math.max(a.length,b.length);for(let i=0;i<N;i++){const x=a[i]||0,y=b[i]||0;if(x!=y)return y-x}}return 0};
 const S=ns.map(x=>({v:[gA(x.n).x-c.x,-(gA(x.n).y-c.y),x.k.s=='w'&&x.k.a==id?60:x.k.s=='h'&&x.k.a==id?-60:0],s:sph(x.n,id)}));for(let t=0;t<h;t++)S.push({v:null,s:[[1]]});
 S.sort((p,q)=>cm(p.s,q.s));for(let i=0;i<3;i++)if(!cm(S[i].s,S[i+1].s))return{e:'tie'};
 const dr=S.filter(x=>x.v);let hv=null;if(h==1){const s=[0,1,2].map(j=>dr.reduce((a,x)=>a+x.v[j],0));if(!s[2])return{e:'amb'};hv=s.map(x=>-x)}else if(dr.every(x=>!x.v[2]))return{e:'amb'};
 return{c:rs(S.map(x=>x.v||hv))}}
const FV={top:[0,1,-1],bot:[0,-1,-1],left:[-1,0,1],right:[1,0,1]};
function fischer(lab,pr,top,bot){const r=pr.filter(x=>x!=top&&x!=bot);for(const [l,q] of [[r[0],r[1]],[r[1],r[0]]]){const pos={[top]:FV.top,[bot]:FV.bot,[l]:FV.left,[q]:FV.right};if(rs(pr.map(x=>pos[x]))==lab)return{top,bot,l,r:q}}}
const CV=[['cram_butanol_r',['OH','C₂H₅','CH₃','H'],'CH₃','C₂H₅'],['cram_butanol_s',['OH','C₂H₅','CH₃','H'],'CH₃','C₂H₅'],['cram_lactique_s',['OH','COOH','CH₃','H'],'COOH','CH₃'],['cram_lactique_r',['OH','COOH','CH₃','H'],'COOH','CH₃'],['cram_alanine_l',['NH₂','COOH','CH₃','H'],'COOH','CH₃'],['cram_cysteine_l',['NH₂','CH₂SH','COOH','H'],'COOH','CH₂SH']];
const fSvg=f=>`<svg class="diagram diagram--fischer" viewBox="0 0 200 200"><line x1="100" y1="34" x2="100" y2="170" stroke="var(--diagram-main)" stroke-width="3"/><line x1="40" y1="100" x2="160" y2="100" stroke="var(--diagram-main)" stroke-width="3"/><g font-size="16" font-weight="700" fill="var(--diagram-main)" text-anchor="middle"><text x="100" y="26">${f.top}</text><text x="100" y="192">${f.bot}</text><text x="22" y="106">${f.l}</text><text x="178" y="106">${f.r}</text></g></svg>`;
function rpConv(b){b.innerHTML=`<div class="card"><p class="q">Cram → Fischer</p><select id="cs" class="b2">${CV.map((c,i)=>`<option value="${i}">${MB[c[0]].nom}</option>`).join('')}</select><div class="grid"><div id="c1"></div><div id="c2"></div></div><p class="small">Fischer : liaisons verticales vers l’arrière, horizontales vers l’observateur. La configuration absolue est conservée : elle est recalculée avec les règles CIP, la chaîne principale est placée à la verticale.</p></div><div id="q"></div>`;
 const up=()=>{const c=CV[+b.querySelector('#cs').value],m=MB[c[0]],lab=m.centres_CIP[0].configuration,f=fischer(lab,c[1],c[2],c[3]);b.querySelector('#c1').innerHTML='<b>Cram</b>'+sv(m);b.querySelector('#c2').innerHTML=`<b>Fischer (${lab})</b>`+fSvg(f)+(/alanine|cyst/.test(c[0])?`<p class="small">NH₂ à ${f.l=='NH₂'?'gauche : série L':'droite : série D'}. La série D/L n’est pas la configuration R/S.</p>`:'')};
 b.querySelector('#cs').onchange=up;up();
 qcm(b.querySelector('#q'),'rp',()=>{const c=pick(CV),m=MB[c[0]],lab=m.centres_CIP[0].configuration,f=fischer(lab,c[1],c[2],c[3]),a=f.l==c[1][0]?'À gauche':'À droite';return{t:sv(m)+`<p class="q">Observe la représentation en perspective de Cram de ${m.nom}. Dans sa projection de Fischer (${c[2]} en haut, ${c[3]} en bas), où se trouve ${c[1][0]} ?</p>`,o:['À gauche','À droite'],a,e:`Configuration ${lab} conservée : ${c[1][0]} ${a.toLowerCase()}.`,h:'Substituants horizontaux = vers toi ; vérifie le sens 1 → 2 → 3 avec H à l’arrière.'}})}

function rpEd(b){const EL=['C','H','O','N','S','P','F','Cl','Br','I'],EX=[{id:'freon12',nom:'Dichlorodifluorométhane (Fréon-12)',formule_brute:'CCl2F2',centres_CIP:[],atomes:[['C',0],['Cl',0],['Cl',0],['F',0],['F',0]].map((a,i)=>({id:i,element:a[0],charge:0,hydrogenes:0})),liaisons:[1,2,3,4].map(j=>({source:0,cible:j,ordre:1}))},
 {id:'thr',nom:'L-thréonine (2S,3R)',formule_brute:'C4H9NO3',centres_CIP:[{atome:1,configuration:'R'},{atome:3,configuration:'S'}],atomes:[['C',3],['C',1],['O',1],['C',1],['N',2],['C',0],['O',0],['O',1]].map((a,i)=>({id:i,element:a[0],charge:0,hydrogenes:a[1]})),liaisons:[[0,1,1],[1,2,1],[1,3,1],[3,4,1],[3,5,1],[5,6,2],[5,7,1]].map(l=>({source:l[0],cible:l[1],ordre:l[2]}))}],
 TL=LB.filter(m=>m.representation=='Topologique'&&!['benzene','phenol'].includes(m.id)).concat(LB.filter(m=>m.representation=='Cram'),EX),TT={};TL.forEach(m=>TT[m.id]=m);
 let at=[],bd=[],nid=1,tool='el:C',sel=null,hs=[],rs=[],drag=0,tg=null,bad={};
 const snap=()=>JSON.stringify([at,bd,nid]),push=()=>{hs.push(snap());rs=[]},rest=s=>{[at,bd,nid]=JSON.parse(s)};
 b.innerHTML=`<div class="card"><select id="tg" class="b2"><option value="">Mode libre</option>${TL.map(m=>`<option value="${m.id}">Construis : ${m.nom} (${m.formule_brute})</option>`).join('')}</select><div class="row" style="margin:8px 0">${EL.map(e=>`<button class="chip" data-t="el:${e}">${e}</button>`).join('')}${[['b:1','—'],['b:2','='],['b:3','≡'],['b:w','▲ coin'],['b:h','▥ hachuré'],['f:CHO','CHO'],['f:COOH','COOH'],['r:3','△3'],['r:4','□4'],['r:5','⬠5'],['r:6','⬡6'],['r:ph','Aromatique'],['chg','± charge'],['mv','Déplacer'],['er','Gomme']].map(x=>`<button class="chip" data-t="${x[0]}">${x[1]}</button>`).join('')}</div><div class="row"><button class="b2" id="ro1">↺ Rotation</button><button class="b2" id="ro2">↻ Rotation</button><button class="b2" id="un">Annuler</button><button class="b2" id="re">Rétablir</button><button class="b2" id="cl">Tout effacer</button></div><svg id="cv" class="diagram diagram--editor" viewBox="0 0 560 340"></svg><div id="fo" class="small"></div><div class="fb" id="fb"></div><div class="row"><button class="b" id="vf">Vérifier ma réponse</button><button class="b2" id="hi">Obtenir un indice</button><button class="b2" id="co">Voir la correction</button><button class="b2" id="an">Configuration CIP de mon dessin</button></div><div id="sol"></div><p class="small">Vérification : valences, formule brute, connectivité et ordres de liaison (graphe). La configuration R/S est lue d’après les coins pleins/hachurés (règles CIP simplifiées, molécules simples) ; les doublets non liants ne sont pas encore dessinables.</p></div>`;
 const S=b.querySelector('#cv'),fb=b.querySelector('#fb'),pt=e=>{const r=S.getBoundingClientRect();return[(e.clientX-r.left)*560/r.width,(e.clientY-r.top)*340/r.height]};
 const hA=p=>at.find(a=>Math.hypot(a.x-p[0],a.y-p[1])<16),gA=i=>at.find(a=>a.i==i);
 const hB=p=>bd.find(k=>{const A=gA(k.a),B=gA(k.b),dx=B.x-A.x,dy=B.y-A.y,t=Math.max(0,Math.min(1,((p[0]-A.x)*dx+(p[1]-A.y)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(A.x+t*dx-p[0],A.y+t*dy-p[1])<7});
 const add=(el,x,y)=>{const a={i:nid++,el,x,y,q:0};at.push(a);return a},bond=(a,c,o,s)=>{const k=bd.find(k=>(k.a==a&&k.b==c)||(k.a==c&&k.b==a));if(k){k.o=o;k.s=s;k.a=a;k.b=c}else bd.push({a,b:c,o,s})};
 const draw=()=>{const M=mol(at,bd);let g='';
  bd.forEach(k=>{const A=gA(k.a),B=gA(k.b),dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,ln=(o)=>`<line x1="${A.x+nx*o}" y1="${A.y+ny*o}" x2="${B.x+nx*o}" y2="${B.y+ny*o}" stroke="var(--diagram-main)" stroke-width="2.5"/>`;
   if(k.s=='w')g+=`<polygon points="${A.x},${A.y} ${B.x+nx*6},${B.y+ny*6} ${B.x-nx*6},${B.y-ny*6}" fill="var(--diagram-main)"/>`;
   else if(k.s=='h'){for(let j=1;j<=6;j++){const t=j/6.5,w=1+j*1.4;g+=`<line x1="${A.x+dx*t-nx*w}" y1="${A.y+dy*t-ny*w}" x2="${A.x+dx*t+nx*w}" y2="${A.y+dy*t+ny*w}" stroke="var(--diagram-main)" stroke-width="2"/>`}}
   else g+=k.o==1?ln(0):k.o==2?ln(-4.5)+ln(4.5):ln(-7)+ln(0)+ln(7)});
  at.forEach(a=>{const x=M.I[a.i],h=Math.max(0,x.h),lab=a.el!='C'||a.q||!bd.some(k=>k.a==a.i||k.b==a.i);
   if(x.bad)g+=`<circle cx="${a.x}" cy="${a.y}" r="17" fill="var(--petal)" stroke="var(--bad-line)" stroke-width="2"/>`;
   if(a.i==sel)g+=`<circle cx="${a.x}" cy="${a.y}" r="15" fill="none" stroke="#FFD38A" stroke-width="3"/>`;
   if(lab){g+=`<circle cx="${a.x}" cy="${a.y}" r="10" fill="var(--diagram-bg)"/><text x="${a.x}" y="${a.y+5}" text-anchor="middle" font-size="16" font-weight="700" fill="${EC[a.el]}">${a.el}${h&&a.el!='H'?'H'+(h>1?'<tspan font-size="10" dy="3">'+h+'</tspan>':''):''}${a.q?'<tspan font-size="11" dy="-8">'+(a.q>0?'+':'−')+'</tspan>':''}</text>`}else g+=`<circle cx="${a.x}" cy="${a.y}" r="3.5" fill="var(--diagram-main)"/>`});
  S.innerHTML=g;b.querySelector('#fo').innerHTML=at.length?`Formule brute : <b>${M.f}</b>${Object.values(M.I).some(x=>x.bad)?' · <span style="color:var(--pink-ink)">valence dépassée (atomes roses)</span>':''}`:'Clique dans le cadre pour poser des atomes.';b.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x.dataset.t==tool))};
 b.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{tool=x.dataset.t;sel=null;draw()});
 S.onpointerdown=e=>{if(!e.isPrimary)return;const p=pt(e),a=hA(p),[ty,v]=tool.split(':');
  if(ty=='el'){push();if(a)a.el=v;else add(v,p[0],p[1])}
  else if(ty=='b'){push();const o=v=='2'?2:v=='3'?3:1,s=v=='w'||v=='h'?v:0;if(sel==null){sel=a?a.i:add('C',p[0],p[1]).i}else{const A=gA(sel);if(a&&a.i!=sel){bond(sel,a.i,o,s);sel=a.i}else if(!a){const n=add('C',p[0],p[1]);bond(sel,n.i,o,s);sel=n.i}else sel=null}}
  else if(ty=='f'){push();const c=add('C',p[0],p[1]),o=add('O',p[0]+40,p[1]-26);bond(c.i,o.i,2,0);if(v=='COOH'){const h=add('O',p[0]+40,p[1]+26);bond(c.i,h.i,1,0)}}
  else if(ty=='r'){push();const n=v=='ph'?6:+v,R=n==3?34:42,ids=[];for(let j=0;j<n;j++){const t=j*2*Math.PI/n-Math.PI/2;ids.push(add('C',p[0]+R*Math.cos(t),p[1]+R*Math.sin(t)).i)}ids.forEach((x,j)=>bond(x,ids[(j+1)%n],v=='ph'&&j%2==0?2:1,0))}
  else if(ty=='chg'){if(a){push();a.q=a.q==0?1:a.q==1?-1:0}}
  else if(ty=='mv'){if(a){push();drag=a.i}}
  else if(ty=='er'){if(a){push();at=at.filter(x=>x!=a);bd=bd.filter(k=>k.a!=a.i&&k.b!=a.i)}else{const k=hB(p);if(k){push();bd=bd.filter(x=>x!=k)}}}
  draw()};
 S.onpointermove=e=>{if(drag&&e.isPrimary){const p=pt(e),a=gA(drag);a.x=p[0];a.y=p[1];draw()}};
 S.onpointerup=S.onpointercancel=S.onpointerleave=()=>drag=0;
 const rot=d=>{if(!at.length){toast('Ajoute d’abord des atomes à faire pivoter.');return}push();const cx=at.reduce((s,a)=>s+a.x,0)/at.length,cy=at.reduce((s,a)=>s+a.y,0)/at.length,c=Math.cos(d),s=Math.sin(d);at.forEach(a=>{const x=a.x-cx,y=a.y-cy;a.x=cx+x*c-y*s;a.y=cy+x*s+y*c});draw()};
 b.querySelector('#ro1').onclick=()=>rot(-Math.PI/12);b.querySelector('#ro2').onclick=()=>rot(Math.PI/12);
 b.querySelector('#un').onclick=()=>{if(hs.length){rs.push(snap());rest(hs.pop());sel=null;draw()}else toast('Rien à annuler.')};b.querySelector('#re').onclick=()=>{if(rs.length){hs.push(snap());rest(rs.pop());draw()}else toast('Rien à rétablir.')};
 b.querySelector('#cl').onclick=()=>{if(!at.length){toast('Le cadre est déjà vide.');return}push();at=[];bd=[];sel=null;draw()};
 b.querySelector('#tg').onchange=e=>{tg=TT[e.target.value];fb.textContent=tg?'Consigne : construis '+tg.nom+' ('+tg.formule_brute+').':'';b.querySelector('#sol').innerHTML=''};
 b.querySelector('#hi').onclick=()=>{if(!tg){fb.textContent='Choisis une consigne pour obtenir un indice.';return}const d=tg.liaisons.filter(l=>l.ordre>1).length,n=tg.atomes.length;fb.textContent=`Indice : ${n} atome(s) autre(s) que H, formule brute ${tg.formule_brute}, ${d} liaison(s) multiple(s).`};
 b.querySelector('#co').onclick=()=>{if(!tg){toast('Choisis d’abord une consigne « Construis : … ».');return}b.querySelector('#sol').innerHTML=tg.svg?sv(tg):'<p class="small">Structure attendue : '+tg.nom+' ('+tg.formule_brute+')</p>'};
 b.querySelector('#vf').onclick=()=>{if(!tg){fb.textContent='Choisis une consigne pour faire corriger ta molécule (le mode libre calcule seulement la formule et les valences).';return}
  const M=mol(at,bd);if(!at.length){fb.textContent='Construis d’abord ta molécule.';return}
  if(Object.values(M.I).some(x=>x.bad)){fb.className='fb ko';fb.textContent='Incorrect : valence dépassée sur les atomes en rose (trop de liaisons pour cet élément).';rec('rp',0);return}
  if(M.comp>1){fb.textContent='Partiellement correct : la molécule n’est pas connexe, il manque une liaison entre deux parties.';rec('rp',0);return}
  if(M.f!=tg.formule_brute){const a=cnt(M.f),t=cnt(tg.formule_brute),d=uq(Object.keys(a).concat(Object.keys(t))).filter(x=>(a[x]||0)!=(t[x]||0)).map(x=>`${x} : ${a[x]||0} au lieu de ${t[x]||0}`).join(', ');fb.textContent=`Incorrect : formule obtenue ${M.f}, attendue ${tg.formule_brute} (${d}).`;rec('rp',0);return}
  const mp=iso(M.g,jgraph(tg));if(mp){for(const c of tg.centres_CIP||[]){const r=cipLabel(at,bd,M,M.hv[mp.indexOf(c.atome)].i);if(r.e=='amb'){fb.textContent='Constitution correcte, mais la configuration ne peut pas être lue : ajoute un coin plein ou hachuré sur le centre stéréogène.';rec('rp',0);return}if(r.c!=c.configuration){fb.textContent=`Constitution correcte, mais configuration inversée : tu as dessiné ${r.c||'?'} au lieu de ${c.configuration} (${tg.centres_CIP.length>1?'énantiomère ou diastéréoisomère':'énantiomère'} de la cible).`;rec('rp',0);return}}fb.textContent='✓ Bonne réponse ! Structure'+((tg.centres_CIP||[]).length?' et configuration':'')+' équivalentes à '+tg.nom+' (acceptées quelle que soit l’orientation du dessin).';rec('rp',1)}
  else{fb.textContent='Partiellement correct : la formule brute est bonne, mais l’enchaînement ou les liaisons multiples ne correspondent pas (isomère). Vérifie la position de la fonction.';rec('rp',0)}};
 b.querySelector('#an').onclick=()=>{const M=mol(at,bd),o=[];at.forEach((a,i)=>{if(a.el=='H')return;const r=cipLabel(at,bd,M,a.i);if(r.c)o.push(`${a.el}${i+1} : ${r.c}`);else if(r.e=='amb')o.push(`${a.el}${i+1} : ajoute un coin plein ou hachuré`)});fb.textContent=o.length?'Centres stéréogènes : '+o.join(' ; '):'Aucun centre stéréogène lisible dans ce dessin.'};
 draw()}
function rpMod(){A.innerHTML=`<div class="cat"><h3 style="background:var(--petal)">Chimie · Représentations</h3></div><nav id="sn"></nav><div id="bx"></div>`;tabs({'Bibliothèque':rpLib,'Exercices':rpEx,'Conversion':rpConv,'Newman':rpNew,'Modèles 3D':rp3d,'Atelier':rpEd},document.getElementById('sn'),document.getElementById('bx'))}
V.rp=rpMod;NV.rp='Représentations';

// ===== Exercices acides aminés : chaîne R à retrouver, charge selon le pH =====
const gCh=()=>{for(let k=0;k<80;k++){const a=pick(AA.filter(x=>x.a!='P')),pH=pick([1,3,5,7,9,11,13]),q=chg(a.a,pH),r=Math.round(q);if(Math.abs(q-r)<.22){const f=v=>(v>0?'+':v<0?'−':'')+Math.abs(v);return{t:`<div class="aa">${aaSvg(aaSpec(a,pH))}</div><p class="q">À pH ${pH}, quelle est la charge nette de ${a.n.toLowerCase()} ?</p>`,o:['−2','−1','0','+1','+2'],a:f(r),e:`pKa de manuel (approximatifs) : charge ≈ ${q.toFixed(2)}, soit ${f(r)}. pI ≈ ${pIof(a.a).toFixed(2)}.`,h:'Un groupe est protoné quand le pH est inférieur à son pKa ; additionne les charges.'}}}return gAA()};
function aaChain(b){const a=pick(AA.filter(x=>x.a!='P')),cs=sh([a,...sh(AA.filter(x=>x!==a&&x.a!='P')).slice(0,3)]);let put=null,sel=null,res=null,msg='';
 const sk=()=>{const sp=aaSpec(put?AA.find(x=>x.a==put):a,null);if(!put)sp.rows=[];let s=aaSvg(sp);if(!put)s=s.replace('</svg>',`<g data-z="1" style="cursor:pointer"><rect x="84" y="92" width="62" height="48" rx="8" fill="var(--diagram-bg)" fill-opacity=".01" stroke="var(--diagram-guide)" stroke-width="2.5" stroke-dasharray="6 4"/></g></svg>`);return s};
 const draw=()=>{b.innerHTML=`<div class="card ${res===true?'ok':res===false?'ko':''}"><p class="q">Retrouve la chaîne latérale de ${a.n.toLowerCase()}</p><div class="small">Clique une chaîne puis la zone en pointillés sous le carbone α, ou glisse-la.</div><div class="aa" id="sk" style="max-width:260px;margin:auto">${sk()}</div><div class="gl" style="margin:8px 0">${cs.map(x=>`<button class="op ${sel==x.a?'sel':''}" draggable="true" data-c="${x.a}"><div class="aa" style="max-width:150px;margin-inline:auto">${aaSvg(aaSpec(x)).replace(/viewBox="0 0 260 (\d+)"/,(m,h)=>`viewBox="${x.a=='H'?15:30} 84 200 ${h-84}"`)}</div></button>`).join('')}</div><div class="fb">${msg}</div><div class="row"><button class="b" id="vf">Vérifier ma réponse</button><button class="b2" id="hi">Obtenir un indice</button><button class="b2" id="rt">Réessayer</button><button class="b2" id="co">Voir la correction</button><button class="b" id="nx">Question suivante</button></div></div>`;
  b.querySelectorAll('[data-c]').forEach(e=>{e.onclick=()=>{sel=e.dataset.c;if(!res)draw()};e.ondragstart=ev=>ev.dataTransfer.setData('t',e.dataset.c)});
  const z=b.querySelector('g[data-z]');if(z){z.onclick=()=>{if(sel&&res==null){put=sel;sel=null;draw()}};z.ondragover=ev=>ev.preventDefault();z.ondrop=ev=>{ev.preventDefault();put=ev.dataTransfer.getData('t');draw()}}
  b.querySelector('#sk').onclick=e=>{if(put&&res==null&&!e.target.closest('g[data-z]')){put=null;draw()}};
  b.querySelector('#rt').onclick=()=>{if(!put)toast('Rien à réessayer : aucune chaîne placée.');put=null;sel=null;res=null;msg='';draw()};b.querySelector('#nx').onclick=()=>aaChain(b);
  b.querySelector('#hi').onclick=()=>{msg=`Indice : famille « ${a.c} ».`;draw()};
  b.querySelector('#co').onclick=()=>{put=a.a;res=null;msg='Correction : '+a.r;draw()};
  b.querySelector('#vf').onclick=()=>{if(!put){msg='Place d’abord une chaîne sur le carbone α.';draw();return}const ok=put==a.a;res=ok;msg=ok?`✓ Bonne réponse ! Chaîne R de ${a.n.toLowerCase()} : ${a.r}.`:`Pas tout à fait : cette chaîne est celle de ${AA.find(x=>x.a==put).n.toLowerCase()}. Réessaie ou demande un indice.`;rec('aa',ok);draw()}};draw()}
// ===== Compte local, planning de connexion, notes =====
const LS=reviewProgress;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dstr=reviewProgress.dateKey;
const MN={aa:'Acides aminés',gly:'Glycolyse',rs:'Stéréochimie R/S',rp:'Représentations'},MS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
function streak(){const D=new Set(LS.get('rev_days',[]));let d=new Date(),n=0;if(!D.has(dstr(d)))d.setDate(d.getDate()-1);while(D.has(dstr(d))){n++;d.setDate(d.getDate()-1)}return n}
function cal(el,y,m){const D=new Set(LS.get('rev_days',[])),H=new Set(LS.get('rev_hist',[]).map(x=>x.d)),off=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate();let c=['Lun.','Mar.','Mer.','Jeu.','Ven.','Sam.','Dim.'].map(x=>`<b>${x}</b>`).join('');for(let i=0;i<off;i++)c+='<span></span>';
 for(let d=1;d<=n;d++){const k=y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');c+=`<span class="cd${D.has(k)?' on':''}${k==dstr()?' td':''}">${d}${H.has(k)?'<i></i>':''}</span>`}
 el.innerHTML=`<div class="row" style="justify-content:space-between;align-items:center"><button class="b2" id="pm" aria-label="Mois précédent">‹</button><b>${MS[m]} ${y}</b><button class="b2" id="nm" aria-label="Mois suivant">›</button></div><div class="cg">${c}</div><p class="small">Cercle bleu nuit = jour de connexion · point mauve = exercices faits ce jour-là.</p>`;
 el.querySelector('#pm').onclick=()=>cal(el,m?y:y-1,m?m-1:11);el.querySelector('#nm').onclick=()=>cal(el,m<11?y:y+1,m<11?m+1:0)}
function toast(m){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=m;t.style.display='block';clearTimeout(t._h);t._h=setTimeout(()=>{t.style.display='none'},2600)}
function cpAct(a){try{if(a=='lo'){LS.endSession();later('Tu es déconnecté(e).','home')}
 else if(a=='er'){document.getElementById('ec').innerHTML='<div class="card" style="border-color:#f28fb5"><p class="q">Tout effacer ?</p><p class="small">Cela supprime les jours de connexion, les notes, la progression et le profil de cet appareil.</p><div class="row"><button class="b" onclick="cpAct(\'ey\')">Oui, tout effacer</button><button class="b2" onclick="cpAct(\'en\')">Annuler</button></div></div>'}
 else if(a=='en')document.getElementById('ec').innerHTML=''
 else if(a=='ey'){['rev_days','rev_hist','rev','rev_prof'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});P={};LS.endSession();later('Suivi effacé.','home')}}catch(e){toast('Erreur : '+e.message)}}
const b64=u=>btoa(String.fromCharCode(...u)),unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function hashPw(pw,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);return b64(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:150000,hash:'SHA-256'},k,256)))}
async function setPw(a,b){if(!(window.crypto&&crypto.subtle))return{e:'Ton navigateur ne permet pas la protection par mot de passe ici.'};if(a.length<8)return{e:'Le mot de passe doit contenir au moins 8 caractères.'};if(a!==b)return{e:'Les deux mots de passe sont différents.'};const s=crypto.getRandomValues(new Uint8Array(16));return{s:b64(s),h:await hashPw(a,s)}}
const rememberSession=`<label class="remember-session"><input type="checkbox" id="remember-session" checked><span>Rester connecté(e)</span></label>`;
function finishSignIn(remember,feedback){if(LS.startSession(remember))cpMod();else feedback.textContent='Connexion impossible dans ce navigateur.'}
function cpMod(){const pr=LS.get('rev_prof',null);
 if(!pr){A.innerHTML=`<div class="cat"><h3 style="background:var(--account-soft);color:var(--account-ink)">Mon compte</h3></div><div class="card"><p class="q">Crée ton profil de révision</p><p class="small">Ton suivi (jours de connexion, notes) est enregistré <b>sur cet appareil</b>, dans ce navigateur. Le mot de passe verrouille l’accès à ce profil <b>sur cet appareil</b> ; il n’est jamais enregistré en clair. Il n’y a ni e-mail de confirmation ni récupération par e-mail (aucun serveur) : en cas d’oubli, il faudra réinitialiser le profil. L’e-mail sert d’étiquette. Si tu changes d’appareil, ton suivi ne te suit pas.</p><input id="pn" class="in" placeholder="Pseudo" maxlength="30"><input id="em" class="in" type="email" placeholder="E-mail (facultatif)" maxlength="80"><input id="pw" class="in" type="password" placeholder="Mot de passe (8 caractères minimum)" autocomplete="new-password"><input id="pw2" class="in" type="password" placeholder="Confirme le mot de passe" autocomplete="new-password">${rememberSession}<button class="b acc" id="ok">Créer mon profil</button><div class="fb" id="fb"></div></div>`;
  document.getElementById('ok').onclick=async()=>{const n=document.getElementById('pn').value.trim(),e=document.getElementById('em').value.trim(),fb=document.getElementById('fb'),remember=document.getElementById('remember-session').checked;if(!n){fb.textContent='Choisis un pseudo.';return}if(e&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){fb.textContent='Cet e-mail ne semble pas valide.';return}const r=await setPw(document.getElementById('pw').value,document.getElementById('pw2').value);if(r.e){fb.textContent=r.e;return}LS.set('rev_prof',{n,e,t:dstr(),s:r.s,h:r.h});finishSignIn(remember,fb)};return}
 const HD2=`<div class="cat"><h3 style="background:var(--account-soft);color:var(--account-ink)">Mon compte</h3></div>`,ALL=['rev_days','rev_hist','rev','rev_prof'];
 if(!pr.h){A.innerHTML=HD2+`<div class="card"><p class="q">Protège ton profil</p><p class="small">Choisis un mot de passe pour ${esc(pr.n)} (8 caractères minimum).</p><input id="pw" class="in" type="password" placeholder="Mot de passe" autocomplete="new-password"><input id="pw2" class="in" type="password" placeholder="Confirme le mot de passe" autocomplete="new-password">${rememberSession}<button class="b acc" id="ok">Enregistrer</button><div class="fb" id="fb"></div></div>`;document.getElementById('ok').onclick=async()=>{const fb=document.getElementById('fb'),remember=document.getElementById('remember-session').checked;const r=await setPw(document.getElementById('pw').value,document.getElementById('pw2').value);if(r.e){fb.textContent=r.e;return}LS.set('rev_prof',{...pr,s:r.s,h:r.h});finishSignIn(remember,fb)};return}
 if(!LS.signedIn()){A.innerHTML=HD2+`<div class="card"><p class="q">Connexion</p><p class="small">Profil : <b translate="no">${esc(pr.n)}</b></p><input id="pw" class="in" type="password" placeholder="Mot de passe" autocomplete="current-password">${rememberSession}<button class="b acc" id="ok">Se connecter</button><div class="fb" id="fb"></div><button class="b2" id="fg">Mot de passe oublié ?</button><div id="rz"></div></div>`;
  const go2=async()=>{const fb=document.getElementById('fb'),remember=document.getElementById('remember-session').checked;fb.textContent='Vérification…';try{if(await hashPw(document.getElementById('pw').value,unb64(pr.s))===pr.h)finishSignIn(remember,fb);else fb.textContent='Mot de passe incorrect.'}catch(e){fb.textContent='Connexion impossible dans ce navigateur.'}};
  document.getElementById('ok').onclick=go2;document.getElementById('pw').onkeydown=e=>{if(e.key=='Enter')go2()};
  document.getElementById('fg').onclick=()=>{document.getElementById('rz').innerHTML='<p class="small">Il n’est pas possible d’envoyer un e-mail de récupération (aucun serveur). Tu peux seulement réinitialiser ton profil : cela efface le suivi enregistré sur cet appareil.</p><button class="b2" id="rr">Réinitialiser mon profil</button>';let a=0;document.getElementById('rr').onclick=ev=>{if(!a){a=1;ev.target.textContent='Confirmer : tout effacer';return}ALL.forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});P={};LS.endSession();cpMod()}};return}
 const H=LS.get('rev_hist',[]),D=LS.get('rev_days',[]),by={};H.forEach(x=>{(by[x.m]=by[x.m]||{o:0,t:0}).t++;by[x.m].o+=x.ok});const all=H.length?H.reduce((s,x)=>s+x.ok,0)/H.length:null,nt=v=>(v*20).toFixed(1).replace('.',',');
 const days={};H.forEach(x=>{(days[x.d]=days[x.d]||{o:0,t:0}).t++;days[x.d].o+=x.ok});const ks=Object.keys(days).sort().slice(-14);
 A.innerHTML=`<div class="cat"><h3 style="background:var(--account-soft);color:var(--account-ink)">Mon compte</h3></div>
 <div class="card"><p class="q">Bonjour ${esc(pr.n)} !</p><div class="small">${pr.e?esc(pr.e)+' · ':''}profil créé le ${esc(pr.t)} · données stockées sur cet appareil</div>
 <div class="row" style="margin-top:8px"><span class="hl">${D.length} jour(s) de connexion</span><span class="hl">Série en cours : ${streak()} jour(s)</span><span class="hl">${H.length} exercice(s) notés</span></div></div>
 <div class="card"><p class="q">Planning de connexion</p><div id="ca"></div></div>
 <div class="card"><p class="q">Mes notes</p>${all==null?'<p class="small">Fais quelques exercices : tes notes apparaîtront ici.</p>':`<p>Note générale : <span class="hl"><b>${nt(all)} / 20</b></span> (${Math.round(all*100)} % de réussite)</p>`+Object.keys(MN).filter(k=>by[k]).map(k=>`<div>${MN[k]} : <b>${nt(by[k].o/by[k].t)} / 20</b> · ${by[k].o}/${by[k].t} réussis<div class="bar"><i style="width:${Math.round(by[k].o/by[k].t*100)}%;background:#8C9BD0"></i></div></div>`).join('')}
 ${ks.length?`<p class="q" style="margin-top:14px">Évolution (14 derniers jours d’activité)</p><div class="ev">${ks.map(k=>`<div title="${k}"><i style="height:${Math.max(6,Math.round(days[k].o/days[k].t*80))}px"></i><span>${k.slice(8)}</span></div>`).join('')}</div>`:''}
 ${H.length?`<p class="q" style="margin-top:14px">Derniers résultats</p><div class="small">${H.slice(-10).reverse().map(x=>`${esc(x.d)} · ${MN[x.m]||esc(x.m)} · ${x.ok?'✓ réussi':'✗ à revoir'}`).join('<br>')}</div>`:''}</div>
 <div class="row"><button class="b2" id="lo" onclick="cpAct('lo')">Se déconnecter</button><button class="b2" id="er" onclick="cpAct('er')">Effacer mon suivi</button></div><div id="ec"></div>`;
 try{const n=new Date();cal(document.getElementById('ca'),n.getFullYear(),n.getMonth())}catch(e){document.getElementById('ca').textContent='Planning indisponible.'}
 
}
V.cp=cpMod;NV.cp='Mon compte';

V[VIEW]();try{const t=sessionStorage.getItem('rev_toast');if(t){sessionStorage.removeItem('rev_toast');toast(t)}}catch(e){}
if(VIEW==='cp'){
 window.addEventListener('pageshow',event=>{if(event.persisted)cpMod()});
 window.addEventListener('storage',event=>{if(event.key==='rev_ses'||event.key==='rev_prof'||event.key===null)cpMod()});
}
if(VIEW==='home'){
 const refresh=()=>{P=reviewProgress.get('rev',{});home()};
 window.addEventListener('pageshow',event=>{if(event.persisted)refresh()});
 window.addEventListener('storage',event=>{if(event.key==='rev'||event.key===null)refresh()});
}
