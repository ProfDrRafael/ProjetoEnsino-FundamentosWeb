var vet = [10, 9, 8, 7, 6];

vet.forEach(function (el, i, a) {
	console.log(i + " : " + el);
});

for (el of vet) {
	console.log(el);
}

for (el in vet) {
	console.log(el);
}

console.log("======================================");
// ======================================

var x = 1;
var y = '1';

console.log(x == y);
console.log(x === y);

var meu_vetor = [];
meu_vetor = new Array();

var meu_segundo_vetor = [2, 5]; // DIFERENTE DO COMUM EM OUTRAS LINGUAGENS

var meu_terceiro_vetor = new Array();

console.dir(meu_vetor);
console.dir(meu_segundo_vetor);
console.dir(meu_terceiro_vetor);

var num = 500;

function escrever () {
	var num = 2000;
	var num2 = 1000;

	// IMPRIME A LOCAL
	console.log(num);
	// IMPRIME A GLOBAL
	console.log(this.num);

	console.log(num2);
}

escrever();