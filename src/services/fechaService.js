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

//15 de octubre
// Letras de un solo carácter para el resumen semanal.
const LETRAS_POR_ID = {
  domingo: 'D',
  lunes: 'L',
  martes: 'M',
  miercoles: 'M',
  jueves: 'J',
  viernes: 'V',
  sabado: 'S',
};

// Devuelve los 7 días de la semana actual (domingo a sábado).
export function obtenerSemanaActual(fecha = obtenerHoy()) {
  const inicio = new Date(fecha);
  inicio.setDate(fecha.getDate() - fecha.getDay()); // retrocede al domingo

  const semana = [];
  for (let i = 0; i < 7; i++) {
    const dia = new Date(inicio);
    dia.setDate(inicio.getDate() + i);
    const id = IDS_POR_INDICE[dia.getDay()];
    semana.push({
      id,
      letra: LETRAS_POR_ID[id],
      clave: generarClaveDeFecha(dia),
    });
  }
  return semana;
}