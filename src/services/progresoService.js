import AsyncStorage from "@react-native-async-storage/async-storage";
import { obtenerDiaDeLaSemana } from "./fechaService";

const PREFIJO_CLAVE = '@progreso_'; 

//convierte la clave "2026-08-15" en un objeto local
function fechaDesdeClave(clave){
    const [anio, mes, dia] = clave.split('-').map(Number);
    return new Date(anio, mes -1, dia);  
}

function claveDe(fecha){
    return PREFIJO_CLAVE + fecha; 
}

function crearProgresoVacio(fecha){
    return{
        fecha, 
        dia: obtenerDiaDeLaSemana(fechaDesdeClave(fecha)), 
        ejerciciosCompletados: [], 
        diaCompletado: false, 
    }; 
}

//Cargar el progreso de una fecha (vacio si no hay nada)
export async function cargarProgreso(fecha){
    const texto = await AsyncStorage.getItem(claveDe(fecha)); 
    if(!texto) return crearProgresoVacio(fecha); 
    return JSON.parse(texto); 
}

//Guardar progreso de una fecha
export async function guardarProgreso(progreso){
    await AsyncStorage.setItem(claveDe(progreso.fecha), JSON.stringify(progreso)); 
}

//marcar ejercicio como hecho
export async function marcarEjercicioComoHecho(fecha, idEjercicio, totalEjercicios = 0){
    const progreso = await cargarProgreso(fecha); 
    if(!progreso.ejerciciosCompletados.includes(idEjercicio)){
        progreso.ejerciciosCompletados.push(idEjercicio); 
    }
    progreso.diaCompletado = 
        totalEjercicios > 0 && progreso.ejerciciosCompletados.length >= totalEjercicios; 
    await guardarProgreso(progreso); 
    return progreso; 
}

//desmarcar ejercicio
export async function desmarcarEjercicio(fecha, idEjercicio){
    const progreso = await cargarProgreso(fecha); 
    progreso.ejerciciosCompletados = progreso.ejerciciosCompletados.filter(
        (id) => id !== idEjercicio
    ); 
    progreso.diaCompletado = false; 
    await guardarProgreso(progreso); 
    return progreso; 
}

//limpiar dia
export async function limpiarDia(fecha){
    await AsyncStorage.removeItem(claveDe(fecha)); 
}