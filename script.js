const items=[["🧁","Strawberry cupcake",2.8],["🍰","Victoria sponge slice",3.5],["🥐","Butter croissant",2.4],["🍪","Pink sugar cookie",1.8],["🍩","Raspberry glazed doughnut",2.5],["🎂","Celebration cake",28]];
let box={};
try{box=JSON.parse(localStorage.getItem("treatBox"))||{}}catch(e){}
function draw(){try{localStorage.setItem("treatBox",JSON.stringify(box))}catch(e){}
if(!document.getElementById("list"))return;let t=0,o=[];for(const i in box){const[,n,p]=items[i];t+=p*box[i];o.push(box[i]+" × "+n)}
document.getElementById("list").textContent=o.length?o.join(", ")+". Total £"+t.toFixed(2):"Your box is empty. Add something sweet."}
if(document.getElementById("menu")){
items.forEach(([e,n,p],i)=>{const d=document.createElement("div");d.className="item";d.innerHTML=`<span aria-hidden="true">${e}</span><h3>${n}</h3><p>£${p.toFixed(2)}</p><button>Add to box</button>`;d.querySelector("button").onclick=()=>{box[i]=(box[i]||0)+1;draw()};document.getElementById("menu").append(d)});
document.getElementById("clear").onclick=()=>{for(const i in box)delete box[i];draw()};
draw();
}
