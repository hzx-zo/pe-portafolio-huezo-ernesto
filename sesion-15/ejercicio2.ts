function invertirArreglo<T>(elementos: T[]): T[] {
    return elementos.slice().reverse();
}

// Arreglo de códigos
let codigos: string[] = ["D-101", "D-102", "D-103"];

// Arreglo de montos
let montos: number[] = [150, 300, 450];

// Pruebas de la función
let codigosInvertidos = invertirArreglo(codigos);
let montosInvertidos = invertirArreglo(montos);

console.log("=== Inversión de colecciones ===");
console.log("Códigos originales:", codigos);
console.log("Códigos invertidos:", codigosInvertidos);

console.log("Montos originales:", montos);
console.log("Montos invertidos:", montosInvertidos);