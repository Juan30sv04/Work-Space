let precio = "350";
console.log("Original:", precio, typeof precio);

let precioNumero = Number(precio) + 100;
console.log("Como numero + 100:", precioNumero, typeof precioNumero);

let precioTexto = String(precioNumero) + " pesos colombianos";
console.log("Como string:", precioTexto, typeof precioTexto);