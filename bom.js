console.dir(window);

// alert("Meu primeiro alert!");

// var decisao = confirm("Você realmente deseja excluir?");

/*console.log(decisao);
if (decisao) {
	alert("Arquivo excluído com sucesso!");
}
else {
	alert("Arquivo não foi excluído!");
}

*/

//var nome = prompt("Digite o seu nome");
//console.log(nome);

console.dir(navigator);
console.log(navigator.onLine);
console.log(navigator.userAgent);

//history.back();
//history.forward();
//history.go(2);

console.dir(document);

//document.write("Inserindo HTML via código!");
document.body.textContent += "<h3>Meu texto com textContent</h3>";
document.body.innerHTML += "<h3>Inserindo um texto com innnerHTML</h3>";

console.dir(screen);