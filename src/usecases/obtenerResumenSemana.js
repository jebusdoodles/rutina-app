import { obtenerSemanaActual } from '../services/fechaService';
import { esDiaActivo, obtenerEjerciciosDelDia } from '../services/rutinaService';
import { cargarProgreso } from '../services/progresoService';

export async function obtenerResumenSemana() {
  const semana = obtenerSemanaActual();
  const dias = [];
  let completados = 0;
  let activos = 0;

  for (const dia of semana) {
    // Estado 1: descanso (sábado y domingo).
    if (!esDiaActivo(dia.id)) {
      dias.push({ ...dia, estado: 'descanso' });
      continue;
    }

    activos += 1;
    const progreso = await cargarProgreso(dia.clave);
    const total = obtenerEjerciciosDelDia(dia.id).length;
    const hechos = progreso.ejerciciosCompletados.length;

    // Estados 2, 3 y 4.
    let estado = 'sinEjercicios';
    if (hechos >= total && total > 0) estado = 'completado';
    else if (hechos > 0) estado = 'parcial';

    if (estado === 'completado') completados += 1;
    dias.push({ ...dia, estado });
  }

  return { dias, completados, activos };
}