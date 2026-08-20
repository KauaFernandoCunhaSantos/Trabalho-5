const produtos = [
  { nome: "Teclado",  valor: 100 },
  { nome: "Mouse",    valor: 80 },
  { nome: "Monitor",  valor: 9000 },
  { nome: "Notebook", valor: 3500 }
]

let IndiceCaro = (array) =>{ 
    let mensagem = "Produto caro encontrado no índice "
    let indice = array.findIndex((produto)=>produto.valor>1000)
    return mensagem +  indice+ ": "+ array[indice].nome 
}
console.log(IndiceCaro(produtos))