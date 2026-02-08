const enter = Number(document.getElementById("inpute").value);
const resultat = document.querySelector('p');
const bouton = document.querySelector('#but');
const debuter = document.querySelector('#recommence');

let aleatoire = Math.floor(Math.random() * 100) + 1;

function clique(){
    const enter = Number(document.getElementById("inpute").value);
    if(enter === aleatoire){
        resultat.classList.toggle('active');
       resultat.textContent = "Felicitation";
    }
    else if (enter < aleatoire && enter > 0){
       resultat.classList.toggle('active');
       resultat.textContent = "Trop petit";
    }
    else if (enter > aleatoire && enter <= 100){
        resultat.classList.toggle('active');
       resultat.textContent = "Trop grand";
    }
    else if (enter > 100){
        resultat.classList.toggle('active');
       resultat.textContent = "Tu t'est egarer ou quoi ?";
    }
    else if (enter < 0){
        resultat.classList.toggle('active');
       resultat.textContent = "T'est bizarre !";
    }
}

bouton.addEventListener('click', () => {
    clique();
})

debuter.addEventListener('click', () => {
    window.location.reload();
})

