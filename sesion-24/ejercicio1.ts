// ==========================================
// SESIÓN 24: SOLICITUDES DE UNA BIBLIOTECA
// ==========================================

// 1. REPRESENTAR LAS SOLICITUDES

interface SolicitudPrestamo {
    id: number;
    estudiante: string;
    libro: string;
    categoria: string;
}

// Arreglo inicial de solicitudes
const solicitudes: SolicitudPrestamo[] = [
    { id: 1, estudiante: "Ana López", libro: "Introducción a TypeScript", categoria: "Tecnología" },
    { id: 2, estudiante: "Carlos Pérez", libro: "Cálculo Diferencial", categoria: "Matemáticas" },
    { id: 3, estudiante: "María García", libro: "Fundamentos de Redes", categoria: "Tecnología" }
];

console.log("========== SOLICITUDES INICIALES ==========");
console.log(solicitudes);


// ==========================================
// 2. REGISTRAR Y ATENDER SOLICITUDES
// ==========================================

// Agregar una solicitud al final
solicitudes.push({
    id: 4,
    estudiante: "José Ramírez",
    libro: "Historia de El Salvador",
    categoria: "Historia"
});

// Incorporar una solicitud prioritaria al inicio
solicitudes.unshift({
    id: 5,
    estudiante: "Pedro Flores",
    libro: "Programación Orientada a Objetos",
    categoria: "Tecnología"
});

// Mostrar el orden antes de atender
console.log("\n========== ORDEN ANTES DE ATENDER ==========");
console.log(solicitudes);

// Retirar la primera solicitud con shift()
const atendida = solicitudes.shift();

// Comprobar si existe la solicitud atendida
if (atendida) {
    console.log("\n========== SOLICITUD ATENDIDA ==========");
    console.log("Estudiante:", atendida.estudiante);
    console.log("Libro:", atendida.libro);
} else {
    console.log("No hay solicitudes pendientes.");
}


// ==========================================
// 3. CONSULTAR SOLICITUDES PENDIENTES
// ==========================================

// Función de búsqueda por identificador
function buscarSolicitud(id: number): SolicitudPrestamo | undefined {
    return solicitudes.find(solicitud => solicitud.id === id);
}

// Buscar una solicitud existente
const resultado1 = buscarSolicitud(3);

if (resultado1) {
    console.log("\n========== SOLICITUD ENCONTRADA ==========");
    console.log(resultado1);
} else {
    console.log("Solicitud no encontrada.");
}

// Buscar una solicitud inexistente
const resultado2 = buscarSolicitud(99);

if (resultado2) {
    console.log("\n========== SOLICITUD ENCONTRADA ==========");
    console.log(resultado2);
} else {
    console.log("\nSolicitud con ID 99 no encontrada.");
}

// Filtrar solicitudes de Tecnología
const solicitudesTecnologia = solicitudes.filter(
    solicitud => solicitud.categoria === "Tecnología"
);

// Mostrar arreglo filtrado
console.log("\n========== SOLICITUDES DE TECNOLOGÍA ==========");
console.log(solicitudesTecnologia);


// ==========================================
// 4. COMPROBAR LOS RESULTADOS
// ==========================================

// Cantidad antes de mostrar la comparación
const cantidadAntesFiltro = solicitudes.length;

// Mostrar arreglo final
console.log("\n========== ARREGLO FINAL ==========");
console.log(solicitudes);

// Cantidad de solicitudes pendientes
console.log("Solicitudes pendientes:", solicitudes.length);

// Comparar cantidades
console.log("\n========== COMPARACIÓN DEL FILTRO ==========");
console.log("Cantidad antes del filtro:", cantidadAntesFiltro);
console.log("Cantidad filtrada:", solicitudesTecnologia.length);
console.log("Cantidad original después del filtro:", solicitudes.length);