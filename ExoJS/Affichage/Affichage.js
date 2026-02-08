const affiche = document.querySelector('h1');
const btn1 = document.querySelector('.btn1');
const btn2 = document.querySelector('.btn2');

function boutton(choix) {
    if(choix === 'btn1'){
        affiche.style.display = 'block';
    }else if(choix === 'btn2'){
        affiche.style.display = 'none';
    }
}

btn1.addEventListener('click', () =>{
    boutton('btn1');
})

btn2.addEventListener('click', () =>{
    boutton('btn2');
})