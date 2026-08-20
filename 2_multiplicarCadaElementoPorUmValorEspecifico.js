let arr = [1,2,3,4]
function multiplicarArray(arr){
    let num = [] 
    arr.forEach(valor => num.push(valor *2) ) 
    return num
}
console.log(multiplicarArray(arr))