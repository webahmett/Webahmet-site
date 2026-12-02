(()=> {
  const KEY='webahmetMusicTime', PLAY='webahmetMusicPlaying';
  if(document.getElementById('webahmetSharedMusic')) return;
  const audio=document.createElement('audio');
  audio.id='webahmetSharedMusic';audio.loop=true;audio.preload='auto';
  audio.src='https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';audio.volume=.35;
  document.body.appendChild(audio);

  const style=document.createElement('style');
  style.textContent=`
    .wa-music-control{display:inline-flex;align-items:center;justify-content:center;gap:5px;border:1px solid #347cff;border-radius:22px;padding:8px 12px;background:#12213a;color:#fff;font:700 12px Arial,sans-serif;white-space:nowrap;cursor:pointer}
    .navlinks .wa-music-control{margin-left:2px}
    header .right .wa-music-control{margin-left:6px}
    .mobile-nav .wa-music-control{width:100%;height:100%;min-width:0;padding:5px 1px;border:0;border-radius:8px;background:transparent;box-shadow:none;display:flex;flex-direction:column;font-size:10px}
    .mobile-nav .wa-music-control .wa-music-icon{font-size:18px;line-height:1.2}
    @media(max-width:700px){.navlinks .wa-music-control{display:none}}
    @media(min-width:701px){.mobile-nav .wa-music-control{display:none}}
  `;
  document.head.appendChild(style);

  const buttons=[];
  const makeButton=(mobile=false)=>{
    const b=document.createElement('button');b.type='button';b.className='wa-music-control';
    b.setAttribute('aria-label','Arka plan müziğini aç veya kapat');
    if(mobile){b.innerHTML='<span class="wa-music-icon">🎵</span><span class="wa-music-label">Müzik</span>';}
    buttons.push(b);return b;
  };
  const desktopTarget=document.querySelector('.navlinks')||document.querySelector('header .right');
  if(desktopTarget) desktopTarget.appendChild(makeButton(false));
  const mobileTarget=document.querySelector('.mobile-nav');
  if(mobileTarget) mobileTarget.appendChild(makeButton(true));
  if(!buttons.length){const fallback=makeButton(false);fallback.style.position='fixed';fallback.style.right='12px';fallback.style.top='12px';fallback.style.zIndex='1000';document.body.appendChild(fallback);}

  const saved=Number(localStorage.getItem(KEY));
  const restore=()=>{try{audio.currentTime=Number.isFinite(saved)&&saved>0?saved:12}catch(e){}};
  audio.addEventListener('loadedmetadata',restore,{once:true});
  const paint=()=>buttons.forEach(b=>{
    const playing=!audio.paused;
    if(b.querySelector('.wa-music-label')) b.querySelector('.wa-music-label').textContent=playing?'Kapat':'Müzik';
    else b.textContent=playing?'🔇 Müziği Kapat':'🎵 Müziği Aç';
    b.setAttribute('aria-pressed',String(playing));
  });
  audio.addEventListener('timeupdate',()=>{if(Number.isFinite(audio.currentTime))localStorage.setItem(KEY,String(audio.currentTime))});
  audio.addEventListener('play',paint);audio.addEventListener('pause',paint);
  buttons.forEach(b=>b.addEventListener('click',async()=>{
    if(audio.paused){try{await audio.play();localStorage.setItem(PLAY,'1')}catch(e){b.textContent='Tekrar dene'}}
    else{audio.pause();localStorage.setItem(PLAY,'0')}
    paint();
  }));
  window.addEventListener('pagehide',()=>localStorage.setItem(KEY,String(audio.currentTime||12)));
  if(localStorage.getItem(PLAY)==='1')audio.play().then(paint).catch(paint);else paint();
})();