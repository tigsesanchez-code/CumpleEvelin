/*==================================================
    CUMPLE EVELIN
    SCRIPT DEFINITIVO
==================================================*/


// ======================================
// ELEMENTOS
// ======================================

const inicio = document.getElementById("inicio");
const cumple = document.getElementById("cumple");
const galeria = document.getElementById("galeria");
const carta = document.getElementById("carta");
const finalPantalla = document.getElementById("final");

const contador = document.getElementById("countdown");

const musica = document.getElementById("musica");

const polaroids = document.querySelectorAll(".polaroid");

const textoCarta = document.getElementById("textoCarta");

const firma = document.getElementById("firma");

const snoopyFinal = document.getElementById("snoopyFinal");
const easterEgg = document.getElementById("easterEgg");
const cerrarEgg = document.getElementById("cerrarEgg");
const ultimoMensaje = document.getElementById("ultimoMensaje");
let clicksSnoopy = 0;
// ======================================
// CONFIGURACIÓN
// ======================================

// PARA HACER PRUEBAS
// const FECHA = Date.now() + 10000;

// FECHA REAL

const FECHA = new Date("July 9, 2026 00:00:00").getTime();

const VELOCIDAD = 35;

const ESPERA_FELICITACION = 7000;

const ESPERA_ENTRE_FOTOS = 1300;


// ======================================
// CARTA
// ======================================

const CARTA = `Hola Evelin, mi amor

Hoy quería regalarte algo diferente.

No algo que pudieses comprar.

Sino un pequeño rincón hecho solamente para ti.

Cada una de estas fotos representa un momento que guardaré siempre con muchísimo cariño.

Gracias por aparecer en mi vida.

Gracias por hacer que incluso los días normales se conviertan en recuerdos preciosos.

Ojalá este sea el primero de los muchísimos cumpleaños que podamos celebrar juntos.

Nunca dejes de sonreír.

Porque tu sonrisa es mi motor para seguir dia a dia

A pesar de que mis actitudes a veces.

Nunca olvides que siempre te voy a querer con todo el alma.

Y que espero pasar toda mi vida contigo.

Feliz cumpleaños, mi amor.

Te quiero muchísimo. 💛`;

const FIRMA = `Con todo mi cariño,
Rubén 💛`;

// ======================================
// INICIO
// ======================================

window.addEventListener("load", iniciarPagina);
snoopyFinal.addEventListener("click",()=>{

    clicksSnoopy++;

    if(clicksSnoopy>=3){

        easterEgg.classList.remove("hidden");

        clicksSnoopy=0;

    }

});

cerrarEgg.addEventListener("click",()=>{

    easterEgg.classList.add("hidden");

});

let intervalo;


// ======================================
// COMENZAR
// ======================================

function iniciarPagina(){

    actualizarContador();

    intervalo = setInterval(actualizarContador,1000);

}


// ======================================
// CONTADOR
// ======================================

function actualizarContador(){

    const ahora = Date.now();

    const diferencia = FECHA - ahora;

    if(diferencia<=0){

        clearInterval(intervalo);

        contador.textContent = "00d 00h 00m 00s";

        iniciarExperiencia();

        return;

    }

    const dias =
    Math.floor(diferencia/(1000*60*60*24));

    const horas =
    Math.floor((diferencia%(1000*60*60*24))/(1000*60*60));

    const minutos =
    Math.floor((diferencia%(1000*60*60))/(1000*60));

    const segundos =
    Math.floor((diferencia%(1000*60))/1000);

    contador.textContent =
    `${dias}d ${String(horas).padStart(2,"0")}h ${String(minutos).padStart(2,"0")}m ${String(segundos).padStart(2,"0")}s`;

}


// ======================================
// EXPERIENCIA
// ======================================

function iniciarExperiencia(){

    desaparecerInicio();

}


// ======================================
// PORTADA
// ======================================

function desaparecerInicio(){

    inicio.classList.add("fade-out");

    setTimeout(()=>{

        inicio.classList.add("hidden");
        inicio.classList.remove("fade-out");

        mostrarCumple();

    },1500);

}


// ======================================
// FELICITACIÓN
// ======================================

function mostrarCumple(){

    cumple.classList.remove("hidden");
    cumple.classList.add("fade-in");

    iniciarMusica();

    lanzarConfeti();

    setTimeout(()=>{

        mostrarGaleria();

    }, ESPERA_FELICITACION);

}


    /*=========================================
=              GALERÍA                    =
=========================================*/

function mostrarGaleria(){

    cumple.classList.remove("fade-in");
    cumple.classList.add("fade-out");

    setTimeout(()=>{

        cumple.classList.add("hidden");
        cumple.classList.remove("fade-out");
        galeria.classList.remove("hidden");
        galeria.classList.add("fade-in");

        // Reiniciar las polaroids
        polaroids.forEach(polaroid => {

            polaroid.classList.remove("visible");

        });

        mostrarPolaroids();

    },1500);

}


/*=========================================
=        APARICIÓN POLAROIDS              =
=========================================*/

function mostrarPolaroids(){

    polaroids.forEach(polaroid=>{

        polaroid.classList.remove("visible");

    });

    polaroids.forEach((polaroid,index)=>{

        setTimeout(()=>{

            polaroid.classList.add("visible");

        },index*ESPERA_ENTRE_FOTOS);

    });

    const tiempoTotal =
        polaroids.length*ESPERA_ENTRE_FOTOS + 4000;

    setTimeout(()=>{

        ocultarGaleria();

    },tiempoTotal);

}


/*=========================================
=          OCULTAR GALERÍA               =
=========================================*/

function ocultarGaleria(){

    galeria.classList.remove("fade-in");
    galeria.classList.add("fade-out");

    setTimeout(()=>{

        galeria.classList.add("hidden");
        galeria.classList.remove("fade-out");

        mostrarCarta();

    },1500);

}


/*=========================================
=              CARTA                     =
=========================================*/

function mostrarCarta(){

    firma.classList.remove("visible");

    textoCarta.innerHTML = "";

    carta.classList.remove("hidden");

    carta.classList.remove("fade-out");
    carta.classList.add("fade-in");

    escribirCarta();

}


/*=========================================
=       MÁQUINA DE ESCRIBIR              =
=========================================*/

function escribirCarta(){

    let indice = 0;

    escribir();

    function escribir(){

        if(indice >= CARTA.length){

        mostrarFirma();

        return;

    }

        const letra = CARTA[indice];

       if(letra === "\n"){

    textoCarta.innerHTML += "<br>";

}else{

    textoCarta.innerHTML += letra;

}

        indice++;

        let pausa = VELOCIDAD;

        switch(letra){

            case ".":
                pausa = 420;
                break;

            case ",":
                pausa = 180;
                break;

            case "\n":
                pausa = 120;
                break;

            case "!":
            case "?":
                pausa = 350;
                break;

        }

        setTimeout(escribir,pausa);

    }

}


/*=========================================
=             FIRMA                      =
=========================================*/

function mostrarFirma(){

    firma.classList.add("visible");

    firma.innerHTML = "";

    let indice = 0;

    escribirFirma();

    function escribirFirma(){

        if(indice >= FIRMA.length){

            setTimeout(()=>{

                mostrarFinal();

            },3000);

            return;

        }

        const letra = FIRMA[indice];

        if(letra === "\n"){

            firma.innerHTML += "<br>";

        }else{

            firma.innerHTML += letra;

        }

        indice++;

        setTimeout(escribirFirma,40);

    }

}


// ======================================
// MÚSICA
// ======================================

function iniciarMusica(){

    musica.volume = 0;

    musica.play().catch(()=>{

        console.log("Audio bloqueado por el navegador.");

    });

    let volumen = 0;

const fadeInterval = setInterval(()=>{

    volumen += 0.02;

    if(volumen >= 0.35){

        volumen = 0.35;

        clearInterval(fadeInterval);

    }

    musica.volume = volumen;

},120);

}


// ======================================
// CONFETI
// ======================================

function lanzarConfeti(){

    const fin = Date.now()+4500;

    const lluvia = setInterval(()=>{

        if(Date.now()>fin){

            clearInterval(lluvia);

            return;

        }

        confetti({

            particleCount:8,

            spread:80,

            startVelocity:28,

            origin:{

                x:Math.random(),

                y:Math.random()*0.45

            }

        });

    },220);

}


/*=========================================
=          PANTALLA FINAL                =
=========================================*/

function mostrarFinal(){

    carta.classList.remove("fade-in");
    carta.classList.add("fade-out");

    setTimeout(()=>{

        carta.classList.add("hidden");
        carta.classList.remove("fade-out");

        finalPantalla.classList.remove("hidden");
        finalPantalla.classList.remove("fade-out");
        finalPantalla.classList.add("fade-in");

        animacionFinal();

    },1500);

}


/*=========================================
=          ANIMACIÓN FINAL               =
=========================================*/

function animacionFinal(){

    setTimeout(()=>{

        snoopyFinal.classList.add("visible");

    },500);

    setTimeout(()=>{

        bajarMusica();

    },3000);

}


/*=========================================
=        BAJAR VOLUMEN                   =
=========================================*/

function bajarMusica(){

    const fadeInterval = setInterval(()=>{

        musica.volume = Math.max(0, musica.volume - 0.02);

        if(musica.volume <= 0){

    musica.volume = 0;

    musica.pause();

    clearInterval(fadeInterval);

    setTimeout(()=>{

    mostrarUltimoMensaje();

},2000);

}

    },150);

}function mostrarUltimoMensaje(){

    ultimoMensaje.classList.remove("hidden");

    ultimoMensaje.classList.add("fade-in");

    setTimeout(()=>{

        ultimoMensaje.classList.remove("fade-in");
        ultimoMensaje.classList.add("fade-out");

    },6000);

}
//=========================================
// FIN DEL SCRIPT
//=========================================