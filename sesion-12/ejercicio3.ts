function registrarTelefonos(nombre: string, ...telefonos: string[]): void {
    console.log(`=== Registro de ${nombre} ===`);

    for (let i = 0; i < telefonos.length; i++) {
        console.log(`Teléfono ${i + 1}: ${telefonos[i]}`);
    }

    console.log("--------------------------------");
}

// Pruebas de la función
registrarTelefonos("Carlos", "7777-1111");
registrarTelefonos("María", "2222-3333", "7777-4444");
registrarTelefonos("José", "5555-6666", "7777-8888", "2222-9999");