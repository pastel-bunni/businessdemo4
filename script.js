const items=[['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><path fill="#f7a8c4" d="M16 34h32l-5 22H21z"/><path fill="#ffe3ec" d="M14 34c-2-10 8-12 9-12 1-12 17-12 18 0 1 0 11 2 9 12z"/><circle cx="32" cy="11" r="4" fill="#e85d7f"/></svg>',"Strawberry cupcake",2.8,"Vanilla sponge with strawberry buttercream."],['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><path fill="#e8b98a" d="M8 28l36-12 12 12v26H8z"/><path fill="#f7a8c4" d="M8 39h48v6H8z"/><path fill="#ffe3ec" d="M8 28l36-12 12 12z"/></svg>',"Victoria sponge slice",3.5,"Jam and cream between two soft sponges."],['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><path fill="#e8b98a" d="M6 46c2-30 50-30 52 0l-12-6c-6-8-22-8-28 0z"/><path fill="none" d="M20 25l5 12M44 25l-5 12"/></svg>',"Butter croissant",2.4,"Flaky, golden and baked at dawn."],['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><circle cx="32" cy="32" r="24" fill="#f7a8c4"/><path stroke="#fff" stroke-width="4" d="M22 22h2M40 20h2M44 36h2M26 40h2M32 31h2"/></svg>',"Pink sugar cookie",1.8,"Buttery shortbread with pink icing."],['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><circle cx="32" cy="32" r="25" fill="#e8b98a"/><circle cx="32" cy="32" r="19" fill="#f7a8c4"/><circle cx="32" cy="32" r="7" fill="#ffe3ec"/></svg>',"Raspberry glazed doughnut",2.5,"Soft dough with a sharp raspberry glaze."],['<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#6b2a47" stroke-width="2" stroke-linejoin="round"><path fill="#ffe3ec" d="M10 34h44v22H10z"/><path fill="#f7a8c4" d="M10 34h44v7q-5.5 7-11 0-5.5 7-11 0-5.5 7-11 0-5.5 7-11 0z"/><path fill="none" d="M22 34V22M32 34V18M42 34V22"/></svg>',"Celebration cake",28,"Made to order in your favourite flavour."]];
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
