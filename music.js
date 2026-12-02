(()=> {
 const KEY='webahmetMusicTime', UNLOCK='webahmetMusicUnlocked';
 if(document.getElementById('webahmetSharedMusic')) return;
 const audio=document.createElement('audio');
 audio.id='webahmetSharedMusic'; audio.loop=true; audio.preload='auto';
 audio.autoplay=true; audio.controls=false; audio.playsInline=true;
 audio.setAttribute('playsinline','');
 audio.src='https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
 audio.volume=0.32; audio.muted=true; audio.style.display='none';
 document.body.appendChild(audio);
 const saved=Number(localStorage.getItem(KEY));
 const wasUnlocked=sessionStorage.getItem(UNLOCK)==='1';
 let started=false;
 const restore=()=>{if(Number.isFinite(saved)&&saved>0){try{audio.currentTime=saved;}catch(e){}}};
 audio.addEventListener('loadedmetadata',restore,{once:true});
 audio.addEventListener('timeupdate',()=>{if(Number.isFinite(audio.currentTime)&&audio.currentTime>0)localStorage.setItem(KEY,String(audio.currentTime));});
 audio.addEventListener('error',()=>console.warn('WebAhmet müzik dosyası yüklenemedi. Kaynak adresini kontrol edin.'));
 const play=()=>{const p=audio.play();if(p&&typeof p.catch==='function')p.catch(()=>{});return p;};
 const unlock=()=>{if(started)return;started=true;sessionStorage.setItem(UNLOCK,'1');audio.muted=false;audio.volume=0.32;play();};
 // Muted autoplay starts silently; the first visitor interaction enables sound.
 if(wasUnlocked){audio.muted=false;play();}else{play();}
 ['pointerdown','touchstart','click','keydown'].forEach(type=>document.addEventListener(type,unlock,{capture:true,once:true,passive:true}));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(sessionStorage.getItem(UNLOCK)==='1')audio.muted=false;play();}else if(Number.isFinite(audio.currentTime))localStorage.setItem(KEY,String(audio.currentTime));});
 window.addEventListener('pageshow',()=>{if(sessionStorage.getItem(UNLOCK)==='1')audio.muted=false;play();});
 window.addEventListener('pagehide',()=>{if(Number.isFinite(audio.currentTime))localStorage.setItem(KEY,String(audio.currentTime));});
})();