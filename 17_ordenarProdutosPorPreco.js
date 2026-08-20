const produtos = [
  { nome: "Teclado", preco: 100 },
  { nome: "Mouse",   preco: 50 },
  { nome: "Monitor", preco: 800 },
  { nome: "Notebook",preco: 2500 }
];
let ordemPreco = (array)=>produtos.sort((a, b)=>a.preco - b.preco).map((array)=>array.nome)
console.log(ordemPreco(produtos))