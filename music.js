(()=>{
  const KEY='webahmetMusicTime';
  const ENABLE_KEY='webahmetMusicEnabled';
  if(window.__webAhmetMusicStarted)return;
  window.__webAhmetMusicStarted=true;

  const audio=document.createElement('audio');
  audio.id='webahmetSharedMusic';
  audio.src='./paulyudin-chill-455250.mp3';
  audio.loop=true;
  audio.preload='auto';
  audio.autoplay=true;
  audio.playsInline=true;
  audio.setAttribute('playsinline','');
  audio.volume=0.32;
  audio.muted=true;
  // Keep the player in the document: the hidden attribute can interfere with
  // media playback on some mobile browsers.
  audio.style.cssText='position:fixed;width:1px;height:1px;left:-10px;bottom:-10px;opacity:0;pointer-events:none;';
  document.body.appendChild(audio);

  let userInteracted=false;
  let musicEnabled=true;
  try{musicEnabled=localStorage.getItem(ENABLE_KEY)!=='false'}catch(e){}
  let savedTime=0;
  try{savedTime=Number(localStorage.getItem(KEY))||0}catch(e){}
  const saveTime=()=>{try{if(Number.isFinite(audio.currentTime)&&audio.currentTime>0)localStorage.setItem(KEY,String(audio.currentTime))}catch(e){}};
  const restoreTime=()=>{if(savedTime>0&&Number.isFinite(audio.duration)&&savedTime<audio.duration-2){try{audio.currentTime=savedTime}catch(e){}}};
  const play=()=>{
    const result=audio.play();
    if(result&&typeof result.catch==='function')result.catch(()=>{});
  };

  audio.addEventListener('loadedmetadata',restoreTime);
  audio.addEventListener('timeupdate',saveTime);
  audio.addEventListener('ended',()=>{if(userInteracted)play()});
  audio.addEventListener('canplay',()=>{if(userInteracted&&musicEnabled){audio.muted=false;play()}});
  audio.addEventListener('error',()=>console.warn('WebAhmet müzik dosyası yüklenemedi:',audio.error?.code));

  // Muted autoplay is allowed by most browsers; sound is enabled on the
  // first genuine user gesture, where play() is called synchronously.
  if(musicEnabled)play();
  const unlock=()=>{
    if(userInteracted)return;
    userInteracted=true;
    if(musicEnabled){audio.muted=false;audio.volume=0.32;play();}
    ['pointerdown','touchstart','click','keydown'].forEach(type=>document.removeEventListener(type,unlock,true));
  };
  ['pointerdown','touchstart','click','keydown'].forEach(type=>document.addEventListener(type,unlock,{capture:true,passive:true}));
  const refreshMusicButton=()=>{
    document.querySelectorAll('[data-filter="music"]').forEach(button=>{
      const title=button.querySelector('strong'),detail=button.querySelector('small');
      if(title)title.textContent=musicEnabled?'Müziği Kapat':'Müziği Aç';
      if(detail)detail.textContent=musicEnabled?'Arka plan müziği açık':'Arka plan müziği kapalı';
      button.setAttribute('aria-pressed',String(musicEnabled));
    });
  };
  window.toggleWebAhmetMusic=()=>{
    musicEnabled=!musicEnabled;
    try{localStorage.setItem(ENABLE_KEY,String(musicEnabled))}catch(e){}
    if(musicEnabled){audio.muted=false;audio.volume=0.32;userInteracted=true;play()}
    else{audio.pause();audio.muted=true}
    refreshMusicButton();
    return musicEnabled;
  };
  refreshMusicButton();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&userInteracted&&musicEnabled){audio.muted=false;play()}else saveTime()});
  window.addEventListener('pageshow',()=>{if(userInteracted&&musicEnabled){audio.muted=false;play()}});
  window.addEventListener('pagehide',saveTime);
})();