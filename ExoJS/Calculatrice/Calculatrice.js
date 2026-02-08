const ecran_a_modifier = document.querySelector("p");

// Element  de type boutton de fonction
const clear = document.getElementById("clear");
const supprimer = document.getElementById("delete");
const addition = document.getElementById("addition");
const soustraction = document.getElementById("soustraction");
const multiplication = document.getElementById("multiplication");
const egaliter = document.getElementById("egalite");

// Element de type nombre a taper
const division = document.getElementById("division");
const un = document.getElementById("un");
const deux = document.getElementById("deux");
const trois = document.getElementById("trois");
const quatre = document.getElementById("quatre");
const cinq = document.getElementById("cinq");
const six = document.getElementById("six");
const sept = document.getElementById("sept");
const huit = document.getElementById("huit");
const neuf = document.getElementById("neuf");
const zero = document.getElementById("zero");

// Variable
let premierNombre;
let operateur; 
let deuxiemeEntreNombre;
let estNouveauNombre = true;


function addition_function(){
    addition.addEventListener('click', () => {
        premierNombre = Number(document.querySelector("p").textContent);
        operateur = "+";
        estNouveauNombre = true;
        ecran_a_modifier.textContent = "";
    })
}

function soustraction_function(){
    soustraction.addEventListener('click', () => {
        premierNombre = Number(document.querySelector("p").textContent);
        operateur = "-";
        estNouveauNombre = true;
        ecran_a_modifier.textContent = "";
    })
}

function multiplication_function(){
    multiplication.addEventListener('click', () => {
        premierNombre = Number(document.querySelector("p").textContent);
        operateur = "x";
        estNouveauNombre = true;
        ecran_a_modifier.textContent = "";
    })
}

function division_function(){
    division.addEventListener('click', () => {
        premierNombre = Number(document.querySelector("p").textContent);
        operateur = "/";
        estNouveauNombre = true;
        ecran_a_modifier.textContent = "";
    })
}

addition_function();
soustraction_function();
multiplication_function();
division_function();

// Fonction des boutton de fonction
function clique_boutton_fonction(){
    clear.addEventListener('click', () => {
      estNouveauNombre = true;
      ecran_a_modifier.textContent = "0";
    })

     supprimer.addEventListener('click', () => {
    if (ecran_a_modifier.textContent.length > 0) {
        ecran_a_modifier.textContent = ecran_a_modifier.textContent.slice(0, -1);
       }
       if(ecran_a_modifier.textContent.length == 0){
        ecran_a_modifier.textContent = "0"
        estNouveauNombre = true;
       }
    })

    egaliter.addEventListener('click', () => {
        let resultat;
        deuxiemeEntreNombre = Number(document.querySelector("p").textContent);
        ecran_a_modifier.textContent = "";

        if(operateur === "+"){
            resultat = premierNombre + deuxiemeEntreNombre;
            ecran_a_modifier.textContent = resultat;
        }

        else if(operateur === "-"){
            resultat = premierNombre - deuxiemeEntreNombre;
            ecran_a_modifier.textContent = resultat;
        }

        else if(operateur === "x"){
            resultat = premierNombre * deuxiemeEntreNombre;
            ecran_a_modifier.textContent = resultat;
        }

        else if(operateur === "/"){
            if(deuxiemeEntreNombre == 0){
                ecran_a_modifier.textContent = "erreur"
            }
            else{
               resultat = premierNombre / deuxiemeEntreNombre;
               ecran_a_modifier.textContent = resultat;
            }
        }
        estNouveauNombre = true;
    })
}


// Fonction des nombre a cliquer
function clique_boutton_nombre(){
    un.addEventListener('click', () => {
        if(estNouveauNombre){
            ecran_a_modifier.textContent = "1";
            estNouveauNombre = false;
        }else{
            ecran_a_modifier.textContent += "1"
        }
    })
    deux.addEventListener('click', () => {
        if(estNouveauNombre){
            ecran_a_modifier.textContent = "2";
            estNouveauNombre = false;
        }else{
            ecran_a_modifier.textContent += "2"
        }
    })
    trois.addEventListener('click', () => {
        if(estNouveauNombre){
            ecran_a_modifier.textContent = "3";
            estNouveauNombre = false;
        }else{
            ecran_a_modifier.textContent += "3"
        }
    })
    quatre.addEventListener('click', () => {
        if(estNouveauNombre){
            ecran_a_modifier.textContent = "4";
            estNouveauNombre = false;
        }else{
            ecran_a_modifier.textContent += "4"
        }
    })
    cinq.addEventListener('click', () => {
        if(estNouveauNombre){
            ecran_a_modifier.textContent = "5";
            estNouveauNombre = false;
        }else{
            ecran_a_modifier.textContent += "5"
        }
    })
    six.addEventListener('click', () => {
        if(estNouveauNombre){
            ecran_a_modifier.textContent = "6";
            estNouveauNombre = false;
        }else{
            ecran_a_modifier.textContent += "6"
        }
    })
    sept.addEventListener('click', () => {
        if(estNouveauNombre){
            ecran_a_modifier.textContent = "7";
            estNouveauNombre = false;
        }else{
            ecran_a_modifier.textContent += "7"
        }
    })
    huit.addEventListener('click', () => {
        if(estNouveauNombre){
            ecran_a_modifier.textContent = "8";
            estNouveauNombre = false;
        }else{
            ecran_a_modifier.textContent += "8"
        }
    })
    neuf.addEventListener('click', () => {
        if(estNouveauNombre){
            ecran_a_modifier.textContent = "9";
            estNouveauNombre = false;
        }else{
            ecran_a_modifier.textContent += "9"
        }
    })
    zero.addEventListener('click', () => {
        if(estNouveauNombre){
            ecran_a_modifier.textContent = "0";
            estNouveauNombre = false;
        }else{
            ecran_a_modifier.textContent += "0"
        }
    })
}

clique_boutton_nombre();
clique_boutton_fonction();


