// Simulador de una cola de atención al cliente
// Simula una cola de atención al cliente donde los clientes llegan y 
// son atendidos uno por uno. Tienes una lista inicial de clientes en espera y 
// un bucle que los atiende de a uno. Realiza lo siguiente:
// 1.
// Mientras haya clientes en la cola, atiende a cada uno y muéstralo por consola.
// 2.
// Si el nombre del cliente es "VIP", muéstralo con prioridad indicando un mensaje especial.
// 3.
// Al final, muestra cuántos clientes fueron atendidos en total.
// Lista inicial de clientes: ["Ana", "Carlos", "VIP", "Sofía", "Juan"].

let clientes = ["Ana", "Carlos", "VIP", "Sofía", "Juan"];

let contadorClientes = 0;

clientes[0] ="VIP";
clientes[2] = "Ana";

console.log(clientes);

for (let i = 0; i < clientes.length; i++) {
    let cliente = clientes[i];
    if (cliente === "VIP") {
        console.log("Es un cliente importante");
    } else {
        console.log(`El cliente atendido es ${cliente}`);
    }
  contadorClientes++
  console.log(contadorClientes);
}

console.log("Fueron atendidos " + contadorClientes + " clientes");

