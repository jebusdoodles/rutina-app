import { DIAS_SEMANA, RUTINA_SEMANAL, EJERCICIOS } from "../data/rutina";

function obtenerDiaDeRutina(idDia){
    return RUTINA_SEMANAL.find((d) => d.dia === idDia) ?? null; 
}

export function obtenerTodosLosDias(){
    return DIAS_SEMANA; 
}

export function obtenerRutinaDelDia(idDia){
    const dia = obtenerDiaDeRutina(idDia); 
    if(!dia || !dia.area) return null; 
    return {
        dia: dia.dia, 
        titulo: dia.titulo, 
        ejercicios: obtenerEjerciciosDelDia(idDia), 
    }; 
}

export function obtenerEjerciciosDelDia(idDia){
    const dia = obtenerDiaDeRutina(idDia); 
    if(!dia || !dia.area) return []; 
    return EJERCICIOS.filter((e) => e.area === dia.area); 
}

export function esDiaActivo(idDia){
    const dia = obtenerDiaDeRutina(idDia); 
    return Boolean(dia && dia.area); 
}

export function esDiaDescanso(idDia){
    return !esDiaActivo(idDia); 
}
