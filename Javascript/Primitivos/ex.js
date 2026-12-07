// Nome da loja.
let nomeLoja = "Hirt's Store"; // String
// Nome de um produto.
let nomeProduto = "Notebook"; // String
// Preço do produto.
var precoProduto = 1500.00, desconto = 10; // Number
// Quantidade disponível no estoque.
let quantidadeEstoque = 20; // Number
// Se a loja está aberta ou fechada.
let lojaAberta = true; // Boolean
// Variável sem valor definido.
let descricaoProduto; // Undefined
// Objeto representando um produto.
let produto = {
    nome: nomeProduto,
    preco: precoProduto,
    quantidade: quantidadeEstoque,
    disponivel: lojaAberta
}; // Object

// Cliente
// Valor em dinheiro 
let valorEmDinheiro = 5000; // Number


console.log (`
    Tipos de dados: 
    ${typeof nomeLoja}, 
    ${typeof nomeProduto}, 
    ${typeof precoProduto}, 
    ${typeof quantidadeEstoque}, 
    ${typeof lojaAberta},
    ${typeof descricaoProduto},
    ${typeof produto}`
);


var valorDaCompra = ((precoProduto - ((precoProduto * desconto) / 100) ) * 3); // Number
var valorDoEstoque = quantidadeEstoque - 3; // Number
console.log(`Valor da compra: R$ ${valorDaCompra.toFixed(2)}`); // Exibe o valor da compra com duas casas decimais.
console.log(`Valor do estoque: R$ ${valorDoEstoque}`); // Exibe o valor do estoque com duas casas decimais.

if(lojaAberta === true) {
    console.log("A loja está aberta.");
} else {
    console.log("A loja está fechada.");
}

let statusEstoque = quantidadeEstoque > 0 ? true : false; // Ternary operator to check stock status

if(statusEstoque) {
    console.log("O produto está disponível em estoque.");
} else {
    console.log("O produto não está disponível em estoque.");
}

if(valorEmDinheiro >= valorDaCompra) {
    console.log("O cliente pode realizar a compra.");
} else {
    console.log("O cliente não possui dinheiro suficiente para realizar a compra.");
}

// Função para calcular o valor da compra com desconto e quantidade
function calcularCompra(precoProduto, desconto, quantidade) {
    return ((precoProduto - ((precoProduto * desconto) / 100)) * quantidade);
}

console.log(`Valor da compra calculado pela função: R$ ${calcularCompra(2300, 10, 3).toFixed(2)}`);
console.log(`Valor da compra calculado pela função: R$ ${calcularCompra(3000, 30, 4).toFixed(2)}`);
console.log(`Valor da compra calculado pela função: R$ ${calcularCompra(2000, 20, 2).toFixed(2)}`);

let objProduct = {
    nome: "Smartphone",
    preco: 2000.00,
    quantidade: 10,
    categoria: "Eletrônicos",
    disponivel: true
}

objProduct.nome = "Smartphone X"; // Atualizando o nome do produto
objProduct.preco = 2500.00;
objProduct.quantidade = 5;
objProduct.fabricante = "TechCorp"; // Adicionando uma nova propriedade ao objeto

for (let key in objProduct) {
    console.log(`${key}: ${objProduct[key]}`);
}

let arrProduct = [
    {
        nome: "Smartphone",
        preco: 2000.00,
        quantidade: 10,
    },
    {
        nome: "Notebook",
        preco: 3000.00,
        quantidade: 5,
    },
    {
        nome: "Tablet",
        preco: 1500.00,
        quantidade: 8,
    }
]

console.log(`Produto 2: ${arrProduct[1].nome}, Preço: R$ ${arrProduct[1].preco.toFixed(2)}, Quantidade: ${arrProduct[1].quantidade}`);

arrProduct.push({
    nome: "Smartwatch",
    preco: 800.00,
    quantidade: 15,
});

// arrProduct.forEach((produto, index) => {
//     console.log(`Produto ${index}: ${produto.nome}, Preço: R$ ${produto.preco.toFixed(2)}, Quantidade: ${produto.quantidade}`);
// });

arrProduct.pop(); // Remove o último produto do array

console.log("Alterando o preço do primeiro produto do array...", arrProduct[0].preco = 1800.00);
console.log(`Preço: R$ ${arrProduct[0].preco.toFixed(2)}`);

arrProduct.forEach((produto, index) => {
    console.log(`Produto ${index}: ${produto.nome}, Preço: R$ ${produto.preco.toFixed(2)}, Quantidade: ${produto.quantidade}`);
});

let valorEmEstoque = 0;

arrProduct.forEach((produto, index) => {
    if(produto.quantidade < 10) {
        console.log(`Produto ${index}: ${produto.nome}, Quantidade: ${produto.quantidade}, Preço: R$ ${produto.preco.toFixed(2)}, está com estoque baixo!`);
        valorEmEstoque += produto.preco * produto.quantidade;
    }
});

console.log(`Valor total em estoque dos produtos com quantidade menor que 10: R$ ${valorEmEstoque.toFixed(2)}`);