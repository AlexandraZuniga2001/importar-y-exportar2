//Ejercicio 5: Generar reporte de calificaciones
//Crea una función que reciba un array de objetos tipo:
//  { nombre: "Ana", nota: 3.5 },
//  { nombre: "Luis", nota: 4.8 },
//  { nombre: "Pedro", nota: 2.9 }
function reportes(alumnos){
    const notas = alumnos.reduce((acc, alumno) => acc + alumno.nota, 0);
    const promedio = parseFloat((notasotas / alumnos.length).toFixed(1));

    const aprobados = alumnos
        .filter(alumno => alumno.nota >= 3.0)
        .map(alumno => alumno.nombre);

    return { promedio, aprobados };

}
export default reportes
