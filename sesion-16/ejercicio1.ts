function duplicarPrecio(precio: number): void {
    precio = precio * 2;
    console.log(`Precio duplicado dentro de la función: $${precio.toFixed(2)}`);
}

// Variable original
let precioOriginal: number = 15.50;

console.log("=== Duplicación del precio ===");
console.log(`Precio antes de la función: $${precioOriginal.toFixed(2)}`);

duplicarPrecio(precioOriginal);

console.log(`Precio después de la función: $${precioOriginal.toFixed(2)}`);