import { View, Text, StyleSheet } from 'react-native'; 
import { obtenerRutinaDelDia, esDiaDescanso } from '../src/services/rutinaService';
import { obtenerDiaDeLaSemana, generarClaveDeFecha, cambioElDia } from '../src/services/fechaService';

const rutinaPrueba = obtenerRutinaDelDia('lunes'); 

export default function HomeScreen(){
    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>
                Hoy toca, <Text style={styles.resaltado}>BRAZO</Text>
            </Text>

            <Text style={styles.prueba}>
                Ejercicios del lunes: {rutinaPrueba.ejercicios.length}
            </Text>
            <Text style={styles.prueba}>
                ¿Sábado es descanso? { esDiaDescanso('sabado') ? 'Si' : 'No' }
            </Text>

            <Text style={styles.prueba}>
              Hoy es: {obtenerDiaDeLaSemana()}  
            </Text>
            <Text style={styles.prueba}>
                Clave: {generarClaveDeFecha()}
            </Text>
            <Text>
                ¿Cambio el dia? { cambioElDia('2026-08-04') ? 'Si' : 'No' }
            </Text>
        </View>
    ); 
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1, 
        backgroundColor: '#141414', 
        justifyContent: 'center', 
        padding: 24, 
    },
    titulo: {
        color: '#fff', 
        fontSize: 26, 
    }, 
    resaltado: {
        color: '#ffc400', 
        fontWeight: '800'
    }, 
    prueba: {
        color: '#888', 
        marginTop: 8, 
    }
})