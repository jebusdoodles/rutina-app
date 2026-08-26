import { generarClaveDeFecha, obtenerDiaDeLaSemana } from "../services/fechaService";
import { obtenerRutinaDelDia, esDiaActivo, esDiaDescanso } from '../services/rutinaService';
import { cargarProgreso } from "../services/progresoService";

export async function obtenerListaDeHoy(diaForzado = null){
    const fecha = generarClaveDeFecha(); 
    const dia = diaForzado ?? obtenerDiaDeLaSemana(); 

    //Si es descanso devolvemos la bandera para que el Home muestre un UI
    if(!esDiaActivo(dia)){
        return { fecha, dia, esDiaDescanso: true, titulo: null, ejercicios: [] }; 
    }

    const rutina = obtenerRutinaDelDia(dia); 

    const progreso = await cargarProgreso(fecha); 

    const ejercicios = rutina.ejercicios.map((ejercicio) => ({
        ...ejercicio, 
        completado: progreso.ejerciciosCompletados.includes(ejercicio.id), 
    })); 

    const completados = ejercicios.filter((e) => e.completado).length; 

    return {
        fecha, 
        dia,
        esDescanso: false, 
        titulo: rutina.titulo, 
        ejercicios, 
        totalEjercicios: ejercicios.length, 
        completados, 
        diaCompletado: progreso.diaCompletado, 
    }; 
}