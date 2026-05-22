console.log("Introduzindo JavaScript");

console.log(typeof "olá");
console.log(typeof 3);
console.log(typeof 3.5);
debugger;
console.log(typeof true);
console.log(typeof document);

var variavel_explicita;
var variavel_explicita_inicializada = 50;
variavel_implicita = 100;

console.log(variavel_implicita);
console.log(variavel_explicita);
console.log(variavel_explicita_inicializada);

console.dir(document);

var minha_variavel = 0;

function f() {
		var minha_variavel = 10; // HOISTING
    console.log(minha_variavel);


}
f()