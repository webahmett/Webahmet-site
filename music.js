(()=> {
 const KEY='webahmetMusicTime',PLAY='webahmetMusicPlaying';
 if(document.getElementById('webahmetSharedMusic'))return;
 const audio=document.createElement('audio');audio.id='webahmetSharedMusic';audio.loop=true;audio.preload='auto';
 audio.src='https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';audio.volume=.35;document.body.appendChild(audio);
 const style=document.createElement('style');style.textContent=`
 .wa-music-control{display:inline-flex;align-items:center;justify-content:center;gap:5px;border:1px solid #347cff;border-radius:22px;padding:8px 12px;background:#12213a;color:#fff;font:700 12px Arial,sans-serif;white-space:nowrap;cursor:pointer}
 .navlinks .wa-music-control{margin-left:2px}
 .mobile-nav .wa-music-control{width:100%;height:100%;min-width:0;padding:5px 1px;border:0;border-radius:8px;background:transparent;box-shadow:none;display:flex;flex-direction:column;font-size:10px}
 .mobile-nav .wa-music-control .wa-music-icon{font-size:18px;line-height:1.2}
 @media(max-width:700px){.navlinks .wa-music-control{display:none}}
 @media(min-width:701px){.mobile-nav .wa-music-control{display:none}}
 `;document.head.appendChild(style);
 const buttons=[];
 function makeButton(mobile=false){const b=document.createElement('button');b.type='button';b.className='wa-music-control';b.setAttribute('aria-label','Arka plan müziğini aç veya kapat');if(mobile)b.innerHTML='<span class="wa-music-icon">🎵</span><span class="wa-music-label">Müzik</span>';buttons.push(b);return b;}
 const desktop=document.querySelector('.navlinks'),mobile=document.querySelector('.mobile-nav');
 if(desktop)desktop.appendChild(makeButton(false));if(mobile)mobile.appendChild(makeButton(true));
 const category=document.getElementById('musicCategoryToggle');
 if(category)buttons.push(category);
 const saved=Number(localStorage.getItem(KEY));
 audio.addEventListener('loadedmetadata',()=>{try{audio.currentTime=Number.isFinite(saved)&&saved>0?saved:12}catch(e){}},{once:true});
 const paint=()=>buttons.forEach(b=>{const playing=!audio.paused;const label=b.querySelector('.wa-music-label');if(label)label.textContent=playing?'Kapat':'Müzik';else if(b===category){const strong=b.querySelector('strong');if(strong)strong.textContent=playing?'Müziği Kapat':'Müziği Aç';b.classList.toggle('music-playing',playing);}else b.textContent=playing?'🔇 Müziği Kapat':'🎵 Müziği Aç';b.setAttribute('aria-pressed',String(playing));});
 audio.addEventListener('timeupdate',()=>{if(Number.isFinite(audio.currentTime))localStorage.setItem(KEY,String(audio.currentTime))});
 audio.addEventListener('play',paint);audio.addEventListener('pause',paint);
 window.toggleWebAhmetMusic=async()=>{if(audio.paused){try{await audio.play();localStorage.setItem(PLAY,'1')}catch(e){return false}}else{audio.pause();localStorage.setItem(PLAY,'0')}paint();return true;};
 buttons.forEach(b=>{if(b===category)return;b.addEventListener('click',()=>window.toggleWebAhmetMusic())});
 if(category)category.addEventListener('click',()=>window.toggleWebAhmetMusic());
 window.addEventListener('pagehide',()=>localStorage.setItem(KEY,String(audio.currentTime||12)));
 if(localStorage.getItem(PLAY)==='1')audio.play().then(paint).catch(paint);else paint();
})();