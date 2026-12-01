function calcularPromedio(...notas: number[]): number {
    if (notas.length === 0) {
        return 0;
    }

    let suma = 0;

    for (let nota of notas) {
        suma += nota;
    }

    return suma / notas.length;
}

// Pruebas de la función
console.log("=== Promedio de notas ===");
console.log(`Promedio de 3 notas: ${calcularPromedio(8, 9, 10).toFixed(2)}`);
console.log(`Promedio de 4 notas: ${calcularPromedio(7, 8, 9, 10).toFixed(2)}`);
console.log(`Promedio sin notas: ${calcularPromedio().toFixed(2)}`);