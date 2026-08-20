let arr = [1,2,3,4]
function soma(arr){
   return arr.reduce((total, atual)=> total*atual,1)
}
console.log(soma(arr))