let x = "estoy afuera";

{
  let y = "estoy dentro";
  console.log("Dentro del bloque:", x, "|", y);
}

console.log("Fuera del bloque, x:", x);

try {
  console.log(y);
} catch (error) {
  console.log("Fuera del bloque, y:", error.message);
}