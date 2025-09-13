//Ejercicio 1: Crear un resumen de gastos
//Crea una función que reciba un objeto con varios gastos de una persona (ej: { comida: 12000, transporte: 8000, entretenimiento: 10000 }) y retorne un objeto que diga:
//Gasto total Categoría con mayor gasto Retorna: { total: 30000, mayor: "comida" }
 function gastosP (gastos){
    let total = 0;
    let mcategoria="";
    let mvalor= 0;
    for (let categoria in gastos){
        let valor=gastos[categoria];
        total +=valor
        if (valor > mvalor){
            mvalor=valor;
            mcategoria=categoria;
        }
    }
    return("Total " + total + " mayor " + mcategoria);
 }
 export default gastosP
