let arr = [0,20,30]
function CelsiusParaFahrenheit (arr){
    let arrFahrenheit = []
    arr.forEach(celcius => arrFahrenheit.push((celcius * 1.8)+32));
    return arrFahrenheit
}
console.log(CelsiusParaFahrenheit(arr))