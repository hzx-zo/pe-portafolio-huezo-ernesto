function calcularPrecioFinal(precioBase: number, impuesto?: number): number {
    if (impuesto !== undefined) {
        return precioBase + (precioBase * impuesto / 100);
    }

    return precioBase;
}

// Pruebas de la función
let precio1 = calcularPrecioFinal(100);
let precio2 = calcularPrecioFinal(100, 13);

console.log("=== Precio final de productos ===");
console.log(`Precio sin impuesto: $${precio1.toFixed(2)}`);
console.log(`Precio con impuesto del 13%: $${precio2.toFixed(2)}`);