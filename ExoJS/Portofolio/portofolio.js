    let typed = new Typed("#presentation-first", {
       strings:["RAMAMONJISOA Hugues Romilien Stedrick", "entrepreneur, developer web and mobile technologies"],
       typedSpeed: 100,
       backSpeed: 100,
       loop:true
    });

    const boutton = document.querySelector('.boutton');

    boutton.addEventListener('click', () => {
      alert("HI,  it's a simple test, the next portofolio will true");
    })