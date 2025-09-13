//Ejercicio 4: Determinar si una fecha es fin de semana
//Crea una función que reciba una fecha en formato "YYYY-MM-DD" y retorne true si cae en sábado o domingo, o false en otro caso.
//Pista: Usa new Date() y getDay()
function finSemana(fechaf){
    const fecha =new Date (fechaf);
    const dia =fecha.getDay();
    return dia === 0 || dia === 6;
}
export default finSemana