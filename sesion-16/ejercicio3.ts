function aumentarPreciosDirectamente(precios: number[]): void {
    for (let i = 0; i < precios.length; i++) {
        precios[i] += 0.25;
    }
}

// Arreglo original
let preciosA: number[] = [1.50, 2.00, 3.25];

console.log("=== Alternativa A ===");
console.log("Antes del aumento:", preciosA);

aumentarPreciosDirectamente(preciosA);

console.log("Después del aumento:", preciosA);