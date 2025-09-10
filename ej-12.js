// Clasificación de palabras según su longitud
// Tienes una lista de palabras en una oración. Debes:
// 1.
// Dividir la oración en palabras individuales.
// 2.
// Clasificar las palabras en dos categorías:
// ▪
// Cortas (menos de 5 letras)
// ▪
// Largas (5 letras o más)
// 3.
// Mostrar ambas listas de palabras clasificadas.
// 4.
// La oración es: "JavaScript es un lenguaje poderoso y versátil".

let oracion = "Javascript es un lenguaje poderoso y versátil";

let dividida = oracion.split(" ");

console.log(dividida);

let palabra;

let palabrasCortas = [];
let palabrasLargas = [];


for (let i = 0; i < dividida.length; i++) {
    palabra = dividida[i]
    
    if (palabra.length > 5 ) {
        palabrasLargas.push(palabra);
    } else {
        palabrasCortas.push(palabra);
    }


}
console.log(dividida[1]);
console.log(palabrasLargas);
console.log(palabrasCortas);