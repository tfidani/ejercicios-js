function ejercicio3() {
    const monto = parseInt(prompt("Ingresar el monto (20% de descuento si > $1000)"))
    const descuento = monto>1000 ? 0.2 : 0;

    document.write(`El cliente debe pagar $${monto - monto*descuento} (Descuento de $${monto*descuento})`)
   
}