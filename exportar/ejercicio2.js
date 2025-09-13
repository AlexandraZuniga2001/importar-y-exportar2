//Ejercicio 2: Generar iniciales de un nombre completo
//Crea una función que reciba un string con el nombre completo de una persona y retorne sus iniciales en mayúsculas.
//Ejemplo: "sebastián andrés avidan" → "S.A.A"
function iniciales(nombreCompleto) {
    return nombreCompleto
        .split(" ")
        .filter(p => p.length > 0) 
        .map(p => p[0].toUpperCase()) 
        .join(".") + ".";        
}
export default iniciales

