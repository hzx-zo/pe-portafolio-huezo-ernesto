// Arreglo de notas
const notas: number[] = [8.5, 5.0, 6.0, 9.0, 4.5, 7.0, 3.5];

// Nota mínima de aprobación
const notaMinima: number = 6.0;

// Contador de aprobados
let aprobados: number = 0;

// Recorrido con for...of
for (const nota of notas) {
    if (nota >= notaMinima) {
        aprobados++;
    }
}

// Mostrar resultado
console.log("--- CONTEO DE APROBADOS ---");
console.log("Cantidad de estudiantes:", notas.length);
console.log("Nota mínima:", notaMinima);
console.log("Estudiantes aprobados:", aprobados);