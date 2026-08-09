console.log("V60")
console.log("kyoto drip")
console.log("Siphon")
console.log("Prensa Francesa")

//Lista de metodos, esto es un array
const metodos = ["V60", "Kyoto drip", "Siphon", "Prensa Francesa"]
//Instruccion que recorre la lista y que hace algo con cada elemento
for (const metodo of metodos) {
    console.log(metodo)
}
//Ejemplo de bucle de reservas del dia
const reservasDelDia = [2, 1, 2, 1, 2];
let totalTazas = 0;

for ( const cantidad of reservasDelDia) {
    totalTazas = totalTazas + cantidad;
}
console.log(totalTazas);
