// Función que recibe un arreglo como único argumento
function sumarArreglo(numeros: number[]): number {
    let suma = 0;

    for (let numero of numeros) {
        suma += numero;
    }

    return suma;
}

// Función que recibe números mediante parámetros rest
function sumarRest(...numeros: number[]): number {
    let suma = 0;

    for (let numero of numeros) {
        suma += numero;
    }

    return suma;
}

// Valores utilizados en ambas funciones
let valores = [10, 20, 30, 40];

// Prueba de la función que recibe un arreglo
let resultado1 = sumarArreglo([10, 20, 30, 40]);

// Prueba de la función que recibe argumentos separados
let resultado2 = sumarRest(10, 20, 30, 40);

// Utilizando el operador de propagación (spread)
let resultado3 = sumarRest(...valores);

console.log("=== Comparación de funciones ===");
console.log(`Suma mediante arreglo: ${resultado1}`);
console.log(`Suma mediante parámetros rest: ${resultado2}`);
console.log(`Suma mediante propagación: ${resultado3}`);