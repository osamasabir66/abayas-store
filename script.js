const PHONE="923452604989";
let uid=0;
/* Draws an illustrated abaya figure. Pass color and options. */
function fig(c,o={}){
 const id="g"+(++uid),trim=o.trim||"#8A6A4F";
 const dots=[...Array(10)].map((_,k)=>`<circle cx="${42+k*13.5}" cy="327" r="2" fill="${trim}"/>`).join("");
 return `<svg class="fg" viewBox="0 0 200 360" aria-hidden="true"><defs>
 <linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".3" stop-color="#fff" stop-opacity=".12"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient></defs>
 <ellipse cx="100" cy="352" rx="76" ry="6" fill="#000" opacity=".22"/>
 <path d="M72 100C60 106 50 120 46 150L28 330C28 340 40 346 60 348H140C160 346 172 340 172 330L154 150C150 120 140 106 128 100C118 108 82 108 72 100Z" fill="${c}"/>
 <path d="M60 112C44 130 30 190 18 262C30 274 44 274 52 266C58 210 66 160 78 124Z" fill="${c}"/><path d="M140 112C156 130 170 190 182 262C170 274 156 274 148 266C142 210 134 160 122 124Z" fill="${c}"/>
 <path d="M72 100C60 106 50 120 46 150L28 330C28 340 40 346 60 348H140C160 346 172 340 172 330L154 150C150 120 140 106 128 100C118 108 82 108 72 100Z" fill="url(#${id})"/>
 <path d="M84 150C76 220 62 290 52 346M116 150C124 220 138 290 148 346" stroke="#fff" stroke-opacity=".14" stroke-width="2" fill="none"/>
 <path d="M92 130C90 220 80 300 74 346M108 130C110 220 120 300 126 346" stroke="#000" stroke-opacity=".16" stroke-width="2" fill="none"/>
 ${o.open?`<path d="M100 112L95 348H105Z" fill="#000" opacity=".4"/>`:""}
 ${o.belt?`<path d="M60 172H140L142 186H58Z" fill="${trim}"/><rect x="92" y="171" width="16" height="16" rx="3" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>`:""}
 ${o.trim?`<path d="M29 316H171L172 332C172 341 160 346 140 348H60C40 346 28 341 28 332Z" fill="${trim}" opacity=".95"/>${dots.replace(/fill="[^"]+"/g,'fill="'+c+'"')}<path d="M19 252L51 262M181 252L149 262" stroke="${trim}" stroke-width="7" stroke-linecap="round"/>`:""}
 <path d="M100 16C77 16 64 36 67 60C61 72 57 90 60 112H140C143 90 139 72 133 60C136 36 123 16 100 16Z" fill="${o.hijab||c}"/>
 <path d="M100 16C77 16 64 36 67 60C61 72 57 90 60 112H140C143 90 139 72 133 60C136 36 123 16 100 16Z" fill="url(#${id})"/>
 <ellipse cx="100" cy="54" rx="13" ry="17" fill="#E3C3A8"/><path d="M85 48C92 38 108 38 115 48C112 40 88 40 85 48Z" fill="${o.hijab||c}"/>
 </svg>`}
const P=[
{n:"Aira Nida Abaya",s:"Closed front, nida",c:"Abayas",p:65,o:79,col:"#D8B4AE",t:"Bestseller",f:{belt:1,trim:"#8A6A4F"}},
{n:"Zarina Open Abaya",s:"Crepe, open front",c:"Abayas",p:79,col:"#BFAE9B",f:{open:1,belt:1,trim:"#8A6A4F"}},
{n:"Sahar Butterfly Abaya",s:"Wide flowing sleeves",c:"Abayas",p:72,col:"#CFC3B4",f:{}},
{n:"Royal Pearl Abaya",s:"Satin crepe, gold trim",c:"Abayas",p:115,col:"#9FB3C8",t:"New",f:{trim:"#8A6A4F"}},
{n:"Safiyyah Jilbab Dress",s:"Everyday jilbab",c:"Jilbabs",p:59,col:"#A9BFB2",f:{belt:1,trim:"#8A6A4F"}},
{n:"Blossom Zip-up Jilbab",s:"Two piece set",c:"Jilbabs",p:89,col:"#B7B3D3",t:"New",f:{trim:"#8A6A4F"}},
{n:"Zahra Embroidered Kaftan",s:"Layered, embroidered",c:"Kaftans",p:125,col:"#E3CDB4",f:{trim:"#5C4A3F",belt:1}},
{n:"Layla Bell-sleeve Kaftan",s:"Luxury embroidery",c:"Kaftans",p:159,o:179,col:"#C7A0B0",f:{trim:"#8A6A4F"}},
{n:"Jersey Hijab, 2 piece",s:"Soft stretch jersey",c:"Hijabs",p:15,col:"#D9C7B5",f:{trim:null}}
];
const S=["S","M","L","XL","2XL","3XL"],fmt=n=>"$"+n.toLocaleString("en-US");
const bgc=c=>`style="--c:${c}"`;
const archHTML=(col,f,extra="")=>`<div class="arch pat" ${bgc(col)}>${extra}${fig(col,f)}</div>`;
document.getElementById("heroArt").innerHTML=archHTML("#CFC3B4",{belt:1,trim:"#8A6A4F"})+archHTML("#D8B4AE",{belt:1,trim:"#8A6A4F"})+archHTML("#A9BFB2",{open:1,trim:"#8A6A4F"});
document.getElementById("storyArt").innerHTML=archHTML("#E3CDB4",{trim:"#5C4A3F"})+archHTML("#C7A0B0",{trim:"#8A6A4F"});
document.getElementById("cats").innerHTML=[["Abayas","#D8B4AE",{belt:1,trim:"#8A6A4F"}],["Jilbabs","#A9BFB2",{trim:"#8A6A4F"}],["Kaftans","#E3CDB4",{trim:"#5C4A3F"}],["Hijabs","#D9C7B5",{}]].map(([n,c,f])=>`<button class="cat" data-go="${n}">${archHTML(c,f)}<span>${n}</span></button>`).join("");
document.getElementById("promoArt").innerHTML=archHTML("#E3CDB4",{trim:"#8A6A4F",belt:1})+archHTML("#C7A0B0",{trim:"#8A6A4F"});
const mt=document.querySelector(".mt");mt.innerHTML+=mt.innerHTML;
let cat="all",cart=[],wish=new Set(),query="";
const tabs=document.getElementById("tabs"),grid=document.getElementById("grid");
["all","Abayas","Jilbabs","Kaftans","Hijabs"].forEach(c=>{const b=document.createElement("button");b.textContent=c==="all"?"All":c;b.dataset.c=c;b.onclick=()=>setCat(c);tabs.appendChild(b)});
function setCat(c){cat=c;query="";const q0=document.getElementById("q");if(q0)q0.value="";[...tabs.children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.c===c));draw()}
function draw(){
 grid.innerHTML=P.map((x,i)=>({x,i})).filter(o=>(cat==="all"||o.x.c===cat)&&(!query||(o.x.n+" "+o.x.s+" "+o.x.c).toLowerCase().includes(query))).map(({x,i})=>`<article class="card"><div class="arch pat" ${bgc(x.col)}>${x.t?`<span class="tag">${x.t}</span>`:""}${x.img?`<img src="${x.img}" alt="${x.n}">`:fig(x.col,x.f)}<button class="heart" data-h="${i}" aria-pressed="${wish.has(i)}" aria-label="Save to wishlist"><svg class="i"><use href="#heart"/></svg></button></div>
 <h3>${x.n}</h3><div class="sub">${x.s}</div><div class="pr">${fmt(x.p)}${x.o?`<s>${fmt(x.o)}</s>`:""}</div>
 ${x.c==="Hijabs"?"":`<div class="sizes">${S.map((s,k)=>`<button aria-pressed="${k===2}" data-s="${s}">${s}</button>`).join("")}</div>`}
 <button class="add" data-i="${i}"><svg class="i"><use href="#bag"/></svg>Add to cart</button></article>`).join("")||'<p class="none">No items match your search. Try "abaya" or "kaftan".</p>';
}
grid.addEventListener("click",e=>{
 const sb=e.target.closest(".sizes button");
 if(sb){sb.parentNode.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b===sb));return}
 const h=e.target.closest(".heart");
 if(h){const i=+h.dataset.h;wish.has(i)?wish.delete(i):wish.add(i);h.setAttribute("aria-pressed",wish.has(i));wupd();return}
 const a=e.target.closest(".add");
 if(a){const i=+a.dataset.i,pr=a.previousElementSibling,sz=pr&&pr.classList.contains("sizes")?pr.querySelector('[aria-pressed="true"]').dataset.s:"One size";
  const f=cart.find(l=>l.i===i&&l.s===sz);f?f.q++:cart.push({i,s:sz,q:1});upd();open(true)}
});
function upd(){
 document.getElementById("cnt").textContent=cart.reduce((a,l)=>a+l.q,0);
 document.getElementById("lines").innerHTML=cart.length?cart.map((l,k)=>{const x=P[l.i];return `<div class="ln"><div class="sw arch" ${bgc(x.col)}>${fig(x.col,x.f)}</div><div class="t"><div>${x.n}</div><small>Size ${l.s} · ${fmt(x.p)}</small><div class="q" style="margin-top:8px"><button data-k="${k}" data-d="-1" aria-label="Fewer">−</button><span style="margin:0 10px">${l.q}</span><button data-k="${k}" data-d="1" aria-label="More">+</button></div></div><b>${fmt(x.p*l.q)}</b></div>`}).join(""):'<div class="empty">Your cart is empty.<br>Pick an abaya and a size to start.</div>';
 const t=cart.reduce((a,l)=>a+P[l.i].p*l.q,0);document.getElementById("tot").textContent=fmt(t);
 const msg="Assalamu alaikum, I want to order:\n"+cart.map(l=>`- ${P[l.i].n}, size ${l.s} x${l.q}`).join("\n")+"\nTotal: "+fmt(t);
 document.getElementById("chk").href=cart.length?`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`:"#";
}
document.getElementById("lines").addEventListener("click",e=>{const b=e.target.closest("button[data-k]");if(!b)return;const l=cart[+b.dataset.k];l.q+=+b.dataset.d;if(l.q<1)cart.splice(+b.dataset.k,1);upd()});
const open=v=>document.body.classList.toggle("open",v);
document.getElementById("open").onclick=()=>{wshow(false);open(true)};document.getElementById("close").onclick=()=>open(false);document.getElementById("shade").onclick=()=>{open(false);wshow(false)};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){open(false);wshow(false);if(!sbar.hidden)sopen(false)}});
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g){setCat(g.dataset.go);document.getElementById("shop").scrollIntoView()}});
const wa="https://wa.me/"+PHONE+"?text="+encodeURIComponent("Assalam o Alaikum, I have a question about an abaya.");
document.getElementById("wa2").href=wa;document.querySelectorAll(".wal").forEach(a=>a.href=wa);
document.getElementById("sub").onclick=()=>{const v=document.getElementById("num").value.trim(),m=document.getElementById("subm");
 if(!(v.includes("@")&&v.includes("."))){m.textContent="Enter a valid email address.";return}
 const a=document.createElement("a");a.href="https://wa.me/"+PHONE+"?text="+encodeURIComponent("Hi Safwa, please add this email to your newsletter: "+v);a.target="_blank";a.rel="noopener";a.click();
 m.textContent="Almost done. Send the WhatsApp message that just opened to join our list."};
function wupd(){const w=document.getElementById("wcnt");w.hidden=!wish.size;w.textContent=wish.size;
 document.getElementById("wlines").innerHTML=wish.size?[...wish].map(i=>{const x=P[i];return `<div class="ln"><div class="sw arch" ${bgc(x.col)}>${fig(x.col,x.f)}</div><div class="t"><div>${x.n}</div><small>${fmt(x.p)}</small><div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">${x.c==="Hijabs"?"":`<select data-sz="${i}" aria-label="Size">${S.map((z,k)=>`<option${k===2?" selected":""}>${z}</option>`).join("")}</select>`}<button class="wadd" data-i="${i}">Add to cart</button><button class="wrm" data-i="${i}">Remove</button></div></div></div>`}).join(""):'<div class="empty">No saved items yet.<br>Tap the heart on any abaya to save it here.</div>'}
const wshow=v=>document.body.classList.toggle("wopen",v);
document.getElementById("wbtn").onclick=()=>{open(false);wshow(true)};
document.getElementById("wclose").onclick=()=>wshow(false);
document.getElementById("wlines").addEventListener("click",e=>{
 const a=e.target.closest(".wadd"),r=e.target.closest(".wrm");
 if(a){const i=+a.dataset.i,sel=document.querySelector(`select[data-sz="${i}"]`),sz=sel?sel.value:"One size",f=cart.find(l=>l.i===i&&l.s===sz);f?f.q++:cart.push({i,s:sz,q:1});upd();wshow(false);open(true)}
 if(r){wish.delete(+r.dataset.i);wupd();draw()}});
const sbar=document.getElementById("sbar"),qi=document.getElementById("q");
function sopen(v){sbar.hidden=!v;if(v)qi.focus();else{qi.value="";query="";draw()}}
document.getElementById("sbtn").onclick=()=>sopen(sbar.hidden);
document.getElementById("qx").onclick=()=>sopen(false);
qi.addEventListener("input",()=>{query=qi.value.trim().toLowerCase();cat="all";[...tabs.children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.c==="all"));draw()});
qi.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();document.getElementById("shop").scrollIntoView()}});
setCat("all");upd();wupd();
