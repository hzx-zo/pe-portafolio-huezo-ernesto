function calcularAhorro(dias: number): number {
    if (!Number.isInteger(dias) || dias < 0) {
        throw new Error("La cantidad de días debe ser un entero no negativo.");
    }

    // Caso base
    if (dias === 0) {
        return 0;
    }

    // Llamada recursiva
    return dias + calcularAhorro(dias - 1);
}

// Pruebas de la función
console.log("=== Ahorro acumulado ===");
console.log(`Ahorro en 5 días: $${calcularAhorro(5)}`);
console.log(`Ahorro en 10 días: $${calcularAhorro(10)}`);
console.log(`Ahorro en 0 días: $${calcularAhorro(0)}`);