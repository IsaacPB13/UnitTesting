# UnitTesting

Descripción General

Este proyecto contiene un conjunto de funciones JavaScript básicas y sus respectivas pruebas unitarias desarrolladas con Jest. El objetivo es validar el comportamiento esperado de cada función mediante diferentes escenarios: casos correctos, casos inválidos y casos límite.

1. Función: calcularDescuento(precio, porcentaje)
¿Qué hace?

Calcula el precio final después de aplicar un porcentaje de descuento sobre un precio dado.

Ejemplo
calcularDescuento(100, 50);

Resultado:

50

¿Qué validan las pruebas?

* Que el descuento se calcule correctamente.
* Que no se acepten porcentajes mayores a 100%.
* Que se manejen correctamente los valores límite (0% y 100%).

Casos de prueba utilizados

Tipo	Entrada	Resultado esperado
Correcto	(100, 50)	50
Correcto	(100, 75)	25
Inválido	(100, 150)	"Porcentaje inválido"
Inválido	("precio", "porcentaje")	"Porcentaje inválido"
Límite	(100, 100)	0
Límite	(100, 0)	100

2. Función: validarPassword(password)
¿Qué hace?

Verifica que una contraseña:

* Tenga al menos 8 caracteres.
* Contenga al menos un número.

Retorna true si cumple las condiciones y false en caso contrario.

Ejemplo
validarPassword("abc12345");

Resultado:

true

¿Qué validan las pruebas?

* Contraseñas válidas.
* Contraseñas demasiado cortas.
* Contraseñas sin números.
* Casos cercanos al mínimo permitido.
* Casos de prueba utilizados

Tipo	Entrada	Resultado esperado
Correcto	"asdfg4562"	true
Correcto	"12398745"	true
Inválido	"abcd"	false
Inválido	"asdfgewqeqrr"	false
Límite	"asdfgdas2"	true

3. Función: celsiusAFahrenheit(celsius)

¿Qué hace?
Convierte una temperatura en grados Celsius a grados Fahrenheit.

Fórmula utilizada

F=(C*9/5)+32

Ejemplo
celsiusAFahrenheit(25);

Resultado:

77

¿Qué validan las pruebas?

* Conversión correcta de temperaturas positivas y negativas.
* Manejo de entradas no numéricas.
* Validación del límite físico del cero absoluto.

Casos de prueba utilizados
Tipo	Entrada	Resultado esperado
Correcto	0	32
Correcto	25	77
Correcto	-10	14
Inválido	"abc"	"Entrada no válida"
Límite	-300	"No existe temperatura más baja del cero absoluto"

4. Función: esMayorDeEdad(edad)
¿Qué hace?

Determina si una persona es mayor de edad.

* Retorna true cuando la edad es mayor o igual a 18.
* Retorna false en caso contrario.

Ejemplo
esMayorDeEdad(25);

Resultado:

true

¿Qué validan las pruebas?

* Personas claramente mayores de edad.
* Personas menores de edad.
* El límite exacto de los 18 años.
* Entradas inválidas.

Casos de prueba utilizados

Tipo	Entrada	Resultado esperado
Correcto	25	true
Correcto	40	true
Inválido	"hola"	false
Inválido	15	false
Límite	18	true

5. Función: generarNombreCompleto(nombre, apellido)
¿Qué hace?

Concatena un nombre y un apellido para formar un nombre completo.

Ejemplo
generarNombreCompleto("Juan", "Hernández");

Resultado:

"Juan Hernández"

¿Qué validan las pruebas?

* Concatenación correcta de cadenas.
* Rechazo de cadenas vacías.
* Manejo de nombres cortos.

Casos de prueba utilizados
Tipo	Entrada	Resultado esperado
Correcto	("Juan", "Hernández")	"Juan Hernández"
Correcto	("Ale", "G.")	"Ale G."
Inválido	("Santiago", " ")	"No se aceptan cadenas vacias"
Inválido	("", "")	"No se aceptan cadenas vacias"
Límite	("a", "b")	"a b"


Resultados Esperados

Al ejecutar:

npm test

Todas las pruebas deberían completarse exitosamente mostrando un resultado similar a:

PASS funciones.test.js

Test Suites: 1 passed
Tests: 22 passed

Problemas Encontrados Durante el Desarrollo
1. Validación de tipos de datos

Algunas funciones no verifican explícitamente el tipo de dato recibido. Por ejemplo:

esMayorDeEdad("hola")

retorna false debido a la comparación de JavaScript, aunque no exista una validación formal del tipo.

2. Manejo de entradas inválidas en descuentos

La función calcularDescuento() devuelve "Porcentaje inválido" cuando se ingresan cadenas de texto, ya que la comparación numérica falla implícitamente.

3. Validación de espacios vacíos

En generarNombreCompleto() fue necesario contemplar tanto cadenas vacías ("") como cadenas con un espacio (" "), ya que ambas representan entradas inválidas.

4. Casos límite

Se identificaron varios casos importantes para garantizar la robustez de las funciones:

* 0% y 100% de descuento.
* Contraseñas en el límite mínimo permitido.
* Temperaturas inferiores al cero absoluto.
* Edad exactamente igual a 18 años.
* Nombres de un solo carácter.

Tecnologías Utilizadas
JavaScript (Node.js)
Jest

Instalación
npm install --save-dev jest

Ejecución de pruebas
npm test

Este conjunto de pruebas permite verificar que las funciones mantengan un comportamiento consistente y correcto ante diferentes tipos de entradas.
