function calcularPrecio (precioUnitario, cantidad) {
    const total = precioUnitario * cantidad;
    return total;
}
//function puedeReservar(cantidad) {
//    return  cantidad <= 2;
//}

function puedeReservar(tazasDisponibles) {
    return tazasDisponibles > 0;
}
//const botonReservar = document.querySelector("#boton-reservar");

//botonReservar.addEventListener("click", function(){
//    console.log("Acaba de realizar un clic")
//})

const botonReservar = document.querySelector("#boton-reservar");
const contadorDeTazas = document.querySelector("#contador-tazas")

botonReservar.addEventListener("click", function() {
    const tazasActuales = Number(contadorDeTazas.textContent);
    if(puedeReservar(tazasActuales)) {
        contadorDeTazas.textContent = tazasActuales - 1;
        alert("Reserva realizada")
    } else {
        botonReservar.textContent = "No hay cupos disponibles";
        botonReservar.disabled = true;
    }
})
