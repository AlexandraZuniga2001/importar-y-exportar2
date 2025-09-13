
import finSemana from "../exportar/ejercicio4.js"
function fin(){
    const datosf=["2025-09-13", "2025-09-11" , "2025-09-14"];
    for (let i = 0; i <datosf.length; i++){
        let respue=finSemana(datosf[i]);
        console.log(`${datosf[i]} :  ${respue}`);
    }
    
}
fin()
