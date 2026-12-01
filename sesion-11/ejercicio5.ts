function buscarCursos(texto: string, limite: number = 5): void {
    console.log(`Buscando cursos relacionados con: ${texto}`);
    console.log(`Se pueden mostrar hasta ${limite} resultados.`);
}

// Pruebas de la función
buscarCursos("Programación");
buscarCursos("Bases de datos", 10);