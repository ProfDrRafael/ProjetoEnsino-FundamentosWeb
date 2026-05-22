teste = 100; // INICIALIZAÇÃO

console.log(teste);

var teste; // DECLARAÇÃO

//var teste = 10; // DECLARAÇÃO E INICIALIZAÇÃO

testar_hoisting();

function testar_hoisting() {
	console.log("Olha que loucura!");
}

function funcao() {
	// [ÁREA DE DECLARAÇÃO]
	
	numero = 2.2;
	console.log(numero);
	//console.log(numero3);
	//console.log(numero4);
	var numero;
	var numero2;
	//let numero3 = 300; NÃO ACONTECE COM "let"
	//const numero4 = 4; NÃO ACONTECE COM "const"
}

funcao();