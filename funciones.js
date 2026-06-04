//Ejercicios para unittesting

//Ejercicio 1
function calcularDescuento(precio, porcentaje){
    if(porcentaje<=100 && porcentaje>=0){
        let porcentaje_decimal = porcentaje/100;
        return (precio-(porcentaje_decimal*precio));
    } else{
        return "Porcentaje inválido";
    }
}


//Ejercicio 2
function validarPassword(password){
    //8 caracteres y 1 número
    let reg_pass = new RegExp(/^(?=.*\d)[A-Za-z\d]{8,}$/);
    if(reg_pass.test(password)){
       return true;
    }
    else{
        return false;
    }
}

//Ejercicio 3
function celsiusAFahrenheit(celsius){
    if(isNaN(celsius)){
        return "Entrada no válida";
    } else{
        if(celsius<-273.15){
            return "No existe temperatura más baja del cero absoluto";
        }
        else{
            return  ((celsius * 9/5) + 32);
        }
    }
}

//Ejercicio 4
function esMayorDeEdad(edad){
    if(edad>=18){
        return true;
    }
    else{
        return false;
    }
}

//Ejercicio 5 
function generarNombreCompleto(nombre, apellido){
    if(nombre=="" || apellido=="" || nombre==" " || apellido==" "){
        return "No se aceptan cadenas vacias";
    }else{
        let nombreCompleto = nombre + " " + apellido;
        return nombreCompleto;
    }
}


//EXPORTANDO
module.exports.calcularDescuento = calcularDescuento;
module.exports.validarPassword = validarPassword;
module.exports.celsiusAFahrenheit = celsiusAFahrenheit;
module.exports.esMayorDeEdad = esMayorDeEdad;
module.exports.generarNombreCompleto = generarNombreCompleto;