const produtos = [
  { id: 1, nome: 'Mouse', preco: 50 },
  { id: 2, nome: 'Teclado', preco: 150 },
  { id: 3, nome: 'Monitor', preco: 900 },
  { id: 4, nome: 'Headset', preco: 250 },
  { id: 5, nome: 'Webcam', preco: 80 }
];


const carrinho = [];

carrinho.push(produtos[1]);
carrinho.push(produtos[2]);
carrinho.push(produtos[4]);

console.log(" Carrinho atual:");
console.log(carrinho);


const produtosCaros = carrinho.filter(produto => produto.preco > 200);

console.log(" Produtos caros no carrinho (acima de R$200):");
console.log(produtosCaros);


const carrinhoComDesconto = carrinho.map(produto => {
  return {
    ...produto, 
    preco: produto.preco * 0.9 
  };
});

console.log(" Carrinho com desconto de 10%:");
console.log(carrinhoComDesconto);
