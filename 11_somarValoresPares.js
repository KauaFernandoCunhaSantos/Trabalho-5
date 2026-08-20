let entrada = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let somarPares = (array) => array.filter((numero)=>numero%2 == 0).reduce((total, atual)=> total+atual, 0)

console.log(somarPares(entrada))
