let contador = 1;
contador = 2;
contador = 3;
console.log("let:", contador);

const PI = 3.14;
try {
  PI = 3.1416;
  PI = 3.14159;
} catch (error) {
  console.log("Error con const:", error.message);
}
console.log("const sigue valiendo:", PI);