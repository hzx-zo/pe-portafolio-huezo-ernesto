function contarCaracteres(cadena: string): number {
    // Caso base
    if (cadena === "") {
        return 0;
    }

    // Llamada recursiva
    return 1 + contarCaracteres(cadena.substring(1));
}

// Pruebas de la función
console.log("=== Conteo recursivo de caracteres ===");
console.log(`Caracteres de UNIVO2026: ${contarCaracteres("UNIVO2026")}`);
console.log(`Caracteres de TypeScript: ${contarCaracteres("TypeScript")}`);
console.log(`Caracteres de una cadena vacía: ${contarCaracteres("")}`);