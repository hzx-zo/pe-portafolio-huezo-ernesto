// Función utilizando any
function conservaDatoAny(dato: any): any {
    return dato;
}

// Función utilizando genérico
function conservaDatoGenerico<T>(dato: T): T {
    return dato;
}

// Pruebas con any
let datoAny1 = conservaDatoAny("Hola");
let datoAny2 = conservaDatoAny(25);
let datoAny3 = conservaDatoAny(true);

// Pruebas con genéricos
let datoGenerico1 = conservaDatoGenerico("Hola");
let datoGenerico2 = conservaDatoGenerico(25);
let datoGenerico3 = conservaDatoGenerico(true);

console.log("=== Pruebas con any ===");
console.log(datoAny1);
console.log(datoAny2);
console.log(datoAny3);

console.log("=== Pruebas con genéricos ===");
console.log(datoGenerico1);
console.log(datoGenerico2);
console.log(datoGenerico3);

// Operaciones con any
datoAny2.toUpperCase(); // No genera advertencia de tipo al compilar,
// pero provocará un error en ejecución porque es un número.

// Operaciones con genéricos
datoGenerico1.toUpperCase(); // Correcto, porque es string.

// datoGenerico2.toUpperCase(); // Error de compilación:
// un number no posee el método toUpperCase().

//Respuestas
//1. ¿En cuál versión TypeScript conserva información sobre el tipo?

//En la versión que utiliza genéricos (conservaDatoGenerico), ya que el tipo T se conserva desde el argumento recibido hasta el valor retornado.

//2. ¿En cuál versión podría pasar inadvertido un error?

//En la versión que utiliza any, debido a que TypeScript deja de comprobar las operaciones realizadas sobre ese dato, permitiendo errores que pueden aparecer durante la ejecución.

//3. ¿Qué ventajas ofrece el genérico?
//- Conserva la información del tipo de dato.
//- Permite reutilizar funciones con distintos tipos.
//- Facilita el autocompletado del editor.
//- Detecta operaciones incompatibles durante la compilación.
//- Evita recurrir a any y mantiene la seguridad de tipos.
//4. ¿Las dos funciones devuelven el mismo valor durante la ejecución?

//Sí. Ambas funciones retornan el mismo valor que reciben, sin modificarlo. La diferencia se encuentra en la comprobación y conservación de los tipos durante el desarrollo y la compilación.

//5. Si ambos devuelven el mismo valor, ¿por qué una alternativa es más segura?

//La función genérica es más segura porque TypeScript conserva el tipo de dato y puede detectar operaciones incompatibles antes de ejecutar el programa. En cambio, any desactiva gran parte de la comprobación de tipos, aumentando la posibilidad de errores.