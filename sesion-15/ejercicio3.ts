function identidad<T>(dato: T): T {
    return dato;
}

// Pruebas con diferentes tipos de datos
let dui = identidad("01234567-8");
let carnet = identidad(20260123);
let solvencia = identidad(true);

console.log("=== Función identidad ===");
console.log(`DUI: ${dui}`);
console.log(`Carnet: ${carnet}`);
console.log(`Solvencia: ${solvencia}`);