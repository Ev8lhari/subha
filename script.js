const $ = (id) => document.getElementById(id);
const scenes = ["intro","wake","cakeScene","messageScene","countScene","finalScene","galleryScene"];
function show(id){scenes.forEach(s=>$(s).classList.toggle("active",s===id));window.scrollTo({top:0,behavior:"smooth"});}
const music=$("bgMusic");
const musicToggle=$("musicToggle");
let musicStarted=false;
async function startMusic(){
  if(!musicStarted){music.volume=0.32;try{await music.play();musicStarted=true;musicToggle.classList.remove("paused");musicToggle.innerHTML='♫ <span>Music on</span>';}catch(e){musicToggle.classList.add("paused");musicToggle.innerHTML='♫ <span>Tap for music</span>';}}
}
musicToggle.addEventListener("click",async()=>{
  if(music.paused){try{await music.play();musicStarted=true;musicToggle.classList.remove("paused");musicToggle.innerHTML='♫ <span>Music on</span>';}catch(e){toast("Tap again to start the music");}}
  else{music.pause();musicToggle.classList.add("paused");musicToggle.innerHTML='♫ <span>Music off</span>';}
});
function toast(message){const t=$("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1700);}
$("bulbButton").addEventListener("click",()=>{$("bulbButton").classList.add("on");document.body.classList.add("lit");startMusic();setTimeout(()=>show("wake"),1000);});
$("wakeButton").addEventListener("click",()=>show("cakeScene"));
$("blowButton").addEventListener("click",()=>{$("flame").classList.add("out");$("blowButton").disabled=true;$("blowButton").textContent="Wish made! 💫";setTimeout(()=>show("messageScene"),900);});
$("celebrateStart").addEventListener("click",()=>show("countScene"));
let count=0;
$("celebrateButton").addEventListener("click",()=>{
  if(count>=23)return;
  count++;
  $("countNumber").innerHTML=`${count}<span>/23</span>`;
  $("progressFill").style.width=`${count/23*100}%`;
  const lines=["A smile for you 💗","A hug from me 🤗","A wish coming true ✨","More love, always ❤️"];
  $("countText").textContent=count===23?"You did it! Your next chapter is waiting…":lines[(count-1)%lines.length];
  if(count===23){$("celebrateButton").textContent="Open your surprise 🎁";setTimeout(()=>show("finalScene"),950);}
});
$("galleryButton").addEventListener("click",()=>show("galleryScene"));
$("replayButton").addEventListener("click",()=>{
  count=0;$("countNumber").innerHTML='0<span>/23</span>';$("progressFill").style.width="0%";
  $("countText").textContent="Ready? Make each one count. 💖";
  $("celebrateButton").textContent="Celebrate ✨";$("flame").classList.remove("out");
  $("blowButton").disabled=false;$("blowButton").textContent="🌬️ Blow the candle";
  $("bulbButton").classList.remove("on");document.body.classList.remove("lit");show("intro");
});
