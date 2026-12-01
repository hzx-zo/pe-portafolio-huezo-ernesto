type Producto = [string, string, number, number];

const inventario: Producto[] = [
    ["SKU001", "Martillo", 8.50, 10],
    ["SKU002", "Destornillador", 4.25, 15],
    ["SKU003", "Alicate", 6.75, 8],
    ["SKU004", "Cinta métrica", 3.50, 12]
];

let valorTotal = 0;

console.log("=== REPORTE DE INVENTARIO ===");

for (const producto of inventario) {
    const codigo = producto[0];
    const nombre = producto[1];
    const precio = producto[2];
    const stock = producto[3];

    const subtotal = precio * stock;
    valorTotal += subtotal;

    console.log(`${codigo} | ${nombre} | Precio: $${precio.toFixed(2)} | Stock: ${stock} | Subtotal: $${subtotal.toFixed(2)}`);
}

console.log("Valor total del inventario: $" + valorTotal.toFixed(2));