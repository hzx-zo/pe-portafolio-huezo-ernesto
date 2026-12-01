// Interfaz
interface Paciente {
    id: number;
    nombre: string;
    motivo: string;
}

// Lista inicial
const pacientes: Paciente[] = [
    { id: 1, nombre: "Ana López", motivo: "Dolor de cabeza" },
    { id: 2, nombre: "Carlos Pérez", motivo: "Fiebre" },
    { id: 3, nombre: "María García", motivo: "Consulta general" },
    { id: 4, nombre: "José Ramírez", motivo: "Dolor de espalda" }
];

// Agregar paciente regular al final
pacientes.push({
    id: 5,
    nombre: "Pedro Flores",
    motivo: "Consulta general"
});

// Agregar paciente de emergencia al inicio
pacientes.unshift({
    id: 6,
    nombre: "Laura Hernández",
    motivo: "Emergencia"
});

console.log("Fila inicial actualizada:", pacientes);

// Llamado al consultorio con shift()
const atendido = pacientes.shift();

if (atendido) {
    console.log("\nPaciente atendido:", atendido.nombre);
}

// Cancelación de turno con pop()
const cancelado = pacientes.pop();

if (cancelado) {
    console.log("Paciente que canceló:", cancelado.nombre);
}

// Insertar paciente preferencial con splice()
pacientes.splice(1, 0, {
    id: 7,
    nombre: "Roberto Díaz",
    motivo: "Atención preferencial"
});

// Retirar paciente del índice 2
const derivado = pacientes.splice(2, 1);

if (derivado.length > 0) {
    console.log("Paciente derivado:", derivado[0].nombre);
}

// Obtener copia de los próximos dos pacientes con slice()
const proximos = pacientes.slice(0, 2);

console.log("\nPróximos dos pacientes:", proximos);
console.log("Fila completa:", pacientes);