(()=> {
  const KEY='webahmetMusicTime';
  if(window.__webAhmetMusicStarted)return;
  window.__webAhmetMusicStarted=true;

  const audio=document.createElement('audio');
  audio.id='webahmetSharedMusic';
  audio.src='./paulyudin-chill-455250.mp3';
  audio.loop=true;
  audio.preload='auto';
  audio.playsInline=true;
  audio.setAttribute('playsinline','');
  audio.volume=0.35;
  audio.style.cssText='position:fixed;width:1px;height:1px;left:0;bottom:0;opacity:0;pointer-events:none;';
  document.body.appendChild(audio);

  const control=document.createElement('button');
  control.type='button';
  control.id='webAhmetMusicControl';
  control.textContent='♫ Müziği aç';
  control.setAttribute('aria-label','Arka plan müziğini aç');
  control.style.cssText='position:fixed;right:16px;bottom:18px;z-index:1200;border:1px solid #7cceff;background:rgba(18,48,83,.96);color:#fff;border-radius:30px;padding:11px 16px;font:700 13px Arial,sans-serif;box-shadow:0 7px 24px #173b6650;cursor:pointer;backdrop-filter:blur(12px);';
  document.body.appendChild(control);

  const placeControl=()=>{
    if(window.matchMedia('(max-width:700px)').matches){
      control.style.bottom='calc(76px + env(safe-area-inset-bottom))';
      if(document.querySelector('.bottom,.mobile-nav'))control.style.bottom='calc(76px + env(safe-area-inset-bottom))';
    }else control.style.bottom='18px';
  };
  placeControl();
  window.addEventListener('resize',placeControl);

  let savedTime=0;
  try{savedTime=Number(localStorage.getItem(KEY))||0}catch(e){}
  let restored=false;
  const saveTime=()=>{try{if(Number.isFinite(audio.currentTime)&&audio.currentTime>0)localStorage.setItem(KEY,String(audio.currentTime));}catch(e){}};
  audio.addEventListener('loadedmetadata',()=>{
    if(!restored&&savedTime>0&&savedTime<audio.duration-2){try{audio.currentTime=savedTime}catch(e){}}
    restored=true;
  });

  const update=(playing)=>{
    control.textContent=playing?'♫ Müziği durdur':'♫ Müziği aç';
    control.setAttribute('aria-label',playing?'Arka plan müziğini durdur':'Arka plan müziğini aç');
    control.style.background=playing?'rgba(18,78,103,.96)':'rgba(18,48,83,.96)';
  };
  const play=async()=>{
    try{await audio.play();update(true);return true;}
    catch(error){update(false);return false;}
  };
  control.addEventListener('click',async()=>{
    if(!audio.paused){audio.pause();update(false);return;}
    await play();
  });
  audio.addEventListener('playing',()=>update(true));
  audio.addEventListener('pause',()=>update(false));
  audio.addEventListener('ended',()=>{play();});
  audio.addEventListener('error',()=>{control.textContent='♫ Müzik yüklenemedi';control.disabled=true;control.style.opacity='.7';});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)saveTime();});
  window.addEventListener('pagehide',saveTime);
  window.addEventListener('beforeunload',saveTime);

  // Tarayıcı izin verirse sesli otomatik başlatmayı dene; izin vermezse görünür düğme hazır kalır.
  play();
})();