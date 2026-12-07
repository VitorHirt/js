// var nome = "Vitor",
//     sobrenome = "Hirt",
//     idade = 20;

// // let idade = 20;
// const CPF = "123.456.789-00";

// console.log(`Nome: ${nome} ${sobrenome}, Idade: ${idade}, CPF: ${CPF}`);

// ++idade;

// idade += 1;

// var corFavorita = 'Azul';

// switch (corFavorita) {
//   case 'Azul':
//     console.log('Olhe para o céu.');
//     break;
//   case 'Vermelho':
//     console.log('Olhe para rosas.');
//     break;
//   case 'Amarelo':
//     console.log('Olhe para o sol.');
//     break;
//   default:
//     console.log('Feche os olhos');
// }

// var expressao = (5 - 2) && (5 - ' ') && (5 - 2);
// console.log(expressao);

// function soma(a, b) {
//   return a + b;
// }

// console.log(soma(2, 3));

let obj = {
    nome: 'Vitor',
    idade: 20,
    profissao: 'Programador',
    status: function() {
        return 'Ativo';
    }
}

// console.log(obj.nome);

// let arr = ['Vitor', 'Hirt', 20, 'Programador', 'Ativo'];

// for(let i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// }

for (let i in obj) {
    console.log(obj[i]);

    if (i === 'status') {
        console.log(obj[i]());
    }
}

// console.log(obj.status());

let v1 = 10 >= 10 ? 'Verdadeiro' : 'Falso';

console.log(v1);

var nome;
let sobrenome;

function teste() {
    var nome = 'Vitor';
    sobrenome = 'Hirt';
}

console.log(nome); // ReferenceError: nome is not defined
console.log(sobrenome); // ReferenceError: sobrenome is not defined