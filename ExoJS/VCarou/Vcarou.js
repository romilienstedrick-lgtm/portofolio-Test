const carou_image = document.querySelector('.carou-image');

const image = document.querySelectorAll('.carou-image img');

const prev = document.getElementById('prev');

const next = document.getElementById('next');

let index = 0;
const carSlide = 500;


prev.addEventListener('click', () => {
    index --;

    if(index < 0){
        index = image.length - 1;
    }

    carou_image.style.transform = `translateX(-${index * carSlide}px)`;
})

next.addEventListener('click', () => {
    index ++;

    if(index >= image.length){
        index = 0;
    }

    carou_image.style.transform = `translateX(-${index * carSlide}px)`;
})