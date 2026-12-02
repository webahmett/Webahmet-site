(()=>{
 const KEY='webahmetMusicTime',PLAY='webahmetMusicPlaying';
 if(document.getElementById('webahmetSharedMusic'))return;
 const audio=document.createElement('audio');audio.id='webahmetSharedMusic';audio.loop=true;audio.preload='auto';audio.autoplay=true;audio.controls=false;audio.setAttribute('playsinline','');
 audio.src='https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';audio.volume=.35;document.body.appendChild(audio);
 const saved=Number(localStorage.getItem(KEY));
 audio.addEventListener('loadedmetadata',()=>{try{if(Number.isFinite(saved)&&saved>0)audio.currentTime=saved}catch(e){}},{once:true});
 audio.addEventListener('timeupdate',()=>{if(Number.isFinite(audio.currentTime))localStorage.setItem(KEY,String(audio.currentTime))});
 const start=()=>{if(audio.paused)audio.play().then(()=>localStorage.setItem(PLAY,'1')).catch(()=>{});};
 start();
 // Audible autoplay is restricted by browsers until the visitor interacts.
 ['pointerdown','touchstart','click','keydown'].forEach(event=>document.addEventListener(event,start,{once:true,passive:true}));
 window.addEventListener('pagehide',()=>localStorage.setItem(KEY,String(audio.currentTime||12)));\n document.addEventListener('visibilitychange',()=>{if(!document.hidden)start();});\n window.addEventListener('pageshow',start);
})();
