// Arreglo de estudiantes
const estudiantes: string[] = [
    "Ana López",
    "Carlos Pérez",
    "María García",
    "José Ramírez",
    "Pedro Flores"
];

// Recorrido con for tradicional
console.log("--- LISTADO DE ESTUDIANTES ---");

for (let i = 0; i < estudiantes.length; i++) {
    console.log("Lista #" + (i + 1) + ": " + estudiantes[i]);
}