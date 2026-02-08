// const age = [5, 11, 58, 12, 45, 10];
// for (let i = 0; i < age.length; i++){
//     if(age[i] < 18){
//         console.log("Vous ete mineur", age[i]);        
//     }else if (age[i] >= 18){
//         console.log("Vous ete majeur", age[i]);
        
//     }
// }

// let multiplication = (n) => {
//     for(let i = 0; i <= 10; i++){
//         let calcule = `${n} x ${i} = ${n * i}`
//         console.log(calcule);
//     }

// };

// (multiplication(5));

let count = 0;

const test = document.querySelector('h1');
const bouton1 = document.querySelector('.btn-1');
const bouton2 = document.querySelector('.btn-2');
// test.style.color = 'red';

function bout(type){
    if(type===bouton1){
       count += 1;
       test.textContent = count;
    }else if(type === bouton2){
        count -= 1;
        test.textContent = count;
    }
};

bouton1.addEventListener('click', () => {
    bout(bouton1);
})

bouton2.addEventListener('click', () => {
    bout(bouton2);
})



