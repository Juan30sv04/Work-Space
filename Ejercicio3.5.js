let csv = "manzana,pera,uva,mango,banano";

let frutas = csv.split(",");
console.log(frutas);
console.log("Cantidad de elementos:", frutas.length);
console.log(frutas.join("-"));