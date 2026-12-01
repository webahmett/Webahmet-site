(()=>{
  const KEY='webahmetMusicTime', PLAY='webahmetMusicPlaying';
  const audio=document.createElement('audio');audio.id='webahmetSharedMusic';audio.loop=true;audio.preload='auto';audio.src='https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';audio.volume=.35;document.body.appendChild(audio);
  const button=document.createElement('button');button.type='button';button.textContent='🎵 Müziği Aç';button.setAttribute('aria-label','Arka plan müziğini aç veya kapat');
  button.style.cssText='position:fixed;right:14px;bottom:86px;z-index:9999;border:1px solid #00e5ff;border-radius:30px;padding:11px 16px;background:#12213a;color:#fff;font:700 13px Arial,sans-serif;box-shadow:0 8px 25px #0006;cursor:pointer';document.body.appendChild(button);
  const saved=Number(localStorage.getItem(KEY));if(Number.isFinite(saved)&&saved>0)audio.addEventListener('loadedmetadata',()=>{try{audio.currentTime=saved}catch(e){}},{once:true});else audio.addEventListener('loadedmetadata',()=>{audio.currentTime=12},{once:true});
  const paint=()=>{button.textContent=audio.paused?'🎵 Müziği Aç':'🔇 Müziği Kapat'};
  audio.addEventListener('timeupdate',()=>{if(Number.isFinite(audio.currentTime))localStorage.setItem(KEY,String(audio.currentTime))});audio.addEventListener('play',paint);audio.addEventListener('pause',paint);
  button.addEventListener('click',async()=>{if(audio.paused){try{await audio.play();localStorage.setItem(PLAY,'1')}catch(e){button.textContent='Müzik açılamadı — tekrar dene'}}else{audio.pause();localStorage.setItem(PLAY,'0')}paint()});
  window.addEventListener('pagehide',()=>{localStorage.setItem(KEY,String(audio.currentTime||12))});
  if(localStorage.getItem(PLAY)==='1'){audio.play().then(paint).catch(()=>paint())}else paint();
})();