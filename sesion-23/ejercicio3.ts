// Interfaces
interface Taller {
    id: number;
    nombre: string;
    costo: number;
    cuposDisponibles: number;
}

interface Inscripcion {
    tallerId: number;
    cantidad: number;
}

// Catálogo inicial
const talleres: Taller[] = [
    { id: 1, nombre: "Programación Web", costo: 25.00, cuposDisponibles: 20 },
    { id: 2, nombre: "Redes Informáticas", costo: 30.00, cuposDisponibles: 15 },
    { id: 3, nombre: "Diseño Gráfico", costo: 20.00, cuposDisponibles: 0 },
    { id: 4, nombre: "Bases de Datos", costo: 35.00, cuposDisponibles: 10 }
];

// Agregar nuevo taller
talleres.push({
    id: 5,
    nombre: "Ciberseguridad",
    costo: 40.00,
    cuposDisponibles: 12
});

// Talleres con cupos
const talleresDisponibles = talleres.filter(taller => taller.cuposDisponibles > 0);

console.log("Talleres disponibles:", talleresDisponibles);

// Función de búsqueda
function buscarTaller(id: number): Taller | undefined {
    return talleres.find(taller => taller.id === id);
}

// Inscripciones simuladas
const inscripciones: Inscripcion[] = [
    { tallerId: 1, cantidad: 3 },
    { tallerId: 2, cantidad: 2 }
];

// Generar resumen con map()
const resumen = inscripciones.map(inscripcion => {
    const taller = buscarTaller(inscripcion.tallerId);

    if (!taller) {
        throw new Error(`Taller ${inscripcion.tallerId} no encontrado`);
    }

    if (inscripcion.cantidad <= 0 || inscripcion.cantidad > taller.cuposDisponibles) {
        throw new Error(`Cupos insuficientes para ${taller.nombre}`);
    }

    return {
        nombre: taller.nombre,
        participantes: inscripcion.cantidad,
        subtotal: taller.costo * inscripcion.cantidad
    };
});

// Calcular total con reduce()
const total = resumen.reduce((acumulado, item) => acumulado + item.subtotal, 0);

// Actualizar cupos con forEach()
inscripciones.forEach(inscripcion => {
    const taller = buscarTaller(inscripcion.tallerId);

    if (taller) {
        taller.cuposDisponibles -= inscripcion.cantidad;
    }
});

// Mostrar resumen
console.log("\n--- RESUMEN DE INSCRIPCIONES ---");

resumen.forEach(item => {
    console.log(
        `${item.nombre} | Participantes: ${item.participantes} | Subtotal: $${item.subtotal.toFixed(2)}`
    );
});

console.log("Total a pagar: $" + total.toFixed(2));

// Cupos restantes
console.log("\n--- CUPOS RESTANTES ---");

talleres.forEach(taller => {
    console.log(`${taller.nombre}: ${taller.cuposDisponibles} cupos`);
});