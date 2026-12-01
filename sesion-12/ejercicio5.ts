function construirMensaje(...fragmentos: string[]): string {
    return fragmentos.join(" ");
}

// Pruebas de la función
let mensaje1 = construirMensaje("Bienvenido", "a", "la", "Universidad", "de", "Oriente");
let mensaje2 = construirMensaje("El", "registro", "ha", "sido", "completado");

console.log("=== Construcción de mensajes ===");
console.log(mensaje1);
console.log(mensaje2);