let conteo = 0;
const contadorElemento = document.getElementById('contador');
const botonIncrementar = document.getElementById('botonIncrementar');
const botonDecrementar = document.getElementById('botonDecrementar');

function actualizarContador(valor) {
    conteo += valor;
    contadorElemento.textContent = conteo;
    if (conteo >= 10) {
        contadorElemento.classList.add('alerta-rojo');
    } else {
        contadorElemento.classList.remove('alerta-rojo');
    }
}

botonIncrementar.addEventListener('click', function() {
    actualizarContador(1);
});
botonDecrementar.addEventListener('click', function() {
    actualizarContador(-1);
});