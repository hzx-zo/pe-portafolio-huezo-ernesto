// Arreglo tipado de productos
const productos: string[] = [
    "Teclado",
    "Mouse",
    "Monitor",
    "Laptop",
    "Audífonos"
];

// Recorrido con for...of
console.log("--- INVENTARIO DE LA TIENDA ---");

for (const producto of productos) {
    console.log(producto);
}