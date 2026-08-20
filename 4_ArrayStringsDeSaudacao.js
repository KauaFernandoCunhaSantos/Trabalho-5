let arr = ["João", "Maria", "Pedro"]
function saudacoes (arr){
    let listaSaldados = []
    arr.forEach(nome=>listaSaldados.push("olá, "+ nome +"!"))
    return listaSaldados
}
console.log(saudacoes(arr))