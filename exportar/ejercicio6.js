//Ejercicio 6: Contar repeticiones de palabras
//Crea una función que reciba una cadena de texto y retorne un objeto con el número de repeticiones de cada palabra.
//Ejemplo:"hola mundo hola js" → { hola: 2, mundo: 1, js: 1 }
 function palabraC(texto){
    const palabras=texto.toLowerCase().split(/\s+/).filter(p => p.length > 0);
    const contador={};
    palabras.forEach(palabra => {
        if (contador[palabra]){
            contador[palabra]+=1;
        }else{
            contador[palabra]= 1;
        }
    });
    return contador;
 }
export default palabraC