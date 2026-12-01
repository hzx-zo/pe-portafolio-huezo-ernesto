// Interfaz
interface Solicitud {
    id: number;
    estudiante: string;
    problema: string;
}

// Solicitudes iniciales
const solicitudes: Solicitud[] = [
    { id: 1, estudiante: "Ana López", problema: "Error en Visual Studio Code" },
    { id: 2, estudiante: "Carlos Pérez", problema: "Problema de conexión" },
    { id: 3, estudiante: "María García", problema: "Error de impresión" },
    { id: 4, estudiante: "José Ramírez", problema: "Falla del sistema" }
];

// Agregar solicitud al final
solicitudes.push({
    id: 5,
    estudiante: "Pedro Flores",
    problema: "Problema con el teclado"
});

// Agregar solicitud urgente al inicio
solicitudes.unshift({
    id: 6,
    estudiante: "Laura Hernández",
    problema: "Equipo sin acceso a internet"
});

console.log("Solicitudes registradas:", solicitudes);

// Atender primera solicitud con shift()
const atendida = solicitudes.shift();

if (atendida) {
    console.log("\nSolicitud atendida:", atendida.estudiante);
}

// Retirar última solicitud con pop()
const retirada = solicitudes.pop();

if (retirada) {
    console.log("Solicitud retirada:", retirada.estudiante);
}

// Insertar solicitud prioritaria en índice 1
solicitudes.splice(1, 0, {
    id: 7,
    estudiante: "Roberto Díaz",
    problema: "Error crítico en servidor"
});

// Retirar solicitud del índice 3
const removida = solicitudes.splice(3, 1);

if (removida.length > 0) {
    console.log("Solicitud derivada:", removida[0].estudiante);
}

// Obtener próximas dos solicitudes con slice()
const proximas = solicitudes.slice(0, 2);

console.log("\nPróximas solicitudes:", proximas);
console.log("Fila completa:", solicitudes);