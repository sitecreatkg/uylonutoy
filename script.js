// ===== ӨЗГӨРТҮҮ ҮЧҮН: бул жерди гана алмаштыр =====
var CFG={
  groom:"Бекзат",
  bride:"Айым",
  hosts:"Той ээлери: Осмонов жана Жумабаев үй-бүлөлөрү",
  date:"2027-01-23T16:00:00",
  venue:"Ресторан «Ала-Тоо»",
  address:"Бишкек ш., Чүй пр. 100",
  map:"https://2gis.kg/bishkek",
  whatsapp:"996700000000",
  musicSrc:"music.mp3" // өз музыкаңды music.mp3 деп ушул папкага сал
};
// ================================================
var M=["январь","февраль","март","апрель","май","июнь","июль","август","сентябрь","октябрь","ноябрь","декабрь"];
var dt=new Date(CFG.date),$=function(i){return document.getElementById(i)};
var p2=function(n){return n<10?"0"+n:""+n};
$("groom").textContent=CFG.groom;$("bride").textContent=CFG.bride;
$("hosts").textContent=CFG.hosts;
$("dateShort").textContent=p2(dt.getDate())+" · "+p2(dt.getMonth()+1)+" · "+dt.getFullYear();
$("dateLong").textContent=dt.getDate()+"-"+M[dt.getMonth()]+", "+dt.getFullYear();
$("venue").textContent=CFG.venue;$("address").textContent=CFG.address;$("map").href=CFG.map;
function tick(){
  var s=Math.floor(Math.max(0,dt-new Date())/1000);
  $("d").textContent=Math.floor(s/86400);
  $("h").textContent=p2(Math.floor(s%86400/3600));
  $("m").textContent=p2(Math.floor(s%3600/60));
  $("s").textContent=p2(s%60);
}
tick();setInterval(tick,1000);
$("cNames").textContent=CFG.groom+" & "+CFG.bride;
$("cDate").textContent=$("dateShort").textContent;
$("sealT").textContent=CFG.groom.charAt(0)+CFG.bride.charAt(0);
var opened=false;
$("cover").addEventListener("click",function(){
  if(opened)return;opened=true;
  if(!on)start();
  var c=$("cover");c.classList.add("open");
  setTimeout(function(){c.classList.add("rise")},900);
  setTimeout(function(){c.classList.add("gone");document.body.classList.remove("lock");window.scrollTo(0,0)},2400);
});
var mBtn=$("music"),on=false,AC,master,iv,bar=0,audio;
var CH=[[261.63,329.63,392],[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66]];
function note(f,t,d,v){var o=AC.createOscillator(),g=AC.createGain();o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.05)}
function playBar(){var t=AC.currentTime+.05,c=CH[bar%4];bar++;[0,1,2,1,2,1,2,1].forEach(function(k,i){note(c[k]*2,t+i*.35,1.6,.09)});note(c[0]/2,t,2.8,.12);note(c[2]*2,t,2.4,.05)}
function start(){
  try{
    if(CFG.musicSrc){audio=audio||new Audio(CFG.musicSrc);audio.loop=true;audio.play()}
    else{
      if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();var g=AC.createGain();g.gain.value=.6;var dl=AC.createDelay();dl.delayTime.value=.42;var fb=AC.createGain();fb.gain.value=.4;g.connect(AC.destination);g.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(AC.destination);master=g}
      AC.resume();playBar();iv=setInterval(playBar,2800)
    }
    on=true;mBtn.classList.add("on")
  }catch(e){}
}
function stop(){if(audio)audio.pause();if(AC){AC.suspend();clearInterval(iv)}on=false;mBtn.classList.remove("on")}
mBtn.addEventListener("click",function(){on?stop():start()});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});
