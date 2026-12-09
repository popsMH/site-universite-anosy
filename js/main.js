/* Comportement du site : menu mobile, formations, centre de documents, liste de pièces, équipe. */
{
const top_=document.querySelector(".top"),bg=document.getElementById("burger");
bg.addEventListener("click",()=>{const o=top_.classList.toggle("open");bg.setAttribute("aria-expanded",o)});
document.getElementById("nav").addEventListener("click",e=>{if(e.target.closest("a")){top_.classList.remove("open");bg.setAttribute("aria-expanded","false")}});
const $=id=>document.getElementById(id);

$("domains").innerHTML=DOM.map(d=>`<div class="dom"><div><span class="code">Domaine ${d.c}</span><h3>${d.n}</h3></div><div class="ments">${d.m.map(m=>`<article class="ment"><span class="tag ${m.l==="M"?"m":""}">${m.l==="M"?"Master":"Licence"}</span>${m.pend?' <span class="tag p">En demande d\'habilitation</span>':""}<h4>${m.t}</h4><ul>${m.p.map(x=>`<li>${x}</li>`).join("")}</ul></article>`).join("")}</div></div>`).join("");

const TYPES=["Tous","Avis","Formulaire","Dossier","Programme","Annales","Règlement"];
let type="Tous";

$("fMention").innerHTML=`<option value="">Toutes les filières</option>`+DOM.map(d=>`<optgroup label="${d.n}">${d.m.map(m=>`<option value="${m.id}">${label(m)}</option>`).join("")}</optgroup>`).join("");
const tb=$("fType");
tb.innerHTML=TYPES.map(t=>`<button type="button" class="chip" aria-pressed="${t===type}" data-t="${t}">${t}</button>`).join("");

function render(){
  const f=$("fMention").value,q=fold($("fQ").value.trim());
  const list=DOCS.map((d,i)=>({...d,i})).filter(d=>(!f||d.f==="*"||d.f===f)&&(type==="Tous"||d.k===type)&&(!q||fold(d.t+" "+d.k).includes(q)));
  $("dCount").textContent=list.length+(list.length>1?" documents":" document");
  $("docs").innerHTML=list.length?list.map(d=>`<div class="doc"><div class="ico ${d.fmt==="DOCX"?"doc_":""}">${d.fmt}</div><div><h4>${d.t}</h4><div class="meta">${d.k} · ${d.fmt}, ${d.s}${d.f==="*"?" · toutes filières":""}</div></div><div class="acts"><button type="button" data-v="${d.i}">Consulter</button><button type="button" class="dl" data-d="${d.i}">Télécharger</button></div></div>`).join(""):`<div class="empty">Aucun document ne correspond. Essayez une autre filière ou un autre type.</div>`;
  try{localStorage.setItem("ua-f",f)}catch(e){}
}
tb.addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;type=b.dataset.t;tb.querySelectorAll(".chip").forEach(c=>c.setAttribute("aria-pressed",c===b));render()});
$("fMention").addEventListener("change",render);
$("fQ").addEventListener("input",render);

let tt;
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),3200)}
function dl(d){const a=document.createElement("a");a.href=d.file;a.download="";document.body.appendChild(a);a.click();a.remove()}

function body(d){
  const m=ALL.find(x=>x.id===d.f);
  const head=`<div class="lh"><img src="img/logo.png" alt=""><div><b>UNIVERSITÉ D'ANÔSY</b><br>Ampamakiambato, Taolagnaro · BP 614</div></div><h3>${d.t}</h3>`;
  if(d.t.startsWith("Liste des pièces"))return head+`<ol>${PIECES.map(p=>`<li>${p}</li>`).join("")}</ol><p>Le dossier complet est à déposer au service de la scolarité.</p>`;
  if(d.k==="Avis")return head+`<p>Le Président de l'Université d'Anôsy porte à la connaissance du public qu'un concours d'entrée en première année est ouvert pour l'année universitaire 2026-2027 dans les mentions suivantes :</p><ul>${ALL.filter(x=>x.l==="L").map(x=>`<li>${x.t}</li>`).join("")}</ul><p>Les dates de dépôt des dossiers et des épreuves seront précisées dans l'avis officiel.</p>`;
  if(d.k==="Programme"&&m)return head+`<p><b>Mention :</b> ${label(m)}</p><p><b>Parcours :</b> ${m.p.join(", ")}</p><p><b>Épreuves :</b></p><ul>${PROG[m.id].map(x=>`<li>${x}</li>`).join("")}</ul>`;
  if(d.k==="Formulaire")return head+`<p>Nom et prénoms : ……………………………………</p><p>Date et lieu de naissance : ……………………………</p><p>Mention choisie : ……………………………………</p><p>Parcours souhaité : …………………………………</p><p>Série et année du Bac : ………………………………</p><p>Téléphone : …………………… E-mail : ……………………</p><p style="text-align:right">Signature du candidat</p>`;
  return head+`<p>Aperçu du document. Le fichier définitif sera fourni par le service de la scolarité.</p>`;
}
const dlg=$("dlg");let cur=null;
$("docs").addEventListener("click",e=>{
  const v=e.target.closest("[data-v]"),g=e.target.closest("[data-d]");
  if(v){cur=DOCS[+v.dataset.v];$("dlgT").textContent=cur.t;$("dlgBody").innerHTML=body(cur)+`<p style="font-size:13px;color:#4a5570;margin-top:18px"><i>Aperçu provisoire, à valider par la scolarité.</i></p>`;if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","")}
  if(g)dl(DOCS[+g.dataset.d]);
});
$("dlgX").addEventListener("click",()=>dlg.close());
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
$("dlgDl").addEventListener("click",()=>{if(cur)dl(cur)});

let done=[];try{done=JSON.parse(localStorage.getItem("ua-chk")||"[]")}catch(e){}
function rChk(){
  $("chkList").innerHTML=PIECES.map((p,i)=>`<li><label><input type="checkbox" id="pc${i}" data-i="${i}" ${done.includes(i)?"checked":""}><span>${p}</span></label></li>`).join("");
  const n=done.length;$("chkBar").style.width=(n/PIECES.length*100)+"%";
  $("chkTxt").textContent=n===PIECES.length?"Dossier complet, vous pouvez le déposer.":`${n} pièce${n>1?"s":""} prête${n>1?"s":""} sur ${PIECES.length}`;
  try{localStorage.setItem("ua-chk",JSON.stringify(done))}catch(e){}
}
$("chkList").addEventListener("change",e=>{const i=+e.target.dataset.i;done=e.target.checked?[...new Set([...done,i])]:done.filter(x=>x!==i);rChk()});
$("chkReset").addEventListener("click",()=>{done=[];rChk()});
$("chkCopy").addEventListener("click",async()=>{const txt="Pièces à fournir (Université d'Anôsy) :\n"+PIECES.map((p,i)=>(done.includes(i)?"[x] ":"[ ] ")+p).join("\n");try{await navigator.clipboard.writeText(txt);toast("Liste copiée.")}catch(e){toast("Copie impossible dans ce navigateur.")}});

$("gov").innerHTML=GOV.map(([g,ps])=>`<h3 class="gtitle">${g}</h3>`+ps.map(([n,r])=>`<div class="person"><b>${n}</b><span>${r}</span></div>`).join("")).join("");

let f0="";try{f0=localStorage.getItem("ua-f")||""}catch(e){}
if(ALL.some(m=>m.id===f0))$("fMention").value=f0;
render();rChk();
}
