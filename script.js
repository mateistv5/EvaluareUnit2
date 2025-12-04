
let currentSlideIndex = 1;
let slideshowInterval = null;

function changeSlide(n) {
    showSlide(currentSlideIndex += n);
}

function currentSlide(n) {
    showSlide(currentSlideIndex = n);
}

function showSlide(n) {
    let slides = document.getElementsByClassName("slide-image");
    let dots = document.getElementsByClassName("dot");
    
    if (n > slides.length) {
        currentSlideIndex = 1;
    }
    if (n < 1) {
        currentSlideIndex = slides.length;
    }
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active");
    }
    
    slides[currentSlideIndex - 1].style.display = "block";
    dots[currentSlideIndex - 1].classList.add("active");
}

function startAutoSlideshow() {
    if (slideshowInterval) {
        clearInterval(slideshowInterval);
        slideshowInterval = null;
        return;
    }
    
    slideshowInterval = setInterval(() => {
        changeSlide(1);
    }, 3000);
}

showSlide(currentSlideIndex);

document.addEventListener('DOMContentLoaded', function() {
    let h2 = document.querySelector('#monitorizare h2');
    if (h2) {
        h2.addEventListener('dblclick', startAutoSlideshow);
    }
});