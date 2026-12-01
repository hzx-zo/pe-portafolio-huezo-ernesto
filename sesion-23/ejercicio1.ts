// Interfaces
interface Producto {
    id: number;
    nombre: string;
    precio: number;
    stock: number;
    categoria: string;
}

interface ItemCarrito {
    productoId: number;
    cantidad: number;
}

// Catálogo inicial
const catalogo: Producto[] = [
    { id: 1, nombre: "Teclado", precio: 25.00, stock: 10, categoria: "Accesorios" },
    { id: 2, nombre: "Mouse", precio: 15.00, stock: 8, categoria: "Accesorios" },
    { id: 3, nombre: "Monitor", precio: 180.00, stock: 5, categoria: "Pantallas" },
    { id: 4, nombre: "Laptop", precio: 750.00, stock: 3, categoria: "Computadoras" }
];

// Agregar producto con push()
catalogo.push({
    id: 5,
    nombre: "Audífonos",
    precio: 30.00,
    stock: 12,
    categoria: "Audio"
});

// Productos disponibles
const disponibles = catalogo.filter(producto => producto.stock > 0);

console.log("Productos disponibles:", disponibles);

// Función de búsqueda con find()
function buscarProducto(id: number): Producto | undefined {
    return catalogo.find(producto => producto.id === id);
}

// Simulación del carrito
const carrito: ItemCarrito[] = [
    { productoId: 1, cantidad: 2 },
    { productoId: 2, cantidad: 1 },
    { productoId: 5, cantidad: 3 }
];

// Generar detalle del pedido con map()
const detalle = carrito.map(item => {
    const producto = buscarProducto(item.productoId);

    if (!producto) {
        throw new Error(`Producto ${item.productoId} no encontrado`);
    }

    if (item.cantidad <= 0 || item.cantidad > producto.stock) {
        throw new Error(`Cantidad inválida para ${producto.nombre}`);
    }

    return {
        nombre: producto.nombre,
        cantidad: item.cantidad,
        subtotal: producto.precio * item.cantidad
    };
});

// Calcular total con reduce()
const total = detalle.reduce((acumulado, item) => acumulado + item.subtotal, 0);

// Descontar existencias con forEach()
carrito.forEach(item => {
    const producto = buscarProducto(item.productoId);

    if (producto) {
        producto.stock -= item.cantidad;
    }
});

// Mostrar pedido
console.log("\n--- DETALLE DEL PEDIDO ---");

detalle.forEach(item => {
    console.log(
        `${item.nombre} | Cantidad: ${item.cantidad} | Subtotal: $${item.subtotal.toFixed(2)}`
    );
});

console.log("Total a pagar: $" + total.toFixed(2));

// Existencias actualizadas
console.log("\n--- INVENTARIO ACTUALIZADO ---");

catalogo.forEach(producto => {
    console.log(`${producto.nombre}: ${producto.stock} unidades`);
});