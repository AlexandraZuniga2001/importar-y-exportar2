//Ejercicio 3: Encontrar el número faltante
//Crea una función que reciba un array de números consecutivos del 1 al N con un número faltante, y retorne cuál es el número que falta.
//Ejemplo: [1, 2, 4, 5] → retorna 3
function faltante(nf){
    let faltantes=[];
    for(let i = nf[0]; i <= nf[nf.length - 1]; i++){
         if (!nf.includes(i)) {
      faltantes.push(i);
    }
    }
    return faltantes;
}
export default faltante

