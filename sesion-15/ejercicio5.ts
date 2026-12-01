function procesarColeccion<T>(datos: T[]): {
    cantidad: number;
    mensaje: string;
} {
    return {
        cantidad: datos.length,
        mensaje: "Colección procesada correctamente."
    };
}

// Arreglos de diferentes tipos
let codigosBarras: string[] = ["75010001", "75010002", "75010003"];
let descripciones: string[] = ["Arroz", "Azúcar", "Frijoles"];
let existencias: boolean[] = [true, false, true];

// Procesamiento de las colecciones
let resultado1 = procesarColeccion(codigosBarras);
let resultado2 = procesarColeccion(descripciones);
let resultado3 = procesarColeccion(existencias);

console.log("=== Control de inventario ===");
console.log(resultado1);
console.log(resultado2);
console.log(resultado3);