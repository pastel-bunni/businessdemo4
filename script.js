const items=[['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#4a281c" stroke-width="2" stroke-linejoin="round"><path fill="#f7a8c4" d="M16 34h32l-5 22H21z"/><path fill="#a06a55" d="M14 34c-2-10 8-12 9-12 1-12 17-12 18 0 1 0 11 2 9 12z"/><circle cx="32" cy="11" r="4" fill="#e85d7f"/></svg>',"Chocolate cupcake",2.9,"Cocoa sponge with a swirl of fudge."],
['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#4a281c" stroke-width="2" stroke-linejoin="round"><path fill="#a06a55" d="M8 28l36-12 12 12v26H8z"/><path fill="#f7a8c4" d="M8 39h48v6H8z"/><path fill="#a66a50" d="M8 28l36-12 12 12z"/></svg>',"Chocolate fudge cake",3.8,"Rich, gooey and very chocolatey."],
['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#4a281c" stroke-width="2" stroke-linejoin="round"><rect x="14" y="8" width="36" height="48" rx="5" fill="#a06a55"/><path fill="none" d="M32 8v32M14 24h36"/><path fill="#f7a8c4" d="M14 40h36v11q0 5-5 5H19q-5 0-5-5z"/></svg>',"Chocolate bar",2.0,"Smooth milk chocolate, made in house."],
['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><path fill="#f7a8c4" d="M16 34h32l-5 22H21z"/><path fill="#ffe3ec" d="M14 34c-2-10 8-12 9-12 1-12 17-12 18 0 1 0 11 2 9 12z"/><circle cx="32" cy="11" r="4" fill="#e85d7f"/></svg>',"Strawberry cupcake",2.8,"Vanilla sponge with strawberry buttercream."],['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><path fill="#e8b98a" d="M8 28l36-12 12 12v26H8z"/><path fill="#f7a8c4" d="M8 39h48v6H8z"/><path fill="#ffe3ec" d="M8 28l36-12 12 12z"/></svg>',"Victoria sponge slice",3.5,"Jam and cream between two soft sponges."],['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><path fill="#e8b98a" d="M4 44q2-10 14-14l6 18q-10 0-20-4zM60 44q-2-10-14-14l-6 18q10 0 20-4z"/><path fill="#f0c896" d="M18 30q5-7 11-8l-1 28h-4zM46 30q-5-7-11-8l1 28h4z"/><path fill="#f6d5a6" d="M29 22q3-1 6 0l1 28h-8z"/></svg>',"Butter croissant",2.4,"Flaky, golden and baked at dawn."],['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><path fill="#e8b98a" d="M32 58C-4 36 8 8 22 10q8 1 10 9 2-8 10-9c14-2 26 26-10 48z"/><path fill="#f7a8c4" d="M32 49C8 33 15 17 23 17q7 0 9 9 2-9 9-9c8 0 15 16-9 32z"/><path stroke="#fff" stroke-width="3" stroke-linecap="round" d="M22 27h1M40 25h1M33 38h1M42 33h1M25 36h1"/></svg>',"Pink sugar cookie",1.8,"Buttery shortbread with pink icing."],['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><circle cx="32" cy="34" r="25" fill="#e8b98a"/><path fill="#f7a8c4" d="M9 30C10 4 54 4 55 30q0 8-7 7-4 8-10 3-6 9-12 1-8 4-10-4-7 1-7-7z"/><circle cx="32" cy="29" r="7" fill="#fff1f7"/><path stroke="#fff" stroke-width="3" stroke-linecap="round" d="M19 22l3 2M43 20l-2 3M47 31l-4 1M20 33h4M32 14v3"/></svg>',"Raspberry glazed doughnut",2.5,"Soft dough with a sharp raspberry glaze."],['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><path fill="#ffe3ec" d="M10 34h44v22H10z"/><path fill="#a06a55" d="M10 32h44v8q-5 9-11 0-5 9-11 0-5 9-11 0-5 9-11 0z"/><path fill="none" d="M20 32V20M32 32V18M44 32V20"/><g fill="#ffd36e"><circle cx="20" cy="15" r="3"/><circle cx="32" cy="13" r="3"/><circle cx="44" cy="15" r="3"/></g><path stroke-width="4" d="M6 57h52"/></svg>',"Celebration cake",28,"Made to order in your favourite flavour."]];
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

// extra features
(()=>{
const main=document.querySelector("main"),page=document.querySelector("nav a[aria-current]")?.textContent;
const add=(where,h)=>main.insertAdjacentHTML(where,h);
if(page==="Home"){
  const now=new Date(new Date().toLocaleString("en-US",{timeZone:"Europe/London"}));
  const d=now.getDay(),h=now.getHours();
  const open=(d>=2&&d<=6&&h>=8&&h<16)||(d===0&&h>=9&&h<13);
  add("afterbegin",`<p class="sign">${open?"We’re open! Come on in":"We’re closed right now. See you soon"}</p>`);
  add("beforeend",'<section><h2>Sweet words</h2><div class="menu">'+[["The cupcakes are dreamy.","Steve1"],["Best croissant of my week.","Steve2"],["My birthday cake was perfect.","Steve3"]].map(([q,n])=>`<div class="panel tag"><p>“${q}”</p><p><b>${n}</b></p></div>`).join("")+"</div></section>");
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

document.querySelector("footer").insertAdjacentHTML("beforebegin",'<div class="cakes" aria-hidden="true">'+"<i></i>".repeat(5)+"</div>");

if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver" in window){
  const seen=new IntersectionObserver(list=>{
    list.filter(e=>e.isIntersecting).forEach((e,i)=>{
      seen.unobserve(e.target);
      e.target.style.opacity="";
      e.target.animate([{opacity:0,translate:"0 30px",scale:".95"},{opacity:1,translate:"0 0",scale:"1"}],{duration:600,delay:i*100,easing:"cubic-bezier(.3,1.4,.5,1)",fill:"backwards"});
    });
  },{threshold:.15});
  document.querySelectorAll("main h2,main .panel,main .item,main .wide,main .box,main .visit").forEach(el=>{el.style.opacity="0";seen.observe(el)});
}
