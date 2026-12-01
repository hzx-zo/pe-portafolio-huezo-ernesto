function obtenerPrimero<T>(elementos: T[]): T {
    return elementos[0];
}

// Arreglo de nombres
let nombres: string[] = ["Carlos", "María", "José"];

// Arreglo de correlativos
let correlativos: number[] = [101, 102, 103];

// Pruebas de la función
let primerNombre = obtenerPrimero(nombres);
let primerCorrelativo = obtenerPrimero(correlativos);

console.log("=== Elementos iniciales ===");
console.log(`Primer usuario: ${primerNombre}`);
console.log(`Primer correlativo: ${primerCorrelativo}`);