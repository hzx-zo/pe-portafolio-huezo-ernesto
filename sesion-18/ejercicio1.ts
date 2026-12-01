function calcularFactorial(numero: number): number {
    if (numero < 0 || !Number.isInteger(numero)) {
        throw new Error("El número debe ser un entero no negativo.");
    }

    // Caso base
    if (numero === 0 || numero === 1) {
        return 1;
    }

    // Llamada recursiva
    return numero * calcularFactorial(numero - 1);
}

// Prueba de la función
console.log("=== Cálculo del factorial ===");
console.log(`El factorial de 4 es: ${calcularFactorial(4)}`);
console.log(`El factorial de 5 es: ${calcularFactorial(5)}`);