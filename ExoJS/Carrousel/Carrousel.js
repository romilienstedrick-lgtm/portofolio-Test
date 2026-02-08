const track = document.querySelector('.carousel-track');

const slides = document.querySelectorAll('.carousel img');

const nextBtn = document.getElementById('next');

const prevBtn = document.getElementById('prev');

let index = 0;
const slideWidth = 300;

nextBtn.addEventListener('click', () => {
    index ++;

    if(index >= slides.length){
        index=0;
    }

    track.style.transform = `translateX(-${index * slideWidth}px)`;
});

prevBtn.addEventListener('click', () => {
    index --;

    if(index < 0){
        index= slides.length - 1; 
    }

    track.style.transform = `translateX(-${index * slideWidth}px)`;
});