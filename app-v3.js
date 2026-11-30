const FLAGS = [
  ["id","Indonesia"],["jp","Jepang"],["cn","Tiongkok"],["kr","Korea Selatan"],
  ["in","India"],["th","Thailand"],["my","Malaysia"],["sg","Singapura"],
  ["ph","Filipina"],["au","Australia"],["us","Amerika Serikat"],["ca","Kanada"],
  ["br","Brasil"],["gb","Inggris"],["fr","Prancis"],["de","Jerman"],
  ["it","Italia"],["eg","Mesir"],["ru","Rusia"],["sa","Arab Saudi"]
];
const CITIES = ["Jakarta","Tokyo","Paris","Cairo","New York","Sydney","Beijing","Singapore","Rio de Janeiro","London"];
const LANDMARKS = [
  ["Eiffel Tower","Menara Eiffel","Prancis"],
  ["Taj Mahal","Taj Mahal","India"],
  ["Machu Picchu","Machu Picchu","Peru"],
  ["Colosseum","Colosseum","Italia"],
  ["Great Wall of China","Tembok Besar","Tiongkok"],
  ["Petra","Petra","Yordania"],
  ["Christ the Redeemer (statue)","Kristus Penebus","Brasil"],
  ["Sydney Opera House","Sydney Opera House","Australia"]
];
const PLACES = [
  ["Menara Eiffel","Eiffel Tower",48.8584,2.2945,"Prancis"],
  ["Taj Mahal","Taj Mahal",27.1750,78.0419,"India"],
  ["Machu Picchu","Machu Picchu",-13.1633,-72.5456,"Peru"],
  ["Colosseum","Colosseum",41.8902,12.4922,"Italia"],
  ["Tembok Besar","Great Wall of China",40.4314,116.5704,"Tiongkok"],
  ["Petra","Petra",30.3285,35.4444,"Yordania"],
  ["Kristus Penebus","Christ the Redeemer (statue)",-22.9519,-43.2105,"Brasil"],
  ["Sydney Opera House","Sydney Opera House",-33.8568,151.2153,"Australia"],
  ["Gunung Fuji","Mount Fuji",35.3606,138.7274,"Jepang"],
  ["Gunung Merapi","Mount Merapi",-7.5420,110.4420,"Indonesia"],
  ["Kota Jakarta","Jakarta",-6.2088,106.8456,"Indonesia"],
  ["Kota Paris","Paris",48.8566,2.3522,"Prancis"]
];

const QUESTIONS = [
  ["Gunung tertinggi di dunia bernama?","Everest","Fuji","Merapi","Kilimanjaro",0],
  ["Gunung Fuji berada di negara?","Jepang","Korea","Tiongkok","India",0],
  ["Gunung Merapi terletak di pulau?","Jawa","Sumatera","Kalimantan","Sulawesi",0],
  ["Ibu kota Indonesia adalah?","Jakarta","Bandung","Surabaya","Medan",0],
  ["Ibu kota Jepang adalah?","Tokyo","Kyoto","Osaka","Seoul",0],
  ["Ibu kota Prancis adalah?","Paris","Lyon","Marseille","Nice",0],
  ["Ibu kota Mesir adalah?","Kairo","Alexandria","Giza","Luxor",0],
  ["Ibu kota Australia adalah?","Canberra","Sydney","Melbourne","Perth",0],
  ["Sungai terpanjang di Afrika adalah?","Nil","Amazon","Mekong","Danube",0],
  ["Sungai terbesar berdasarkan debit adalah?","Amazon","Nil","Yangtze","Mississippi",0],
  ["Sungai Mekong tidak mengalir ke negara?","India","Laos","Thailand","Vietnam",0],
  ["Tujuh Keajaiban Dunia termasuk?","Petra","Borobudur","Angkor Wat","Taj Mahal",3],
  ["Colosseum berada di kota?","Roma","Paris","Athena","Madrid",0],
  ["Taj Mahal dibangun di kota?","Agra","Delhi","Mumbai","Kolkata",0],
  ["Machu Picchu berada di negara?","Peru","Chili","Meksiko","Brasil",0],
  ["Chichen Itza adalah situs peradaban?","Maya","Inca","Aztec","Romawi",0],
  ["Kristus Penebus berada di?","Rio de Janeiro","Sao Paulo","Lima","Buenos Aires",0],
  ["ASEAN beranggotakan berapa negara?","10","8","12","15",0],
  ["Benua terbesar di dunia adalah?","Asia","Afrika","Eropa","Amerika",0],
  ["Samudra terbesar adalah?","Pasifik","Atlantik","Hindia","Arktik",0],
  ["Indonesia berada di zona?","Cincin Api Pasifik","Sabuk Hijau","Dataran Siberia","Gurun Sahara",0],
  ["Bali terkenal dengan agama?","Hindu","Budha","Islam","Kristen",0],
  ["Provinsi Jawa Barat ibu kotanya?","Bandung","Semarang","Surabaya","Yogyakarta",0],
  ["Provinsi Jawa Timur ibu kotanya?","Surabaya","Bandung","Semarang","Denpasar",0],
  ["Negara dengan kubah marmer putih Taj Mahal?","India","Pakistan","Iran","Turki",0],
  ["Tembok Besar dibangun di negara?","Tiongkok","Jepang","Korea","Mongolia",0],
  ["Gunung Kinabalu berada di?","Malaysia","Indonesia","Filipina","Thailand",0],
  ["Kota Beijing adalah ibu kota?","Tiongkok","Jepang","Korea","Taiwan",0],
  ["Kota Seoul adalah ibu kota?","Korea Selatan","Korea Utara","Jepang","Tiongkok",0],
  ["Kota Ottawa adalah ibu kota?","Kanada","Amerika Serikat","Meksiko","Brasil",0],
  ["Kota Brasilia adalah ibu kota?","Brasil","Argentina","Chile","Peru",0],
  ["Kota Kairo terkenal dengan?","Piramida","Colosseum","Taj Mahal","Petra",0],
  ["Kota Paris terkenal dengan?","Menara Eiffel","Menara Pisa","Big Ben","Sydney Opera House",0],
  ["Kota Rio de Janeiro terkenal dengan?","Kristus Penebus","Colosseum","Taj Mahal","Petra",0],
  ["Gunung Aconcagua berada di?","Argentina","Chili","Peru","Kanada",0],
  ["Gunung Denali berada di?","Amerika Serikat","Kanada","Rusia","Jepang",0],
  ["Sungai Gangga dianggap suci di?","India","Thailand","Vietnam","Mesir",0],
  ["Sungai Nil mengalir ke?","Laut Tengah","Samudra Pasifik","Samudra Hindia","Laut Merah",0],
  ["Negara ASEAN yang bukan beribu kota di daratan?","Singapura","Indonesia","Malaysia","Thailand",0],
  ["Koordinat terdiri dari?","Lintang dan bujur","Utara dan selatan","Timur dan barat","Derajat dan menit",0]
];

const ICON = {
  flag:'<svg viewBox="0 0 24 24"><path d="M4 21V4m0 1h13l-3 4 3 4H4"/></svg>',
  city:'<svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V9h6v12M11 21V5h8v16M7 12h2m-2 4h2m6-8h2m-2 4h2m-2 4h2"/></svg>',
  landmark:'<svg viewBox="0 0 24 24"><path d="M3 20h18M5 20l7-15 7 15M9 20l3-7 3 7"/></svg>',
  question:'<svg viewBox="0 0 24 24"><path d="M9 9a3 3 0 1 1 4 2.8c-.7.4-1 1-1 1.7v.5M12 17h.01"/></svg>',
  trophy:'<svg viewBox="0 0 24 24"><path d="M7 4h10v5a5 5 0 0 1-10 0V4Zm0 2H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4m-3 5v4m-5 0h10"/></svg>'
};

const BADGES = [
  ["first","Jalan Pertama","Selesaikan satu putaran"],
  ["flag10","Pembaca Bendera","10 bendera benar"],
  ["city5","Mata Kota","5 kota benar"],
  ["geo5","Penjejak","5 tempat benar"],
  ["perfect","Tanpa Noda","Nilai sempurna satu putaran"],
  ["streak5","Rentetan","5 jawaban benar beruntun"],
  ["total50","Pelajar Lapangan","50 jawaban benar"],
  ["locati5","Penempat","5 lokasi Set Locati tepat"]
];

let S = load();
let TAB = "home";
let Q = null;
let timer = null;

function load(){
  try{return Object.assign({correct:0,played:0,best:0,streak:0,locatiGood:0,badges:{}},JSON.parse(localStorage.getItem("gqgo")||"{}"));}
  catch(e){return {correct:0,played:0,best:0,streak:0,badges:{}};}
}
function save(){localStorage.setItem("gqgo",JSON.stringify(S));}
function shuffle(a){return a.slice().sort(()=>Math.random()-0.5);}
function el(id){return document.getElementById(id);}
function esc(t){return String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));}

function closeIntro(){el("intro").style.display="none";}

function render(){
  const v=el("view");
  if(TAB==="home") v.innerHTML=home();
  if(TAB==="latih") v.innerHTML=latih();
  if(TAB==="prestasi") v.innerHTML=prestasi();
  if(TAB==="tentang") v.innerHTML=tentang();
  document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on",b.dataset.tab===TAB));
  if(Q){ if(Q.kind==="locati") showLocati(); else showQuestion(); }
}

function home(){
  return `
  <div class="hero"><div class="gridline"></div></div>
  <div class="card">
    <div class="kicker">Catatan lapangan</div>
    <h2>Lima cara berlatih.</h2>
    <p>Pilih satu. Tiap putaran berisi sepuluh soal. Jawaban tersimpan di perangkat ini.</p>
    <div class="stat"><span>Total benar</span><b>${S.correct}</b></div>
    <div class="stat"><span>Putaran selesai</span><b>${S.played}</b></div>
    <div class="stat"><span>Nilai terbaik</span><b>${S.best}</b></div>
  </div>
  <div class="grid">
    <button class="tile" onclick="start('flag')"><span class="num">01 / BENDERA</span>${ICON.flag}<b>Tebak Bendera</b><small>Bentuk negara, pilih nama yang tepat.</small></button>
    <button class="tile" onclick="start('city')"><span class="num">02 / KOTA</span>${ICON.city}<b>City Guesser</b><small>Foto kota. Tebak nama kotanya.</small></button>
    <button class="tile" onclick="start('landmark')"><span class="num">03 / TEMPAT</span>${ICON.landmark}<b>Geo Guesser</b><small>Foto landmark dan keajaiban dunia.</small></button>
    <button class="tile" onclick="start('question')"><span class="num">04 / SOAL</span>${ICON.question}<b>Bank Soal</b><small>Gunung, sungai, ibukota, ASEAN, dan lagi.</small></button>
    <button class="tile" onclick="start('locati')"><span class="num">05 / PETA</span>${ICON.landmark}<b>Set Locati</b><small>Taruh pin di peta sedekat mungkin ke lokasi foto.</small></button>
  </div>`;
}

function latih(){
  return `
  <div class="card">
    <div class="kicker">Daftar latihan</div>
    <h2>Pilih modul.</h2>
    <p>Soal diambil dari pustaka GeogQuiz. Foto diambil dari Wikipedia saat online.</p>
  </div>
  <div class="card"><button class="btn" onclick="start('flag')">Tebak Bendera</button></div>
  <div class="card"><button class="btn" onclick="start('city')">City Guesser</button></div>
  <div class="card"><button class="btn" onclick="start('landmark')">Geo Guesser</button></div>
  <div class="card"><button class="btn" onclick="start('question')">Bank Soal</button></div>
  <div class="card"><button class="btn" onclick="start('locati')">Set Locati — Tebak Titik di Peta</button></div>
  <div class="card"><button class="btn alt" onclick="TAB='home';render()">Kembali</button></div>`;
}

function prestasi(){
  const cards=BADGES.map(([id,name,desc])=>{
    const got=!!S.badges[id];
    return `<div class="badge ${got?'':'lock'}">${ICON.trophy}<b style="font-family:Georgia,serif;font-size:13px">${name}</b><small>${got?'TERCAPAI':desc}</small></div>`;
  }).join("");
  return `<div class="card"><div class="kicker">Rekam jejak</div><h2>Prestasi.</h2><p>${Object.keys(S.badges).filter(k=>S.badges[k]).length} dari ${BADGES.length} tercapai.</p><div class="badge-grid">${cards}</div></div>`;
}

function tentang(){
  return `<div class="card"><div class="kicker">Tentang aplikasi</div><h2>GeogQuiz GO.</h2>
  <p>Aplikasi geografi yang dipasang dari browser sebagai PWA. Tidak memakai Android SDK, tidak memakai emoji, tidak memakai gambar buatan AI.</p>
  <p>Dibuat oleh Farhat Akila rafie. Data foto berasal dari Wikipedia/Wikimedia dan bendera dari flagcdn.</p>
  <p style="color:var(--red)">Field Edition / 2026</p>
  <button class="btn alt" onclick="TAB='home';render()">Kembali</button></div>`;
}

async function wikiThumb(page){
  try{
    const r=await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(page));
    const d=await r.json();
    return d.thumbnail ? d.thumbnail.source : null;
  }catch(e){return null;}
}

function build(kind){
  const items=shuffle(FLAGS).slice(0,10);
  if(kind==="flag") return items.map(([code,name])=>({
    q:"Bendera negara apa ini?", image:"https://flagcdn.com/w320/"+code+".png",
    options:shuffle([name,...shuffle(FLAGS.filter(f=>f[1]!==name)).slice(0,2).map(f=>f[1])]), answer:name
  }));
  if(kind==="city") return shuffle(CITIES).slice(0,10).map(city=>({
    q:"Kota apa ini?", page:city,
    options:shuffle([city,...shuffle(CITIES.filter(c=>c!==city)).slice(0,2)]), answer:city
  }));
  if(kind==="landmark") return shuffle(LANDMARKS).slice(0,10).map(item=>({
    q:"Tempat apa ini?", page:item[0], manual:item[1],
    options:shuffle([item[1],...shuffle(LANDMARKS.filter(l=>l[1]!==item[1])).slice(0,2).map(l=>l[1])]), answer:item[1]
  }));
  return shuffle(QUESTIONS).slice(0,10).map(item=>({
    q:item[0], options:shuffle([item[1],item[2],item[3],item[4]]), answer:item[1]
  }));
}

async function start(kind){
  if(kind==="locati"){ return startLocati(); }
  TAB="quiz";
  Q={kind,items:build(kind),i:0,score:0,answered:false,roundStreak:0};
  el("view").innerHTML='<div class="card"><div class="kicker">Menyiapkan</div><h2>Memuat soal.</h2><p>Sedang menyiapkan putaran...</p></div>';
  await Promise.all(Q.items.map(async it=>{if(it.page) it.image=await wikiThumb(it.page);}));
  showQuestion();
}

function haversine(lat1,lon1,lat2,lon2){
  const R=6371, dLat=(lat2-lat1)*Math.PI/180, dLon=(lon2-lon1)*Math.PI/180;
  const a=Math.sin(dLat/2)**2+Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
  return Math.round(2*R*Math.asin(Math.sqrt(a)));
}

async function startLocati(){
  TAB="quiz";
  const place=PLACES[Math.floor(Math.random()*PLACES.length)];
  Q={kind:"locati",place,image:await wikiThumb(place[1]),pin:null};
  showLocati();
}

function showLocati(){
  const p=Q.place;
  const img=Q.image||"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400"><rect width="800" height="400" fill="#d8d3c6"/><text x="400" y="215" text-anchor="middle" font-family="Georgia,serif" font-size="34" fill="#0f1c2e">${esc(p[0])}</text></svg>`
  );
  el("view").innerHTML=`
  <div class="card">
    <div class="qhead"><span>SET LOCATI</span><span>${esc(p[4])}</span></div>
    <div class="figure"><img src="${esc(img)}" alt="gambar lokasi"><div class="cross"></div><div class="scan"></div></div>
    <div class="question">Di titik mana tempat ini berada?</div>
    <p style="font-size:11px;color:var(--muted)">Klik peta untuk menaruh pin, lalu kirim.</p>
    <div id="locmap"></div>
    <div style="height:10px"></div>
    <button class="btn" id="sendLoc" disabled onclick="submitLocati()">KIRIM LOKASI</button>
  </div>`;
  const map=L.map("locmap",{zoomControl:true}).setView([20,20],2);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
    maxZoom:18,attribution:"OpenStreetMap"
  }).addTo(map);
  map.on("click",function(e){
    if(Q.pin) map.removeLayer(Q.pin);
    Q.pin=L.marker(e.latlng).addTo(map);
    const b=el("sendLoc"); b.disabled=false;
  });
}

function submitLocati(){
  if(!Q||!Q.pin) return;
  const p=Q.place, ll=Q.pin.getLatLng();
  const km=haversine(ll.lat,ll.lng,p[2],p[3]);
  const score=Math.max(0,Math.round(100-km/25));
  if(km<250){S.correct++;S.locatiGood++;S.streak++;}else{S.streak=0;}
  S.played++; if(score>S.best) S.best=score;
  if(S.locatiGood>=5) S.badges.locati5=true;
  save();
  const detail=coordsInfo(p,ll);
  el("view").innerHTML=`
  <div class="card">
    <div class="kicker">Hasil Set Locati</div>
    <h2>${score} dari 100.</h2>
    <div class="stat"><span>Jarak dari titik asli</span><b>${km} km</b></div>
    <div class="stat"><span>Lokasi sebenarnya</span><b>${esc(p[0])}</b></div>
    <div class="stat"><span>Koordinat asli</span><b>${p[2]}, ${p[3]}</b></div>
    <div class="stat"><span>Pin kamu</span><b>${ll.lat.toFixed(2)}, ${ll.lng.toFixed(2)}</b></div>
    <div style="margin:10px 0">${detail}</div>
    <div class="row">
      <button class="btn" onclick="start('locati')">Lagi</button>
      <button class="btn alt" onclick="Q=null;TAB='home';render()">Beranda</button>
    </div>
  </div>`;
  Q=null;
}

function coordsInfo(p,ll){
  const earth=`https://earth.google.com/web/@${p[2]},${p[3]},500a,0d,0h,0t,0r`;
  return `<a href="${earth}" target="_blank" style="color:var(--red);font-size:11px">BUKA DI GOOGLE EARTH</a>`;
}

function showQuestion(){
  if(!Q) return;
  if(Q.i>=Q.items.length){finish();return;}
  const it=Q.items[Q.i];
  const cross=`<div class="cross"></div><div class="scan"></div>`;
  const label=it.manual||it.page||"GEOQUIZ";
  const fallback="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400">`+
    `<rect width="800" height="400" fill="#d8d3c6"/>`+
    `<g stroke="#0f1c2e" stroke-opacity=".14">`+
    Array.from({length:16},(_,i)=>`<path d="M${i*50} 0V400"/><path d="M0 ${i*25}H800"/>`).join("")+`</g>`+
    `<text x="400" y="215" text-anchor="middle" font-family="Georgia,serif" font-size="34" fill="#0f1c2e">${esc(label)}</text>`+
    `<text x="400" y="250" text-anchor="middle" font-family="monospace" font-size="14" fill="#c8442c">ARSIP GEOQUIZ</text></svg>`
  );
  const fig=`<div class="figure"><img src="${esc(it.image||fallback)}" alt="gambar soal" onerror="this.style.display='none'">${cross}</div>`;
  const opts=it.options.map((o,i)=>`<button class="opt" onclick="answer(${i})"><span class="ch">${"ABCD"[i]}</span>${esc(o)}</button>`).join("");
  el("view").innerHTML=`
  <div class="card">
    <div class="qhead"><span>PUTARAN ${String(Q.i+1).padStart(2,'0')} / ${Q.items.length}</span><span>SKOR ${Q.score}</span></div>
    <div class="meter"><i style="width:${(Q.i/Q.items.length)*100}%"></i></div>
    <div class="question">${esc(it.q)}</div>
    ${fig}
    <div class="kicker" style="margin-bottom:8px">Pilih satu jawaban</div>
    ${opts}
  </div>`;
  Q.answered=false;
  clearInterval(timer);
  let left=15;
  timer=setInterval(()=>{left--;if(left<=0){clearInterval(timer);if(!Q.answered)answer(-1);}},1000);
}

function answer(index){
  if(!Q||Q.answered) return;
  Q.answered=true; clearInterval(timer);
  const it=Q.items[Q.i];
  const chosen=index>=0?it.options[index]:null;
  const right=chosen===it.answer;
  if(right){Q.score++;S.correct++;S.streak++;Q.roundStreak++;}
  else{S.streak=0;}
  document.querySelectorAll(".opt").forEach((b,i)=>{
    b.disabled=true;
    if(it.options[i]===it.answer) b.classList.add("right");
    else if(i===index) b.classList.add("wrong");
  });
  setTimeout(()=>{Q.i++;showQuestion();},900);
}

function finish(){
  clearInterval(timer);
  S.played++;
  if(Q.score>S.best) S.best=Q.score;
  const pct=Math.round(Q.score/Q.items.length*100);
  if(Q.score>0) S.badges.first=true;
  if(Q.kind==="flag"&&Q.score>=10) S.badges.flag10=true;
  if(Q.kind==="city"&&Q.score>=5) S.badges.city5=true;
  if(Q.kind==="landmark"&&Q.score>=5) S.badges.geo5=true;
  if(pct===100) S.badges.perfect=true;
  if(Q.roundStreak>=5) S.badges.streak5=true;
  if(S.correct>=50) S.badges.total50=true;
  save();
  const kind=Q.kind;
  el("view").innerHTML=`
  <div class="card">
    <div class="kicker">Hasil putaran</div>
    <h2>${Q.score} dari ${Q.items.length} benar.</h2>
    <div class="stat"><span>Nilai</span><b>${pct}</b></div>
    <div class="stat"><span>Rentetan terbaik</span><b>${Q.roundStreak}</b></div>
    <div class="row">
      <button class="btn" onclick="start('${kind}')">Ulangi</button>
      <button class="btn alt" onclick="Q=null;TAB='home';render()">Beranda</button>
    </div>
  </div>`;
  Q=null;
}

document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{Q=null;clearInterval(timer);TAB=b.dataset.tab;render();});
if(localStorage.getItem("gqgo-intro")!=="1"){
  localStorage.setItem("gqgo-intro","1");
}else{el("intro").style.display="none";}
render();

if("serviceWorker" in navigator){
  navigator.serviceWorker.register("sw.js").catch(()=>{});
}
