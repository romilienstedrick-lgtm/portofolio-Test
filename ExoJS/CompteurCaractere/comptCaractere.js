const inpute = document.querySelector('input');
const depart = document.getElementById('depart-caract');

let compteur = 0;

inpute.addEventListener('keydown', (Event) => {
    if(Event.key === 'Backspace'){
        if( compteur > 0){
            compteur--;
        }

    }
    else if(Event.key.length === 1){
        compteur++;
    }
    depart.textContent = compteur;
})

 

