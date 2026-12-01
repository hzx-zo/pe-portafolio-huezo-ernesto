function registrarEstudiante(
    nombre: string,
    carrera: string = "Ingeniería en Desarrollo de Software"
): void {
    console.log(`Estudiante: ${nombre}`);
    console.log(`Carrera: ${carrera}`);
    console.log("--------------------------------");
}

// Pruebas de la función
registrarEstudiante("Carlos");
registrarEstudiante("María", "Ingeniería en Sistemas Informáticos");