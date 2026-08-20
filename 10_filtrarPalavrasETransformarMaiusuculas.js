//nenhuma das frutas na entrada do exercicio possuem exatamente 5 caracteres, então tomei liberdade de adicionar "limão" a entrada
let entrada = ["maçã", "uva", "banana", "abacaxi", "laranja", "ameixa", "pera", "limão"]
function filtrar(array){
let entradaFiltrada = array.filter((palavra)=>palavra.length == 5).map((valor)=>valor.toUpperCase())
return entradaFiltrada
}
console.log(filtrar(entrada))
