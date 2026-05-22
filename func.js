function somar1(a, b) {
	return a + b;
}

function somar2() {
	return 7 + 4;
}

function somar3() {
	alert(2 + 5);
}

function somar4(a, b) {
	alert (a + b);
}

// somar1(3, 3);
// alert(somar2());
// somar3();
// somar4(6, 6);

var variavel = function () {
	alert("Uma função sem nome???");
};

//variavel();


// (function() {
// 	alert("Uma função imediata!!");
// })();

function multiplicarPor(valor1) {
	return function(valor2) {
		return valor1 * valor2;
	};
}

var x1 = multiplicarPor(3);
var x2 = multiplicarPor(4);

console.log(x1(3)); // 3*3=9
console.log(x2(5)); // 4*5=20

function subtrair(x, y) {
	var total = 0;
	for (valor of arguments) {
		total -= valor;
	}
	document.write(x);
	document.write('<br>');
	document.write(y);
	document.write('<br>');
	return total;
}

document.write(subtrair(10, 20, 30, 40, 50));