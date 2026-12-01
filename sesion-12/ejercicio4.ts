function obtenerMayorVenta(...ventas: number[]): number | undefined {
    if (ventas.length === 0) {
        return undefined;
    }

    let mayor = ventas[0];

    for (let venta of ventas) {
        if (venta > mayor) {
            mayor = venta;
        }
    }

    return mayor;
}

// Pruebas de la función
console.log("=== Mayor venta registrada ===");

let mayor1 = obtenerMayorVenta(100, 250, 180);
let mayor2 = obtenerMayorVenta(50, 500, 300, 700, 150);
let mayor3 = obtenerMayorVenta();

console.log(`Mayor venta del primer grupo: $${mayor1}`);
console.log(`Mayor venta del segundo grupo: $${mayor2}`);

if (mayor3 === undefined) {
    console.log("No se registraron ventas.");
}