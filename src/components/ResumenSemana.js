import { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { obtenerResumenSemana } from '../usecases/obtenerResumenSemana';

// Un solo lugar con los colores de cada estado.
const COLORES = {
  descanso: '#4A4A4A',      // letra + círculo relleno
  sinEjercicios: '#D9D9D9', // letra + contorno
  parcial: '#FFCC00',       // letra + contorno
  completado: '#FF0004',    // letra + flama
};

export default function ResumenSemana({ version = 0 }) {
  const [resumen, setResumen] = useState(null);

  // Recarga cada vez que Home avisa que cambió el progreso (o el día).
  useEffect(() => {
    obtenerResumenSemana().then(setResumen);
  }, [version]);

  if (!resumen) return null;

  return (
    <View style={styles.contenedor}>
      <Text style={styles.contador}>
        <Text style={styles.numeroCompletados}>{resumen.completados}</Text>
        <Text style={styles.contadorTexto}> de </Text>
        <Text style={styles.numeroActivos}>{resumen.activos}</Text>
        <Text style={styles.contadorTexto}> días{'\n'}completados</Text>
      </Text>

      <View style={styles.dias}>
        {resumen.dias.map((dia) => (
          <View key={dia.clave} style={styles.dia}>
            <Text style={[styles.letra, { color: COLORES[dia.estado] }]}>
              {dia.letra}
            </Text>

            {dia.estado === 'completado' ? (
              <Image
                source={require('../../assets/fuego.png')}
                style={styles.fuego}
                resizeMode="contain"
              />
            ) : (
              <View
                style={[
                  styles.circulo,
                  dia.estado === 'descanso'
                    ? {
                        backgroundColor: COLORES.descanso,
                        borderColor: COLORES.descanso,
                      }
                    : { borderColor: COLORES[dia.estado] },
                ]}
              />
            )}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  contador: { flex: 1, paddingRight: 12 },
  contadorTexto: { color: '#FFFFFF', fontSize: 14, lineHeight: 20 },
  numeroCompletados: { color: '#FFCC00', fontSize: 14, fontWeight: '800' },
  numeroActivos: { color: '#FF0004', fontSize: 14, fontWeight: '800' },
  dias: { flexDirection: 'row', alignItems: 'center' },
  dia: { alignItems: 'center', width: 28, marginHorizontal: 4 },
  letra: { fontSize: 14, fontWeight: '700', marginBottom: 6 },
  circulo: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    backgroundColor: 'transparent',
  },
  fuego: { width: 24, height: 24 },
});