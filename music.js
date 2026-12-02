(()=>{
  const KEY='webahmetMusicTime';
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
  audio.volume=0.35;
  audio.muted=false;
  audio.style.cssText='position:fixed;width:1px;height:1px;left:0;bottom:0;opacity:0.01;pointer-events:none;';
  document.body.appendChild(audio);

  let userInteracted=false;
  let savedTime=0;
  try{savedTime=Number(localStorage.getItem(KEY))||0}catch(e){}
  const saveTime=()=>{
    try{if(Number.isFinite(audio.currentTime)&&audio.currentTime>0)localStorage.setItem(KEY,String(audio.currentTime))}catch(e){}
  };
  const restoreTime=()=>{
    if(savedTime>0&&Number.isFinite(audio.duration)&&savedTime<audio.duration-2){
      try{audio.currentTime=savedTime}catch(e){}
    }
  };
  const play=()=>{
    audio.muted=false;
    const result=audio.play();
    if(result&&typeof result.catch==='function')result.catch(()=>{});
  };

  audio.addEventListener('loadedmetadata',restoreTime);
  audio.addEventListener('timeupdate',saveTime);
  audio.addEventListener('canplay',()=>{if(userInteracted)play()});
  audio.addEventListener('error',()=>console.warn('WebAhmet müzik dosyası yüklenemedi:',audio.error?.code));

  const unlock=()=>{
    if(userInteracted)return;
    userInteracted=true;
    play();
    ['pointerdown','touchstart','click','keydown'].forEach(type=>document.removeEventListener(type,unlock,true));
  };
  ['pointerdown','touchstart','click','keydown'].forEach(type=>document.addEventListener(type,unlock,{capture:true,passive:true}));

  // Try audible autoplay; if the browser blocks it, the first touch/click starts playback.
  play();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&userInteracted)play();else saveTime()});
  window.addEventListener('pageshow',()=>{if(userInteracted)play()});
  window.addEventListener('pagehide',saveTime);
})();