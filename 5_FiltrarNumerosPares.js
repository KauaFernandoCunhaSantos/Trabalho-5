let arr = [1,2,3,4,5,6]
function filtrarPares (arr){
    let pares = []
    arr.forEach(valor => {
        if(valor%2==0){
            pares.push(valor)
        }
    })
    return pares
}
console.log(filtrarPares(arr))