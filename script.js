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

document.addEventListener("DOMContentLoaded", function(){

// ====================
// TANGGAL & JAM
// ====================

function updateDateTime(){

const now = new Date();

const hari = [
"Minggu","Senin","Selasa",
"Rabu","Kamis","Jumat","Sabtu"
];

const bulan = [
"Januari","Februari","Maret",
"April","Mei","Juni",
"Juli","Agustus","September",
"Oktober","November","Desember"
];

const tanggalText =
`${hari[now.getDay()]}, ${now.getDate()} ${bulan[now.getMonth()]} ${now.getFullYear()}`;

const jamText =
now.toLocaleTimeString("id-ID");

const tanggal =
document.getElementById("tanggal");

const jam =
document.getElementById("jam");

if(tanggal) tanggal.textContent = tanggalText;
if(jam) jam.textContent = jamText;

}

updateDateTime();
setInterval(updateDateTime,1000);

// ====================
// CUACA
// ====================

async function getWeather(){

try{

const response = await fetch(
"https://api.open-meteo.com/v1/forecast?latitude=-6.74&longitude=106.56&current_weather=true"
);

const data = await response.json();

const temp =
data.current_weather.temperature;

const code =
data.current_weather.weathercode;

let icon = "☀️";
let desc = "Cerah";

if(code >= 1 && code <= 3){
icon = "⛅";
desc = "Berawan";
}
else if(code >= 45 && code <= 48){
icon = "🌫️";
desc = "Berkabut";
}
else if(code >= 51){
icon = "🌧️";
desc = "Hujan";
}

const temperature =
document.getElementById("temperature");

const weatherDesc =
document.getElementById("weather-desc");

const weatherIcon =
document.getElementById("weather-icon");

if(temperature) temperature.textContent = temp + "°C";
if(weatherDesc) weatherDesc.textContent = desc;
if(weatherIcon) weatherIcon.textContent = icon;

}catch(error){

console.error(error);

}

}

getWeather();
setInterval(getWeather,600000);

});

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

const heroBtn = document.querySelector(".hero button");

if(heroBtn){
heroBtn.addEventListener("click", function(){
window.location.href = "edukasi.html";
});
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
],

backgroundColor:[
"#198754",
"#22c55e",
"#34d399",
"#16a34a",
"#4ade80",
"#15803d"
],

borderRadius:10
}]
},

options:{
responsive:true,

plugins:{
legend:{
display:true
}
},

scales:{
y:{
beginAtZero:true
}
}
}
});

}

// ==========================
// SCROLL TO TOP
// ==========================

const scrollBtn =
document.getElementById("scrollTopBtn");

if(scrollBtn){

window.addEventListener("scroll",()=>{

if(window.scrollY > 300){

scrollBtn.style.display = "block";

}else{

scrollBtn.style.display = "none";

}

});

scrollBtn.addEventListener("click",()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

});

}

<script>

function toggleLaporan(){
    const box = document.getElementById("laporanBox");
    box.style.display = box.style.display === "block" ? "none" : "block";
    load();
}

function getData(){
    return JSON.parse(localStorage.getItem("laporan")) || [];
}

function save(data){
    localStorage.setItem("laporan", JSON.stringify(data));
}

function tambahLaporan(){

    const judul = document.getElementById("judul").value.trim();

    if(!judul){
        alert("Isi judul!");
        return;
    }

    const data = getData();

    data.push({
        id: Date.now(),
        judul
    });

    save(data);

    document.getElementById("judul").value = "";

    load();
}

function load(){

    const list = document.getElementById("list");
    const data = getData();

    list.innerHTML = "";

    data.forEach(item => {

        list.innerHTML += `
            <div>
                <span>${item.judul}</span>
                <button onclick="hapus(${item.id})">Hapus</button>
            </div>
        `;

    });

}

function hapus(id){

    let data = getData();

    data = data.filter(x => x.id !== id);

    save(data);

    load();
}

document.addEventListener("DOMContentLoaded", load);

</script>

<script>

let editMode = false;

/* TOGGLE EDIT */
function toggleEditPangan(){

    editMode = !editMode;

    document.querySelectorAll(".angka, .editable").forEach(el=>{
        el.contentEditable = editMode;
    });

    if(editMode){
        alert("Mode edit aktif. Silakan ubah angka.");
    }else{
        savePangan();
        alert("Data tersimpan.");
    }
}

/* SIMPAN DATA */
function savePangan(){

    const data = {

        keluarga: document.querySelectorAll(".angka")[0].innerText,
        sampah: document.querySelectorAll(".editable")[0].innerText,
        kompos: document.querySelectorAll(".editable")[1].innerText,
        ton: document.querySelectorAll(".angka")[2].innerText,
        lahan: document.querySelectorAll(".angka")[3].innerText

    };

    localStorage.setItem("panganData", JSON.stringify(data));

}

/* LOAD DATA */
function loadPangan(){

    const data = JSON.parse(localStorage.getItem("panganData"));

    if(!data) return;

    document.querySelectorAll(".angka")[0].innerText = data.keluarga;
    document.querySelectorAll(".editable")[0].innerText = data.sampah;
    document.querySelectorAll(".editable")[1].innerText = data.kompos;
    document.querySelectorAll(".angka")[2].innerText = data.ton;
    document.querySelectorAll(".angka")[3].innerText = data.lahan;

    document.querySelectorAll(".progress-fill")[0].style.width = data.sampah + "%";
    document.querySelectorAll(".progress-fill")[1].style.width = data.kompos + "%";

}

/* AUTO LOAD */
document.addEventListener("DOMContentLoaded", loadPangan);

</script>

function logout(){
localStorage.removeItem("session");
window.location.href="login.html";
}

document.getElementById("adminNama").innerText = session.user;

localStorage.setItem("sikomdig_session", JSON.stringify({
    login: true,
    user: u,   // 👈 INI NAMA USER
    time: Date.now()
}));

document.addEventListener("click", function(e){

    const sidebar = document.querySelector(".sidebar");
    const menu = document.querySelector(".menu-toggle");

    if(
        window.innerWidth <= 768 &&
        !sidebar.contains(e.target) &&
        !menu.contains(e.target)
    ){
        sidebar.classList.remove("active");
    }

});

window.addEventListener("storage", function () {
    loadPangan();
    loadSettingsGlobal();
    loadCuaca();
});