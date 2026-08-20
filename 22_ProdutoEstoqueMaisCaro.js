const produtos = [
  { nome: "Notebook", valor: 2500, quantidadeEmEstoque: 10 },
  { nome: "Celular",  valor: 1500, quantidadeEmEstoque: 0 },
  { nome: "Monitor",  valor: 800,  quantidadeEmEstoque: 5 },
  { nome: "Mouse",    valor: 50,   quantidadeEmEstoque: 20 } 
]
let ProdutoMaisCaro = (array)=>(array).filter((array)=>array.quantidadeEmEstoque>0).sort(
(a, b)=> b.valor - a.valor).find((valor)=>valor)

console.log(ProdutoMaisCaro(produtos))