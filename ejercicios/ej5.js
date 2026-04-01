function ejercicio5() {

    let start = parseInt(prompt("Ingrese la cantidad de números impares que quiere sumar"));
    let total = 0;

    for (let i = 0; i < start; i++) {
        // formula para conseguir X numero impar:
        // (2x+1)
        total += 2 * i + 1;
    }

    document.write(total);
}