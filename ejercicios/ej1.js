function ejercicio1() {
    let numero = prompt("Introducir un numero de dia de la semana 1-7")
    let diasSemana = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"]
    let num;

    try {
        num = parseInt(numero, 10);
    } catch {
        document.write("Error no fue un numero")
    }

    if (num > 0 && num < 8) {
        document.write(`El numero de la semana es ${diasSemana[num-1]}`);
    } else {
        document.write("Error el numero debe estar entre 1 y 7")
    }
}