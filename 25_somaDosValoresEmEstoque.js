const produtos = [
  { nome: "Notebook", valor: 2500, quantidadeEmEstoque: 10 },
  { nome: "Celular",  valor: 1500, quantidadeEmEstoque: 0 },
  { nome: "Monitor",  valor: 800,  quantidadeEmEstoque: 5 },
  { nome: "Teclado",  valor: 100,  quantidadeEmEstoque: 0 },
  { nome: "Mouse",    valor: 50,   quantidadeEmEstoque: 20 }
]
let valorTotal = (array)=> array.filter((produto)=>produto.quantidadeEmEstoque>0).map(
(produto)=>produto.quantidadeEmEstoque*produto.valor).reduce(
(total, atual)=>total + atual, 0)

console.log(valorTotal(produtos))