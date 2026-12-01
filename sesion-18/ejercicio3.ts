// Función recursiva para calcular Fibonacci
function fibonacci(posicion: number): number {
    if (!Number.isInteger(posicion) || posicion < 0) {
        throw new Error("La posición debe ser un entero no negativo.");
    }

    // Casos base
    if (posicion === 0) {
        return 0;
    }

    if (posicion === 1) {
        return 1;
    }

    // Llamada recursiva
    return fibonacci(posicion - 1) + fibonacci(posicion - 2);
}

// Función para mostrar los primeros N términos
function mostrarFibonacci(cantidad: number): void {
    if (!Number.isInteger(cantidad) || cantidad < 0) {
        throw new Error("La cantidad debe ser un entero no negativo.");
    }

    console.log(`=== Primeros ${cantidad} términos de Fibonacci ===`);

    for (let i = 0; i < cantidad; i++) {
        console.log(`Posición ${i}: ${fibonacci(i)}`);
    }
}

// Pruebas de la función
console.log(`Fibonacci en la posición 4: ${fibonacci(4)}`);

mostrarFibonacci(6);