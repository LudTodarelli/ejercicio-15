// Gestión de inventario de una tienda
// Eres encargado de una tienda y tienes un inventario inicial de productos. La lista de productos es:
// let inventario = ["Laptop", "Teclado", "Mouse", "Monitor"];
// Debes realizar las siguientes acciones:
// 1.
// Agregar un nuevo producto "Impresora" al inventario usando el método adecuado.
// 2.
// Comprobar si "Tablet" está en el inventario y mostrar un mensaje adecuado.
// 3.
// Eliminar el primer producto del inventario.
// 4.
// Mostrar la lista actualizada de productos en una sola cadena, separados por comas.

let inventario = ["Laptop", "Teclado", "Mouse", "Monitor"];

inventario.push("Impresora");

document.write (inventario + "<br>");

let tablet = inventario.indexOf("Tablet");

if (tablet === -1)
{
    document.write("Tablet no se encuentra en la lista <br>");
}

let eliminar = inventario.shift();

document.write(eliminar + "<br>");
document.write(inventario + "<br>");

let cadena = inventario.join( ",");

document.write(cadena);





