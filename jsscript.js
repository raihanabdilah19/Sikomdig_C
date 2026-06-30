console.log("SIKOMDIG Desa Cibunian Ready");

// =====================================
// SIKOMDIG DESA CIBUNIAN
// SCRIPT.JS
// =====================================

// ==========================
// MENU AKTIF OTOMATIS
// ==========================

document.addEventListener("DOMContentLoaded", function(){

const currentPage =
window.location.pathname.split("/").pop();

const menuLinks =
document.querySelectorAll(".sidebar a");

menuLinks.forEach(link=>{

const href =
link.getAttribute("href");

if(href === currentPage){

link.parentElement.classList.add("active");

}

});

});

// ==========================
// JAM DAN TANGGAL
// ==========================

function updateDateTime(){

const now = new Date();

const hari = [
"Minggu",
"Senin",
"Selasa",
"Rabu",
"Kamis",
"Jumat",
"Sabtu"
];

const bulan = [
"Januari",
"Februari",
"Maret",
"April",
"Mei",
"Juni",
"Juli",
"Agustus",
"September",
"Oktober",
"November",
"Desember"
];

const tanggal =
`${hari[now.getDay()]},
${now.getDate()}
${bulan[now.getMonth()]}
${now.getFullYear()}`;

const jam =
now.toLocaleTimeString("id-ID");

const tanggalEl =
document.getElementById("tanggal");

const jamEl =
document.getElementById("jam");

if(tanggalEl){
tanggalEl.innerHTML = tanggal;
}

if(jamEl){
jamEl.innerHTML = jam;
}

}

setInterval(updateDateTime,1000);
updateDateTime();

// ==========================
// CUACA OTOMATIS
// DESA CIBUNIAN
// ==========================

async function getWeather(){

try{

const response =
await fetch(
"https://api.open-meteo.com/v1/forecast?latitude=-6.74&longitude=106.56&current_weather=true"
);

const data =
await response.json();

const temp =
data.current_weather.temperature;

const code =
data.current_weather.weathercode;

let icon = "☀️";
let desc = "Cerah";

if(code >=1 && code <=3){

icon = "⛅";
desc = "Berawan";

}

if(code >=45 && code <=48){

icon = "🌫️";
desc = "Berkabut";

}

if(code >=51){

icon = "🌧️";
desc = "Hujan";

}

document.getElementById("temperature")
.innerHTML =
temp + "°C";

document.getElementById("weather-desc")
.innerHTML =
desc;

document.getElementById("weather-icon")
.innerHTML =
icon;

}catch(error){

document.getElementById("temperature")
.innerHTML =
"--°C";

document.getElementById("weather-desc")
.innerHTML =
"Offline";

}

}

getWeather();

setInterval(
getWeather,
600000
);

// ==========================
// ANIMASI COUNTER
// ==========================

const counters =
document.querySelectorAll(
".summary-card h1"
);

counters.forEach(counter=>{

const target =
parseInt(
counter.innerText.replace(/\D/g,"")
);

if(!isNaN(target)){

let count = 0;

const speed =
target / 80;

const updateCounter = ()=>{

if(count < target){

count += speed;

counter.innerText =
Math.floor(count);

requestAnimationFrame(
updateCounter
);

}else{

counter.innerText =
target;

}

};

updateCounter();

}

});

// ==========================
// NOTIFIKASI
// ==========================

const notif =
document.querySelector(".notif");

if(notif){

notif.addEventListener(
"click",
function(){

alert(
"🔔 Anda memiliki 3 notifikasi baru dari sistem SIKOMDIG."
);

}
);

}

// ==========================
// TOMBOL HERO
// ==========================

const heroBtn =
document.querySelector(
".hero button"
);

if(heroBtn){

heroBtn.addEventListener(
"click",
function(){

window.location.href =
"edukasi.html";

}
);

}

// ==========================
// SEMUA BUTTON CARD
// ==========================

document
.querySelectorAll(".card-box button")
.forEach(btn=>{

btn.addEventListener(
"click",
function(){

const text =
this.innerText;

if(text.includes("Profil")){

window.location.href =
"profil.html";

}

else if(text.includes("QR")){

window.location.href =
"qr.html";

}

else if(text.includes("Laporan")){

window.location.href =
"laporan.html";

}

else if(text.includes("Baca")){

window.location.href =
"edukasi.html";

}

}
);

});

// ==========================
// DETAIL KOMPOSTER
// ==========================

document
.querySelectorAll(
".komposter-card button"
)
.forEach(btn=>{

btn.addEventListener(
"click",
function(){

const nama =
this.parentElement
.querySelector("h3")
.innerText;

alert(
"Detail informasi " +
nama +
" akan ditampilkan."
);

}
);

});

// ==========================
// BERITA
// ==========================

document
.querySelectorAll(
".berita-card button"
)
.forEach(btn=>{

btn.addEventListener(
"click",
function(){

alert(
"Artikel berita sedang dibuka..."
);

}
);

});

// ==========================
// HOVER CARD EFFECT
// ==========================

document
.querySelectorAll(
".summary-card,.feature-card,.card-box,.pangan-card,.komposter-card,.berita-card,.kontak-card"
)
.forEach(card=>{

card.addEventListener(
"mouseenter",
()=>{

card.style.transform =
"translateY(-5px)";

}
);

card.addEventListener(
"mouseleave",
()=>{

card.style.transform =
"translateY(0px)";

}
);

});

// ==========================
// SCROLL HALUS
// ==========================

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{

anchor.addEventListener(
"click",
function(e){

e.preventDefault();

document
.querySelector(
this.getAttribute("href")
)
.scrollIntoView({

behavior:"smooth"

});

}
);

});

// ==========================
// WELCOME MESSAGE
// ==========================

window.onload = function(){

setTimeout(()=>{

console.log(
"SIKOMDIG Desa Cibunian Siap Digunakan"
);

},1000);

};

// ==========================
// STATUS ONLINE
// ==========================

window.addEventListener(
"online",
()=>{

console.log(
"Internet Terhubung"
);

}
);

window.addEventListener(
"offline",
()=>{

alert(
"⚠ Internet Terputus"
);

}
);

// ==========================
// FOOTER TAHUN OTOMATIS
// ==========================

const footer =
document.querySelector("footer");

if(footer){

footer.innerHTML +=
"<br>© " +
new Date().getFullYear() +
" SIKOMDIG Desa Cibunian";

}

const chartCanvas =
document.getElementById("statistikChart");

if(chartCanvas){

new Chart(chartCanvas,{

type:"bar",

data:{

labels:[
"Jan",
"Feb",
"Mar",
"Apr",
"Mei",
"Jun"
],

datasets:[{

label:"Sampah Terolah (Kg)",

data:[
120,
180,
150,
220,
260,
300
]

}]

}

});

}

