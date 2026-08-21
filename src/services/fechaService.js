const IDS_POR_INDICE = [
    'domingo', 
    'lunes', 
    'martes', 
    'miercoles', 
    'jueves', 
    'viernes', 
    'sabado'
]; 

function conDosDigitos(numero){
    return String(numero).padStart(2, '0'); 
}

//obtener hoy
export function obtenerHoy(){
    return new Date(); 
}

//obtener el dia de la semana
export function obtenerDiaDeLaSemana(fecha = obtenerHoy()){
    return IDS_POR_INDICE[fecha.getDay()]; 
}

//generar una clave de fecha unica 2026-08-15
export function generarClaveDeFecha(fecha = obtenerHoy()){
    const anio = fecha.getFullYear(); 
    const mes = conDosDigitos(fecha.getMonth() + 1); 
    const dia = conDosDigitos(fecha.getDate()); 
    return `${anio}-${mes}-${dia}`; 
}

//saber si el dia cambio
export function cambioElDia(claveGuardada){
    return claveGuardada !== generarClaveDeFecha(); 
}