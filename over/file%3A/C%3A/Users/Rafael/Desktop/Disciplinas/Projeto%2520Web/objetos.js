var aluno = {
	nome: 'Carlos Vinicius',
	ra: 387182937,
	email: 'carlos@ufms.br',
	mostrar: function() {
		return this.nome + ' (' + this.email + ')' + ' RA: ' + this.ra;
	}
};

console.dir(aluno);
//document.write(aluno.mostrar());

function Aluno(nome, ra, email, cpfP) {
	var cpf = cpfP;
	this.nome = nome;
	this.ra = ra;
	this.email = email;
	this.matriculado = false;
	this.mostrar = function() {
		return this.nome + ' (' + this.email + ')' + ' RA: ' + this.ra;
	};
	this.matricular = function() {
		console.log("Aluno matriculado");
		this.matriculado = true;
	};
	this.getCpf = function() {
		return cpf;
	}
	this.setCpf = function(c) {
		this.cpf = c;
	}
}

var aluno1 = new Aluno("Lucas Silva", 8348973, "lucas@email.com", 123132);
var aluno2 = new Aluno("Sara Maria", 213122, "sara@hotmail.com", 323233);

console.log(aluno2.cpf);

console.log(aluno2.matriculado);
aluno2.nome = "Sara Maria Santos";
console.dir(aluno2);
//document.write(aluno2.mostrar());
aluno2.matricular();
console.dir(aluno2);

var aluno3 = new Aluno("Nicholas William", 432423, "nicholas@hotmail.com", 12313);

document.write(JSON.stringify(aluno3));

var alunoJSON = '{"nome":"Michael","ra":777,"email":"mike@hotmail.com","matriculado":true}';
var alunoTransformado = JSON.parse(alunoJSON);

console.dir(alunoTransformado);

console.log("opa");