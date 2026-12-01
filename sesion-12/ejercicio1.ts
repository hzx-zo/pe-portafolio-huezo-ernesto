function sumarCalificaciones(...calificaciones: number[]): number {
    let suma = 0;

    for (let nota of calificaciones) {
        suma += nota;
    }

    return suma;
}

// Pruebas de la función
console.log("=== Suma de calificaciones ===");
console.log(`Total de 2 calificaciones: ${sumarCalificaciones(8, 9)}`);
console.log(`Total de 3 calificaciones: ${sumarCalificaciones(7, 8, 10)}`);
console.log(`Total de 5 calificaciones: ${sumarCalificaciones(6, 7, 8, 9, 10)}`);