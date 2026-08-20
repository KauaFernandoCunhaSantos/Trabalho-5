let arr = ["maçã", "banana", "abacaxi", "uva"]
function palavrasLongas (arr){
    let palavrasGrandes = []
    arr.forEach(palavra=>{
        if(palavra.length>=5){
            palavrasGrandes.push(palavra)
        }
    })
    return palavrasGrandes
}
console.log(palavrasLongas(arr))