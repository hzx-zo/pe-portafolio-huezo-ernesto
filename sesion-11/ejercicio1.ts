function saludarEstudiante(nombre: string, apellido?: string): void {
    if (apellido) {
        console.log(`Hola, ${nombre} ${apellido}. Bienvenido/a a la universidad.`);
    } else {
        console.log(`Hola, ${nombre}. Bienvenido/a a la universidad.`);
    }
}

// Pruebas de la función
saludarEstudiante("Carlos", "Hernández");
saludarEstudiante("María");