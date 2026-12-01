// Arreglo de ventas
const ventas: number[] = [2.50, 3.00, 1.75, 4.25, 5.00, 2.00];

// Variable acumuladora
let total: number = 0;

// Recorrido con for...of
for (const venta of ventas) {
    total += venta;
}

// Mostrar total
console.log("--- TOTAL DE VENTAS ---");
console.log("Ventas registradas:", ventas.length);
console.log("Total recaudado: $" + total.toFixed(2));