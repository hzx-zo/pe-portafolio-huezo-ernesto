// 1. Mostrar encabezado del sistema
function mostrarEncabezado(): void {
    console.log("================================");
    console.log("     SISTEMA DE REGISTRO DE VENTAS");
    console.log("================================");
}

// 2. Validar o convertir el precio ingresado
function validarPrecio(precio: number): number {
    if (isNaN(precio) || precio <= 0) {
        return 0;
    }

    return precio;
}

// 3. Clasificar el tipo de cliente
function clasificarCliente(tipo: string): number {
    switch (tipo.toLowerCase()) {
        case "frecuente":
            return 0.10;
        case "vip":
            return 0.15;
        default:
            return 0;
    }
}

// 4. Calcular el total de la venta
function calcularTotal(precio: number, descuento: number): number {
    return precio - (precio * descuento);
}

// 5. Mostrar resumen final
function mostrarResumen(
    precio: number,
    tipoCliente: string,
    descuento: number,
    total: number
): void {
    console.log("=== RESUMEN DE LA VENTA ===");
    console.log(`Precio original: $${precio.toFixed(2)}`);
    console.log(`Tipo de cliente: ${tipoCliente}`);
    console.log(`Descuento aplicado: ${(descuento * 100)}%`);
    console.log(`Total a pagar: $${total.toFixed(2)}`);
}

// Ejecución del programa
mostrarEncabezado();

let precioIngresado: number = 250;
let tipoCliente: string = "vip";

let precioValidado = validarPrecio(precioIngresado);

if (precioValidado > 0) {
    let descuento = clasificarCliente(tipoCliente);
    let total = calcularTotal(precioValidado, descuento);

    mostrarResumen(precioValidado, tipoCliente, descuento, total);
} else {
    console.log("Error: el precio ingresado no es válido.");
}