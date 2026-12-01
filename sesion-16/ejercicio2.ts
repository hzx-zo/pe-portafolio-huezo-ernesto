const presentes: string[] = ["Ana", "Carlos", "Mario"];

function agregarEstudiante(estudiantes: string[]): void {
    estudiantes.push("José");
}

// Estado inicial
console.log("=== Registro de asistencia ===");
console.log("Antes de la función:", presentes);

// Llamada a la función
agregarEstudiante(presentes);

// Estado final
console.log("Después de la función:", presentes);
console.log(`Cantidad de estudiantes: ${presentes.length}`);