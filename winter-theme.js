/* WEBAHMET • YILBAŞI TEMASI 2026/2027
   Ortak, hafif ve erişilebilir sezon katmanı. Mevcut sayfa işlevlerine dokunmaz. */
(()=> {
 const css = `
 body{position:relative}
 header{position:sticky}
 header:after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:2px;background:linear-gradient(90deg,transparent,#e9bd62,transparent);opacity:.75;pointer-events:none}
 .wa-holiday-lights{position:absolute;z-index:12;top:0;left:0;right:0;height:4px;pointer-events:none;background:repeating-linear-gradient(90deg,transparent 0 20px,#e9bd62 21px 23px,transparent 24px 42px);opacity:.65}
 .wa-snow-layer{position:fixed;inset:0;z-index:25;pointer-events:none;overflow:hidden;contain:strict}
 .wa-crystal{position:absolute;top:-36px;left:var(--x);color:rgba(190,220,255,.78);font-family:Arial,sans-serif;font-size:var(--size);line-height:1;text-shadow:0 0 7px rgba(170,215,255,.35);animation:waCrystalFall var(--duration) linear var(--delay) infinite;will-change:transform;user-select:none}
 .wa-xmas-accent{border-color:#d9b45d!important}
 .product:hover,.category-tabs button:hover,.shop-cart:hover,.checkout:hover{border-color:#d9b45d}
 @keyframes waCrystalFall{0%{transform:translate3d(0,-40px,0) rotate(0deg);opacity:0}8%{opacity:.82}92%{opacity:.72}100%{transform:translate3d(var(--drift),110vh,0) rotate(300deg);opacity:0}}
 @media(prefers-reduced-motion:reduce){.wa-crystal{animation:none!important;display:none!important}}
 `;

 const install=()=>{
  if(document.getElementById("waHolidayStyles"))return;
  const style=document.createElement("style");style.id="waHolidayStyles";style.textContent=css;document.head.appendChild(style);
  const header=document.querySelector("header");if(header){const lights=document.createElement("i");lights.className="wa-holiday-lights";header.appendChild(lights)}
  const snow=document.createElement("div");snow.className="wa-snow-layer";snow.setAttribute("aria-hidden","true");
  for(let i=0;i<22;i++){const flake=document.createElement("span");flake.className="wa-crystal";flake.textContent="❄";flake.style.setProperty("--x",(Math.random()*100)+"%");flake.style.setProperty("--size",(10+Math.random()*13)+"px");flake.style.setProperty("--duration",(9+Math.random()*13)+"s");flake.style.setProperty("--delay",(-Math.random()*22)+"s");flake.style.setProperty("--drift",(-35+Math.random()*70)+"px");snow.appendChild(flake)}
  document.body.appendChild(snow);
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install,{once:true});else install();
})();