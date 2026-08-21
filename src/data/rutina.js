import ejerciciosJson from './ejercicios.json'; 

function limpiar(valor){
    return typeof valor === 'string'? valor.trim() : valor;
}

export const EJERCICIOS = ejerciciosJson.map((raw) => ({
    id: limpiar(raw['id '] ?? raw.id), 
    nombre: limpiar(raw['nombre '] ?? raw.nombre), 
    series: Number(raw['series '] ?? raw.series),
    repeticiones: Number(raw['repeticiones '] ?? raw.repeticiones), 
    peso: limpiar(raw['peso '] ?? raw.peso), 
    area: limpiar(raw['area '] ?? raw.area), 
})); 

export const DIAS_SEMANA = [
    {id: 'lunes', nombre: 'Lunes', orden: 1},
    {id: 'martes', nombre: 'Martes', orden: 2},
    {id: 'miercoles', nombre: 'Miercoles', orden: 3},
    {id: 'jueves', nombre: 'Jueves', orden: 4},
    {id: 'viernes', nombre: 'Viernes', orden: 5},
    {id: 'sabado', nombre: 'Sabado', orden: 6},
    {id: 'domingo', nombre: 'Domingo', orden: 7},
]; 

export const RUTINA_SEMANAL = [
    { dia: 'lunes', titulo: 'Brazo', area: 'brazo' }, 
    { dia: 'martes', titulo: 'Pierna', area: 'pierna' }, 
    { dia: 'miercoles', titulo: 'Pecho', area: 'pecho' }, 
    { dia: 'jueves', titulo: 'Brazo', area: 'brazo' }, 
    { dia: 'viernes', titulo: 'Pierna', area: 'pierna' },
    { dia: 'sabado', titulo: null, area: null }, 
    { dia: 'domingo', titulo: null, area: null }, 
]; 