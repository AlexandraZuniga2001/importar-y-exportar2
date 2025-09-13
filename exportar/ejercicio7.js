//Ejercicio 7: Convertir segundos a formato HH:MM:SS
//Crea una función que reciba una cantidad de segundos y retorne una cadena con el tiempo formateado como "hh:mm:ss".
//Ejemplo: 3661 → "01:01:01"

function cantidadS(segundos){
    const horas=Math.floor((segundos / 3600));
    const minutos=Math.floor((segundos % 3600)/60);
    const segundos=segundos%60;
    


}
export default cantidadS