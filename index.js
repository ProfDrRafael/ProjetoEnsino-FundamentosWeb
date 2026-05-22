// console.log("Bem-vindo ao JavaScript!");

// console.dir(document);

// console.log(typeof 3);
// console.log(typeof 7.7);
// console.log(typeof true);
// //debugger;
// console.log(typeof "Falae");
// console.log(typeof document);
// console.log(typeof 'a');

// var variavel_explicita;
// var variavel_explicita2 = 300;
// variavel_implicita = 10;

// console.log(variavel_explicita);
// console.log(variavel_explicita2);
// console.log(variavel_implicita);
// delete(variavel_implicita);
// console.log(variavel_implicita);

// console.log("Introdução a Funções");

var x = 5000;

function funcao() {
	var x = 999;
	console.log("Local " + x);
	console.log("Global " + this.x);
}

// var n1 = 10;
// var n2 = '10';

// console.log(n1 == n2);
// console.log(n1 === n2);

funcao();
// funcao();

// var vet1 = [10, 20, 30, 40];
// var vet2 = new Array();

// vet1.push(50);
// vet1.push(60);
// // console.dir(vet1);
// // console.dir(vet2);

// vet1.forEach(function(el, i, vet1) {
// 	console.log(i + " = " + el);
// });

// for (el of vet1) {
// 	console.log(el);
// }

// for (ind in vet1) {
// 	console.log(ind);
// }