// To'y sanasi
let sana = new Date("August 15, 2026 18:00:00").getTime();


// Sanagich
setInterval(function () {

    let hozir = new Date().getTime();
    let farq = sana - hozir;

    let kun = Math.floor(farq / (1000 * 60 * 60 * 24));
    let soat = Math.floor((farq % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let daqiqa = Math.floor((farq % (1000 * 60 * 60)) / (1000 * 60));
    let soniya = Math.floor((farq % (1000 * 60)) / 1000);

    let timer = document.getElementById("timer");

    if(timer){
        timer.innerHTML =
        kun + " kun " +
        soat + " soat " +
        daqiqa + " daqiqa " +
        soniya + " soniya";
    }

},1000);



// Elementlar
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
const photo = document.querySelector(".photo");
const button = document.querySelector(".button");
const welcome = document.getElementById("welcome");
const openBtn = document.getElementById("openBtn");



// Musiqa
if(musicBtn){

musicBtn.addEventListener("click",function(){

    if(music.paused){

        music.play();
        musicBtn.innerHTML="🔊";
        musicBtn.classList.add("playing");

    }else{

        music.pause();
        musicBtn.innerHTML="🎵";
        musicBtn.classList.remove("playing");

    }

});

}



// Rasm ochish
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");


if(photo){

photo.addEventListener("click",function(){

    lightbox.style.display="flex";
    lightboxImg.src=photo.src;

});

}
const galleryImgs = document.querySelectorAll(".gallery-img");

galleryImgs.forEach(img => {

    img.addEventListener("click", function(){

        lightbox.style.display="flex";
        lightboxImg.src = img.src;

    });

});

if(lightbox){

lightbox.addEventListener("click",function(){

    lightbox.style.display="none";

});

}



// Manzil tugmasi
if(button){

button.addEventListener("click",function(){

    button.style.transform="scale(0.95)";

    setTimeout(function(){

        button.style.transform="scale(1)";

    },150);

});

}



// Kirish oynasi
if(openBtn){

openBtn.addEventListener("click",function(){

    welcome.classList.add("hide");

    setTimeout(function(){

        welcome.style.display="none";

    },800);


   music.play().then(()=>{

    if(musicBtn){
        musicBtn.innerHTML="🔊";
        musicBtn.classList.add("playing");
    }

}).catch(()=>{});

});

}


// ======================
// BETLAR ALMASHTIRISH
// ======================

const pages = document.querySelectorAll(".page");
const nextBtns = document.querySelectorAll(".next-btn");

let currentPage = 0;

if (pages.length) {
    pages[0].classList.add("show");
}

// Tugma bilan o'tish
nextBtns.forEach(btn => {
    btn.addEventListener("click", () => {

        if (currentPage < pages.length - 1) {
            pages[currentPage].classList.remove("show");
            currentPage++;
            pages[currentPage].classList.add("show");
        }

    });
});

// Telefon bilan surish

const container = document.querySelector(".container");

if (container) {

let startX = 0;

container.addEventListener("touchstart", (e)=>{

    if(e.target.closest(".gallery")) return;

    startX = e.touches[0].clientX;

},{passive:true});


container.addEventListener("touchend",(e)=>{

    if(e.target.closest(".gallery")) return;

    let endX = e.changedTouches[0].clientX;
    let diff = startX - endX;


    if(Math.abs(diff) < 60) return;


    pages[currentPage].classList.remove("show");


    if(diff > 0 && currentPage < pages.length-1){

        currentPage++;

    } else if(diff < 0 && currentPage > 0){

        currentPage--;

    }


    pages[currentPage].classList.add("show");


},{passive:true});

}