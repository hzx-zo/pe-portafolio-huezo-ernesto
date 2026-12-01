Sesión 19
Finalización de la unidad 2

Responde individualmente, sin consultar tus apuntes. Para cada situación, escribe qué concepto usarías y explica brevemente tu elección.

Debes saludar a un estudiante que pueda proporcionarte o no su apellido.
Una librería aplica un descuento del 10 % cuando no se indica otro porcentaje.
Necesitas sumar notas, pero la cantidad recibida puede cambiar en cada llamada.
Quieres que una función reciba la operación que debe realizar sobre un número.
Necesita una función que devuelva el dato recibido conservando su tipo.
Una función cambia una propiedad de un objeto recibido. ¿Podría observarse ese cambio fuera de la función?
Quieres sumar los primeros N números con una función que se llame a sí misma.

1. Debes saludar a un estudiante que pueda proporcionarte o no su apellido.

Concepto: Parámetros opcionales.
Utilizaría un parámetro opcional (?) para permitir que la función reciba el nombre y, si está disponible, el apellido, sin que este último sea obligatorio.

2. Una librería aplica un descuento del 10 % cuando no se indica otro porcentaje.

Concepto: Parámetros con valores por defecto.
Utilizaría un valor por defecto (=10) para que la función aplique automáticamente el 10 % de descuento cuando no se especifique otro porcentaje.

3. Necesitas sumar notas, pero la cantidad recibida puede cambiar en cada llamada.
Concepto: Parámetros rest (...).
Utilizaría parámetros rest tipados para recibir una cantidad variable de notas en una sola función y poder sumarlas.

4. Quieres que una función reciba la operación que debe realizar sobre un número.

Concepto: Funciones de orden superior y callbacks.
Utilizaría un callback para pasar otra función como argumento, permitiendo que la operación sobre el número sea flexible y reutilizable.

5. Necesita una función que devuelva el dato recibido conservando su tipo.

Concepto: Tipos genéricos (<T>).
Utilizaría un tipo genérico para recibir y devolver un dato conservando su tipo original, manteniendo la seguridad de tipos.

6. Una función cambia una propiedad de un objeto recibido. ¿Podría observarse ese cambio fuera de la función?

Concepto: Paso por referencia (referencia a objetos).
Sí, el cambio puede observarse fuera de la función porque el objeto es compartido mediante su referencia, por lo que modificar sus propiedades afecta al objeto original.

7. Quieres sumar los primeros N números con una función que se llame a sí misma.

Concepto: Recursividad.
Utilizaría una función recursiva que se invoque a sí misma hasta alcanzar un caso base, permitiendo sumar los primeros N números.