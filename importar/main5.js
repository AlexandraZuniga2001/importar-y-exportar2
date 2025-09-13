import reportes from "../exportar/ejercicio5.js";
function nom(){
    const alumnos=[
        {nombre: "Luisa ", nota: 3.5},
        {nombre:"Pedro", nota: 4.2},
        {nombre: "Juan", nota: 2.8}
    ];
    const reporte=reportes(alumnos)
    console.log(reporte)
}
nom()