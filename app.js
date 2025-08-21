let numeroMaximo = 10;
let NumeroSecreto;
let intentos = 1;
let listaNumerosSorteados = [];

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    if(elementoHTML) elementoHTML.innerHTML = texto;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function generalNumeroSecreto(){
    if(listaNumerosSorteados.length >= numeroMaximo){
        asignarTextoElemento('.texto__parrafo','Ya se sortearon todos los números posibles');
        return null;
    }

    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    if(listaNumerosSorteados.includes(numeroGenerado)){
        return generalNumeroSecreto(); // buscar uno nuevo
    } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del Número secreto');
    asignarTextoElemento('.texto__parrafo', `Indica un número del 1 al ${numeroMaximo}`);

    NumeroSecreto = generalNumeroSecreto();

    if (NumeroSecreto === null) {
        document.querySelector('#reiniciar').setAttribute('disabled', true);
        return;
    }

    intentos = 1;
    limpiarCaja();
    document.querySelector('#reiniciar').setAttribute('disabled', true);
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    if (isNaN(numeroDeUsuario) || numeroDeUsuario < 1 || numeroDeUsuario > numeroMaximo) {
        asignarTextoElemento('.texto__parrafo', `Ingresa un número válido entre 1 y ${numeroMaximo}`);
        return;
    }

    if(numeroDeUsuario === NumeroSecreto){
        asignarTextoElemento('.texto__parrafo', `¡Acertaste el número en ${intentos} ${(intentos === 1 ? 'vez' : 'veces')}!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        asignarTextoElemento('.texto__parrafo', numeroDeUsuario > NumeroSecreto ? 'El número es menor' : 'El número es mayor');
        intentos++;
        limpiarCaja();
    }
}

function reiniciarJuego(){
    condicionesIniciales();
}

// Iniciar juego al cargar la página
condicionesIniciales();
