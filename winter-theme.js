/* WEBAHMET • YILBAŞI TEMASI 2026/2027
   Ortak, hafif ve erişilebilir sezon katmanı. Mevcut sayfa işlevlerine dokunmaz. */
(()=> {
 const css = `
 :root{--wa-xmas-red:#c52f43;--wa-xmas-gold:#e9bd62;--wa-xmas-green:#176b52}
 body{position:relative}
 .wa-holiday-bar{position:relative;z-index:30;display:flex;justify-content:center;align-items:center;gap:9px;min-height:34px;padding:7px 12px;background:linear-gradient(90deg,#7e1729,#b72b40 48%,#7e1729);color:#fff;font:700 11px/1.35 Inter,Arial,sans-serif;letter-spacing:.45px;text-align:center;box-shadow:0 2px 12px #8b1d3030}
 .wa-holiday-bar .wa-gold{color:#ffe1a0}
 .wa-holiday-bar .wa-spark{display:inline-block;animation:waTwinkle 1.8s ease-in-out infinite}
 header{position:sticky}
 header:after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:2px;background:linear-gradient(90deg,transparent,var(--wa-xmas-gold),#c52f43,var(--wa-xmas-gold),transparent);opacity:.9;pointer-events:none}
 .wa-holiday-lights{position:absolute;z-index:12;top:0;left:0;right:0;height:5px;pointer-events:none;background:repeating-linear-gradient(90deg,transparent 0 17px,#e9bd62 18px 20px,transparent 21px 36px);opacity:.8}
 .wa-snow-layer{position:fixed;inset:0;z-index:25;pointer-events:none;overflow:hidden;contain:strict}
 .wa-snow-layer:before,.wa-snow-layer:after{content:"";position:absolute;top:-100%;left:0;width:100%;height:300%;background-repeat:repeat;background-size:260px 260px;opacity:.34}
 .wa-snow-layer:before{background-image:radial-gradient(2px 2px at 30px 40px,#b9d5ec 98%,transparent),radial-gradient(2px 2px at 150px 120px,#b9d5ec 98%,transparent),radial-gradient(1.5px 1.5px at 210px 210px,#b9d5ec 98%,transparent);animation:waSnowFall 24s linear infinite}
 .wa-snow-layer:after{background-image:radial-gradient(1.5px 1.5px at 80px 90px,#b9d5ec 98%,transparent),radial-gradient(2.5px 2.5px at 190px 30px,#b9d5ec 98%,transparent),radial-gradient(1.5px 1.5px at 230px 170px,#b9d5ec 98%,transparent);background-size:330px 330px;opacity:.16;animation:waSnowFall 36s linear infinite;animation-delay:-12s}
 .wa-xmas-accent{border-color:#d9b45d!important}
 .product:hover,.category-tabs button:hover,.shop-cart:hover,.checkout:hover{border-color:var(--wa-xmas-gold)}
 .wa-holiday-bar .wa-holiday-star{color:#ffe6ad}
 @keyframes waSnowFall{from{transform:translate3d(0,-12%,0)}to{transform:translate3d(28px,70%,0)}}
 @keyframes waTwinkle{0%,100%{opacity:.65;transform:scale(.9)}50%{opacity:1;transform:scale(1.15)}}
 @media(prefers-reduced-motion:reduce){.wa-snow-layer:before,.wa-snow-layer:after,.wa-holiday-bar .wa-spark{animation:none!important}}
 @media(max-width:600px){.wa-holiday-bar{font-size:10px;min-height:31px;padding:6px 8px;letter-spacing:.2px}}
 `;
 const install=()=>{
  if(document.getElementById("waHolidayStyles"))return;
  const style=document.createElement("style");style.id="waHolidayStyles";style.textContent=css;document.head.appendChild(style);
  const bar=document.createElement("div");bar.className="wa-holiday-bar";bar.innerHTML='<span class="wa-spark wa-holiday-star">✦</span><span>WEBAHMET</span><span class="wa-gold">•</span><span>Yeni Yıla Işıltılı Bir Başlangıç</span><span class="wa-spark wa-holiday-star">✦</span>';
  const header=document.querySelector("header");if(header){header.parentNode.insertBefore(bar,header);const lights=document.createElement("i");lights.className="wa-holiday-lights";header.appendChild(lights)}else document.body.insertBefore(bar,document.body.firstChild);
  const snow=document.createElement("div");snow.className="wa-snow-layer";snow.setAttribute("aria-hidden","true");document.body.appendChild(snow);
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install,{once:true});else install();
})();