const esNumeroPar = (numero: number): boolean => {
    return numero % 2 === 0;
};

// Prueba de la función
let numeros = [2, 5, 8, 11, 14];

console.log("=== Verificación de números ===");

for (let numero of numeros) {
    if (esNumeroPar(numero)) {
        console.log(`${numero} es un número par.`);
    } else {
        console.log(`${numero} es un número impar.`);
    }
}