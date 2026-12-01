let respuesta: (string | number)[] = [200, "OK"];

respuesta.push("Error adicional");

respuesta[0] = "OK";
respuesta[1] = 200;

console.log("Respuesta modificada:", respuesta);