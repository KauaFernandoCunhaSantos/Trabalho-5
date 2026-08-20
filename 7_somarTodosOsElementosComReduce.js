let arr = [1,2,3,4,5]
function soma(arr){
   return arr.reduce((total, atual)=> total+atual, 0)
}
console.log(soma(arr))