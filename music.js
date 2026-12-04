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
  let retryTimer=0;
  let restoring=false;
  try{savedTime=Number(localStorage.getItem(KEY))||0}catch(e){}

  const saveTime=()=>{
    try{
      if(Number.isFinite(audio.currentTime)&&audio.currentTime>0)
        localStorage.setItem(KEY,String(audio.currentTime));
    }catch(e){}
  };

  const restoreTime=()=>{
    if(restoring||!Number.isFinite(audio.duration)||!Number.isFinite(savedTime))return;
    if(savedTime>0&&savedTime<audio.duration-2){
      restoring=true;
      try{audio.currentTime=savedTime}catch(e){}
    }
  };

  const play=()=>{
    if(document.hidden||!userInteracted&&audio.paused&&audio.readyState===0)return;
    audio.muted=false;
    try{
      const result=audio.play();
      if(result&&typeof result.catch==='function')result.catch(()=>{});
    }catch(e){}
  };

  const scheduleRecovery=()=>{
    if(!userInteracted||document.hidden||retryTimer)return;
    retryTimer=window.setTimeout(()=>{
      retryTimer=0;
      if(!document.hidden&&audio.paused&&audio.readyState>=2)play();
    },900);
  };

  audio.addEventListener('loadedmetadata',restoreTime);
  audio.addEventListener('timeupdate',saveTime);
  audio.addEventListener('playing',()=>{if(retryTimer){clearTimeout(retryTimer);retryTimer=0;}});
  audio.addEventListener('canplay',()=>{if(userInteracted&&audio.paused&&!document.hidden)play();});
  audio.addEventListener('pause',scheduleRecovery);
  audio.addEventListener('stalled',scheduleRecovery);
  audio.addEventListener('waiting',scheduleRecovery);
  audio.addEventListener('ended',()=>{if(userInteracted)play();});
  audio.addEventListener('error',()=>{
    console.warn('WebAhmet müzik dosyası yüklenemedi:',audio.error?.code);
  });

  const unlock=()=>{
    if(userInteracted)return;
    userInteracted=true;
    play();
    ['pointerdown','touchstart','click','keydown'].forEach(type=>document.removeEventListener(type,unlock,true));
  };
  ['pointerdown','touchstart','click','keydown'].forEach(type=>
    document.addEventListener(type,unlock,{capture:true,passive:true})
  );

  play();
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)saveTime();
    else if(userInteracted)play();
  });
  window.addEventListener('focus',()=>{if(userInteracted)play();});
  window.addEventListener('online',()=>{
    if(audio.error){audio.load();}
    if(userInteracted)play();
  });
  window.addEventListener('pageshow',()=>{
    if(userInteracted)play();
  });
  window.addEventListener('pagehide',saveTime);
  window.addEventListener('beforeunload',saveTime);
})();