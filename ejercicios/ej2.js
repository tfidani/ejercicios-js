function ejercicio2() {

    const num1 = parseInt(prompt("Ingresar primer numero"))
    const num2 = parseInt(prompt("Ingresar segundo numero"))
    const num3 = parseInt(prompt("Ingresar tercer numero"))

    if (num1+num2 === num3) {
        document.write(`${num1}+${num2} = ${num3}`)
    } else {
        document.write(`${num1}+${num2} != ${num3}`)
    }

}