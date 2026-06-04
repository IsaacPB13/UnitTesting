const funciones = require("./funciones.js");


//-----------------EJERCICIO 1-----------------
//Casos correctos
test("Si a 100, le aplicas el el descuento de 50%, el resultado es 50", ()=>{
    expect(funciones.calcularDescuento(100,50)).toBe(50);
});

test("Si a 100, le aplicas el el descuento de 75%, el resultado es 25", ()=>{
    expect(funciones.calcularDescuento(100,75)).toBe(25);
});

//Casos invalidos
test("Si a 100, le aplicas el el descuento de 150%, no debe ser válido", ()=>{
    expect(funciones.calcularDescuento(100,150)).toMatch(/Porcentaje inválido/);
});

test("Si tratas de ingresar palabras en lugar de números, no debe ser válido", ()=>{
    expect(funciones.calcularDescuento("precio","porcentaje")).toMatch(/Porcentaje inválido/);
});


//Casos límite
test("Si a 100, le aplicas el el descuento de 100%, el resultado es 0", ()=>{
    expect(funciones.calcularDescuento(100,100)).toBe(0);
});

test("Si a 100, le aplicas el el descuento de 0%, el resultado es 100", ()=>{
    expect(funciones.calcularDescuento(100,0)).toBe(100);
});

//-----------------EJERCICIO 2-----------------
//Casos correctos
test("8 caracteres cualquiera, un par de números, debe ser verdadero", ()=>{
    expect(funciones.validarPassword("asdfg4562")).toBeTruthy();
});

test("Solo números, mientras sean 8 o más, debe ser verdadero", ()=>{
    expect(funciones.validarPassword("12398745")).toBeTruthy();
});

//Casos invalidos
test("Cualquier cosa con longitud menor a 8, es falso", ()=>{
    expect(funciones.validarPassword("abcd")).toBeFalsy();
});

test("8 o más caracteres cualquiera, sin números, es falso", ()=>{
    expect(funciones.validarPassword("asdfgewqeqrr")).toBeFalsy();
});

//Casos límite
test("7 caracteres cualquiera, 1 número, es verdadero", ()=>{
    expect(funciones.validarPassword("asdfgdas2")).toBeTruthy();
});


//-----------------EJERCICIO 3-----------------
//Casos correctos
test("0° Celsius, deben ser 32° Farenheit.", ()=>{
    expect(funciones.celsiusAFahrenheit(0)).toBe(32);
});

test("25° Celsius, deben ser 77° Farenheit.", ()=>{
    expect(funciones.celsiusAFahrenheit(25)).toBe(77);
});

test("-10° Celsius, deben ser 14° Farenheit.", ()=>{
    expect(funciones.celsiusAFahrenheit(-10)).toBe(14);
});

//Casos invalidos
test("Se ingresa algo que no es un número, no realiza el cálculo.", ()=>{
    expect(funciones.celsiusAFahrenheit("abc")).toMatch(/Entrada no válida/);
});

//Casos límite
test("Un número menor a -273.15° Celsius, va más allá del cero absoluto, no existe.", ()=>{
    expect(funciones.celsiusAFahrenheit(-300)).toMatch(/No existe temperatura más baja del cero absoluto/);
});

//-----------------EJERCICIO 4-----------------
//Casos correctos
test("Si tienes 25 años, eres mayor de edad", ()=>{
    expect(funciones.esMayorDeEdad(25)).toBeTruthy();
});

test("Si tienes 40 años, eres mayor de edad", ()=>{
    expect(funciones.esMayorDeEdad(40)).toBeTruthy();
});

//Casos invalidos
test("Si ingresas algo que no sea número, no te toma la edad", ()=>{
    expect(funciones.esMayorDeEdad("hola")).toBeFalsy();
});

test("Si tienes 15 años, eres menor de edad", ()=>{
    expect(funciones.esMayorDeEdad(15)).toBeFalsy();
});

//Casos límite
test("Si tienes 18, ya empieza la mayoria de edad", ()=>{
    expect(funciones.esMayorDeEdad(18)).toBeTruthy();
});

//-----------------EJERCICIO 5-----------------
//Casos correctos
test("Si se reciben dos nombres, debe de juntar los nombres: Juan Hernandez", ()=>{
    expect(funciones.generarNombreCompleto("Juan", "Hernández")).toMatch(/Juan Hernández/);
});

test("Si se mete nombre y apellido, aunque sea abreviado, lo concatena igual. Ale G.", ()=>{
    expect(funciones.generarNombreCompleto("Ale", "G.")).toMatch(/Ale G./);
});

//Casos invalidos
test("Si el nombre o el apellido, esta vacio, no concatena. Santiago", ()=>{
    expect(funciones.generarNombreCompleto("Santiago", " ")).toMatch(/No se aceptan cadenas vacias/);
});

test("Si solo se recibe vacio, no es válido.", ()=>{
    expect(funciones.generarNombreCompleto("","")).toMatch(/No se aceptan cadenas vacias/);
});

//Casos límite
test("Asi el nombre y apellido, sea solo una letra por cada uno, se concatena: ab", ()=>{
    expect(funciones.generarNombreCompleto("a", "b")).toMatch(/a b/);
});