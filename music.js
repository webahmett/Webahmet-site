(()=> {
 const KEY='webahmetMusicTime',PLAY='webahmetMusicPlaying';
 if(document.getElementById('webahmetSharedMusic'))return;
 const audio=document.createElement('audio');audio.id='webahmetSharedMusic';audio.loop=true;audio.preload='auto';
 audio.src='https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';audio.volume=.35;document.body.appendChild(audio);
 const category=document.getElementById('musicCategoryToggle');if(!category)return;
 const saved=Number(localStorage.getItem(KEY));
 audio.addEventListener('loadedmetadata',()=>{try{audio.currentTime=Number.isFinite(saved)&&saved>0?saved:12}catch(e){}},{once:true});
 const paint=()=>{const playing=!audio.paused;const strong=category.querySelector('strong'),small=category.querySelector('small');if(strong)strong.textContent=playing?'Müziği Kapat':'Müziği Aç';if(small)small.textContent=playing?'Müzik açık · Durdurmak için dokun':'Arka plan müziğini başlat veya durdur';category.classList.toggle('music-playing',playing);category.setAttribute('aria-pressed',String(playing));};
 audio.addEventListener('timeupdate',()=>{if(Number.isFinite(audio.currentTime))localStorage.setItem(KEY,String(audio.currentTime))});
 audio.addEventListener('play',paint);audio.addEventListener('pause',paint);
 window.toggleWebAhmetMusic=async()=>{if(audio.paused){try{await audio.play();localStorage.setItem(PLAY,'1')}catch(e){return false}}else{audio.pause();localStorage.setItem(PLAY,'0')}paint();return true;};
 category.addEventListener('click',()=>window.toggleWebAhmetMusic());
 window.addEventListener('pagehide',()=>localStorage.setItem(KEY,String(audio.currentTime||12)));
 if(localStorage.getItem(PLAY)==='1')audio.play().then(paint).catch(paint);else paint();
})();