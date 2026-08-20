let arr = [1,2,2,3,2,4]
let valor = 2
function quantidadeOcorrencias(lista, val){
    let ocorrencias = 0
    lista.forEach(valor=>{
        if(valor == val)
            ocorrencias+=1
    })
    return ocorrencias
}

console.log(quantidadeOcorrencias(arr, valor))