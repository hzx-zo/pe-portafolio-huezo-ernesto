function calcularDescuento(precio: number, porcentaje: number = 10): number {
    return precio - (precio * porcentaje / 100);
}

// Pruebas de la función
let compra1 = calcularDescuento(100);
let compra2 = calcularDescuento(200, 20);

console.log("=== Descuentos de la librería ===");
console.log(`Compra con descuento predeterminado: $${compra1.toFixed(2)}`);
console.log(`Compra con descuento del 20%: $${compra2.toFixed(2)}`);