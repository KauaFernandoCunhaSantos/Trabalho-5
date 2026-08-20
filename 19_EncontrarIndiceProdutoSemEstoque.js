const produtos = [
  { nome: "Caderno", estoque: 5 },
  { nome: "Caneta",  estoque: 0 },
  { nome: "Borracha",estoque: 2 }
]
let indicePrimeiro = (array)=> array.findIndex((produto)=>produto.estoque == 0)
console.log(indicePrimeiro(produtos))