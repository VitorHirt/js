

let produtos = [
    {
        nome: "Produto 1",
        preco: 250,
        descricao: "Descrição do Produto 1",
        quantidade: 100
    },
    {
        nome: "Produto 2",
        preco: 19.99,
        descricao: "Descrição do Produto 2",
        quantidade: 50
    },
    {
        nome: "Produto 3",
        preco: 5.99,
        descricao: "Descrição do Produto 3",
        quantidade: 200
    },
    {
        nome: "Produto 4",
        preco: 15.99,
        descricao: "Descrição do Produto 4",
        quantidade: 75
    },
    {
        nome: "Produto 5",
        preco: 8.99,
        descricao: "Descrição do Produto 5",
        quantidade: 150
    }
] 

function getProducts(nomeProduto, quantidadeProduto) {
    produtos.forEach((item, i) => {
        if (item.nome === nomeProduto && item.quantidade >= quantidadeProduto) {
            console.log('Posição do produto no array: ' + i);
            console.log(`Produto encontrado: ${item.nome}`);
            console.log(`Preço: R$ ${item.preco}`);
            console.log(`Descrição: ${item.descricao}`);
            console.log(`Quantidade disponível: ${item.quantidade}`);
        } else if (item.nome === nomeProduto && item.quantidade < quantidadeProduto) {
            console.log('Posição do produto no array: ' + i);
            console.log(`Produto encontrado: ${item.nome}`);
            console.log(`Quantidade solicitada não disponível. Quantidade disponível: ${item.quantidade}`);
        }
    });
}

getProducts("Produto 1", 10);

function sale(nomeProduto, quantidadeProduto) {
    produtos.forEach((item, i) => {
        if (item.nome === nomeProduto && item.quantidade >= quantidadeProduto) {
            item.quantidade -= quantidadeProduto;
            let totalVenda = item.preco * quantidadeProduto;
            
            if(totalVenda > 200){
                totalVenda = ((totalVenda * 10) / 100) + totalVenda; 
            }

            console.log(`Valor da compra: R$ ${totalVenda}`);

            console.log(`Venda realizada com sucesso!`);
        } else if (item.nome === nomeProduto && item.quantidade < quantidadeProduto) {
            console.log(`Não é possível realizar a venda. Quantidade solicitada não disponível. Quantidade disponível: ${item.quantidade}`);
        }
    })
}

sale("Produto 1", 10);

produtos.forEach((item, i) => {
    console.log('-------------------------');
    console.log(`Produto ${i + 1}:`);
    console.log(`Nome: ${item.nome}`);
    console.log(`Preço: R$ ${item.preco}`);
    console.log(`Descrição: ${item.descricao}`);
    console.log(`Quantidade disponível: ${item.quantidade}`);
    console.log('-------------------------');
});