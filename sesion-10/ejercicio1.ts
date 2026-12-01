function calcularAreaRectangulo(largo: number, ancho: number): number {
    return largo * ancho;
}

// Prueba de la función
let area1 = calcularAreaRectangulo(5, 4);
let area2 = calcularAreaRectangulo(8, 6);

console.log("=== Cálculo de áreas ===");
console.log(`El área del primer espacio es: ${area1} m²`);
console.log(`El área del segundo espacio es: ${area2} m²`);