const boutton = document.querySelector('button');

function couleur() {
    let randomColor = Math.floor(Math.random() * 16777215);

    return '#' + randomColor.toString(16).padStart(6, '0');
}

function couleur2() {
    let randomColor = Math.floor(Math.random() * 16777215);

    return '#' + randomColor.toString(16).padStart(6, '0');
}


boutton.addEventListener('click', () => {
    const newColor = couleur();
    const newColor2 = couleur()
    boutton.style.background = newColor;
    boutton.style.color = newColor2;
})