type Orden = [string, number, number];

function calcularTotal(orden: Orden): void {
    const producto = orden[0];
    const precio = orden[1];
    const cantidad = orden[2];

    const total = precio * cantidad;

    console.log("Producto:", producto);
    console.log("Precio unitario: $", precio.toFixed(2));
    console.log("Cantidad:", cantidad);
    console.log("Total a pagar: $", total.toFixed(2));
}

const compra: Orden = ["Pupusas revueltas", 0.75, 6];

calcularTotal(compra);