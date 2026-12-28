const items=[['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#4a281c" stroke-width="2" stroke-linejoin="round"><path fill="#f7a8c4" d="M16 34h32l-5 22H21z"/><path fill="#7b4a38" d="M14 34c-2-10 8-12 9-12 1-12 17-12 18 0 1 0 11 2 9 12z"/><circle cx="32" cy="11" r="4" fill="#e85d7f"/></svg>',"Chocolate cupcake",2.9,"Cocoa sponge with a swirl of fudge."],
['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#4a281c" stroke-width="2" stroke-linejoin="round"><path fill="#7b4a38" d="M8 28l36-12 12 12v26H8z"/><path fill="#f7a8c4" d="M8 39h48v6H8z"/><path fill="#a66a50" d="M8 28l36-12 12 12z"/></svg>',"Chocolate fudge cake",3.8,"Rich, gooey and very chocolatey."],
['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#4a281c" stroke-width="2" stroke-linejoin="round"><rect x="14" y="8" width="36" height="48" rx="5" fill="#7b4a38"/><path fill="none" d="M32 8v32M14 24h36"/><path fill="#f7a8c4" d="M14 40h36v11q0 5-5 5H19q-5 0-5-5z"/></svg>',"Chocolate bar",2.0,"Smooth milk chocolate, made in house."],
['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><path fill="#f7a8c4" d="M16 34h32l-5 22H21z"/><path fill="#ffe3ec" d="M14 34c-2-10 8-12 9-12 1-12 17-12 18 0 1 0 11 2 9 12z"/><circle cx="32" cy="11" r="4" fill="#e85d7f"/></svg>',"Strawberry cupcake",2.8,"Vanilla sponge with strawberry buttercream."],['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><path fill="#e8b98a" d="M8 28l36-12 12 12v26H8z"/><path fill="#f7a8c4" d="M8 39h48v6H8z"/><path fill="#ffe3ec" d="M8 28l36-12 12 12z"/></svg>',"Victoria sponge slice",3.5,"Jam and cream between two soft sponges."],['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><path fill="#e8b98a" d="M6 46c2-30 50-30 52 0l-12-6c-6-8-22-8-28 0z"/><path fill="none" d="M20 25l5 12M44 25l-5 12"/></svg>',"Butter croissant",2.4,"Flaky, golden and baked at dawn."],['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><circle cx="32" cy="32" r="24" fill="#f7a8c4"/><path stroke="#fff" stroke-width="4" d="M22 22h2M40 20h2M44 36h2M26 40h2M32 31h2"/></svg>',"Pink sugar cookie",1.8,"Buttery shortbread with pink icing."],['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><circle cx="32" cy="32" r="25" fill="#e8b98a"/><circle cx="32" cy="32" r="19" fill="#f7a8c4"/><circle cx="32" cy="32" r="7" fill="#ffe3ec"/></svg>',"Raspberry glazed doughnut",2.5,"Soft dough with a sharp raspberry glaze."],['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><path fill="#ffe3ec" d="M10 34h44v22H10z"/><path fill="#f7a8c4" d="M10 34h44v7q-5.5 7-11 0-5.5 7-11 0-5.5 7-11 0-5.5 7-11 0z"/><path fill="none" d="M22 34V22M32 34V18M42 34V22"/></svg>',"Celebration cake",28,"Made to order in your favourite flavour."]];
let box={};
try{box=JSON.parse(localStorage.getItem("treatBox"))||{}}catch(e){}
function draw(){try{localStorage.setItem("treatBox",JSON.stringify(box))}catch(e){}
if(!document.getElementById("list"))return;let t=0,o=[];for(const i in box){const[,n,p]=items[i];t+=p*box[i];o.push(box[i]+" × "+n)}
document.getElementById("list").textContent=o.length?o.join(", ")+". Total £"+t.toFixed(2):"Your box is empty. Add something sweet."}
if(document.getElementById("menu")){
items.forEach(([e,n,p,t],i)=>{const d=document.createElement("div");d.className="item";d.innerHTML=`${e}<h3>${n}</h3><p>${t}</p><p>£${p.toFixed(2)}</p><button>Add to box</button>`;d.querySelector("button").onclick=()=>{box[i]=(box[i]||0)+1;draw()};document.getElementById("menu").append(d)});
document.getElementById("clear").onclick=()=>{for(const i in box)delete box[i];draw()};
draw();
}
document.documentElement.style.setProperty("--drift",-(Date.now()/1000%14)+"s");
document.querySelectorAll("[data-part] button").forEach(b=>b.onclick=()=>{
  const row=b.closest("[data-part]");
  row.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  document.getElementById("cake").style.setProperty("--"+row.dataset.part,b.dataset.c);
});

(()=>{
const main=document.querySelector("main"),page=document.querySelector("nav a[aria-current]")?.textContent;
const add=(where,h)=>main.insertAdjacentHTML(where,h);
if(page==="Home"){
  const now=new Date(new Date().toLocaleString("en-US",{timeZone:"Europe/London"}));
  const d=now.getDay(),h=now.getHours();
  const open=(d>=2&&d<=6&&h>=8&&h<16)||(d===0&&h>=9&&h<13);
  add("afterbegin",`<p class="sign">${open?"We’re open! Come on in":"We’re closed right now. See you soon"}</p>`);
  add("beforeend",'<section><h2>Sweet words</h2><div class="menu">'+[["The cupcakes are dreamy.","Demo customer 1"],["Best croissant of my week.","Demo customer 2"],["My birthday cake was perfect.","Demo customer 3"]].map(([q,n])=>`<div class="panel tag"><p>“${q}”</p><p><b>${n}</b></p></div>`).join("")+"</div></section>");
}
if(page==="Visit"){
  add("beforeend",'<section class="wide"><h2>Questions</h2>'+[["Can I order a cake?","Yes, ask at the counter at least one week ahead."],["Can I sit in?","Yes, there’s a cosy corner with tea."],["Do you handle allergens?","We bake with wheat, eggs, milk and nuts, so please ask us first."]].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")+"</section>");
}
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
document.getElementById("menu")?.addEventListener("click",e=>{
  if(!e.target.closest("button"))return;
  for(let i=0;i<18;i++){
    const s=document.createElement("i");s.className="sprinkle";
    const x=e.clientX,y=e.clientY;
    s.style.cssText=`left:${x}px;top:${y}px;background:${["#ee82a8","#fff","#c9a7e8","#cdeee0"][i%4]}`;
    document.body.append(s);
    s.animate([{transform:"none",opacity:1},{transform:`translate(${Math.random()*160-80}px,${Math.random()*140-90}px) rotate(${Math.random()*360}deg)`,opacity:0}],{duration:700,easing:"ease-out"}).onfinish=()=>s.remove();
  }
});
})();

// little cake row above the footer
document.querySelector("footer").insertAdjacentHTML("beforebegin",'<div class="cakes" aria-hidden="true">'+"<i></i>".repeat(5)+"</div>");
