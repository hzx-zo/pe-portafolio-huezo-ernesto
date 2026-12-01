// Arreglo de libros
const libros: string[] = [
    "Clean Code",
    "Introducción a JavaScript",
    "Fundamentos de Bases de Datos",
    "Redes de Computadoras"
];

// =====================================
// RECORRIDO CON FOR
// =====================================
console.log("--- RECORRIDO CON FOR ---");

for (let i = 0; i < libros.length; i++) {
    console.log(libros[i]);
}

// =====================================
// RECORRIDO CON FOR...OF
// =====================================
console.log("\n--- RECORRIDO CON FOR...OF ---");

for (const libro of libros) {
    console.log(libro);
}

// =====================================
// RECORRIDO CON FOREACH()
// =====================================
console.log("\n--- RECORRIDO CON FOREACH() ---");

libros.forEach(libro => {
    console.log(libro);
});