// Arreglo de calificaciones
const calificaciones: number[] = [8.5, 9.0, 7.25, 10.0, 6.5];

// Recorrido con forEach()
console.log("--- REPORTE DE CALIFICACIONES ---");

calificaciones.forEach((calificacion, indice) => {
    console.log(`Estudiante #${indice + 1}: ${calificacion.toFixed(2)}`);
});