(()=> {
  const KEY='webahmetMusicTime', UNLOCK='webahmetMusicUnlocked';
  if(window.__webAhmetMusicStarted) return;
  window.__webAhmetMusicStarted=true;
  const audio=document.createElement('audio');
  audio.id='webahmetSharedMusic';
  audio.loop=true;
  audio.preload='auto';
  audio.autoplay=true;
  audio.playsInline=true;
  audio.setAttribute('playsinline','');
  audio.src='https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
  audio.volume=0.32;
  audio.muted=true;
  audio.hidden=true;
  document.body.appendChild(audio);

  const readTime=()=>{try{return Number(localStorage.getItem(KEY))||0}catch(e){return 0}};
  const saveTime=()=>{try{if(Number.isFinite(audio.currentTime)&&audio.currentTime>0)localStorage.setItem(KEY,String(audio.currentTime))}catch(e){}};
  const unlocked=()=>{try{return sessionStorage.getItem(UNLOCK)==='1'}catch(e){return false}};
  const markUnlocked=()=>{try{sessionStorage.setItem(UNLOCK,'1')}catch(e){}};
  const restore=()=>{const t=readTime();if(t>0&&Number.isFinite(audio.duration)&&t<audio.duration-2){try{audio.currentTime=t}catch(e){}}};
  audio.addEventListener('loadedmetadata',restore,{once:true});
  audio.addEventListener('timeupdate',saveTime);
  audio.addEventListener('error',()=>console.warn('WebAhmet müzik kaynağı yüklenemedi.'));
  const attemptPlay=()=>{const p=audio.play();if(p&&typeof p.catch==='function')p.catch(()=>{});return p};

  // Tarayıcı sesli otomatik oynatmayı engellerse ilk ekran dokunuşunda ses açılır.
  if(unlocked()){audio.muted=false;attemptPlay()}else{attemptPlay()}
  let didUnlock=false;
  const unlock=()=>{
    if(didUnlock)return;
    didUnlock=true;
    markUnlocked();
    audio.muted=false;
    audio.volume=0.32;
    attemptPlay();
    ['pointerdown','touchstart','click','keydown'].forEach(type=>document.removeEventListener(type,unlock,true));
  };
  ['pointerdown','touchstart','click','keydown'].forEach(type=>document.addEventListener(type,unlock,{capture:true,passive:true}));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(unlocked())audio.muted=false;attemptPlay()}else saveTime()});
  window.addEventListener('pageshow',()=>{if(unlocked())audio.muted=false;attemptPlay()});
  window.addEventListener('pagehide',saveTime);
})();