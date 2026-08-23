import { useEffect, useState} from 'react'; 
import { View, Text, StyleSheet, Button, ScrollView } from 'react-native'; 
import { generarClaveDeFecha } from '../src/services/fechaService';
import {
    cargarProgreso, 
    marcarEjercicioComoHecho, 
    desmarcarEjercicio, 
    limpiarDia,
} from '../src/services/progresoService'

export default function HomeScreen(){

    const fecha = generarClaveDeFecha(); 
    const [progreso, setProgreso] = useState(null); 

    useEffect(() => {
        async function refrescar(){
            setProgreso(await cargarProgreso(fecha)); 
        }
        refrescar(); 
    }, []); 

    return (
        <ScrollView style={styles.contenedor} contentContainerStyle={styles.contenido}>
            <Text style={styles.titulo}>Prueba de progreso</Text>
            <Text style={styles.prueba}>Fecha: {fecha}</Text>
            <Text style={styles.prueba}>
                Completados: {progreso? progreso.ejerciciosCompletados.join(', ') || '(ninguno)' : '---'}
            </Text>
            <Text style={styles.prueba}>
                Dia completado: {progreso ? String(progreso.diaCompletado) : '...'}
            </Text>

            <View style={styles.boton}>
                <Button 
                    title='Marcar curl-biceps'
                    onPress={async () => {
                        setProgreso(await marcarEjercicioComoHecho(fecha, 'curl-biceps', 6)); 
                    }}
                />
            </View>
            <View style={styles.boton}>
                <Button 
                    title="Desmarcar curl-biceps"
                    onPress={async () => {
                        setProgreso(await desmarcarEjercicio(fecha, 'curl-biceps')); 
                    }}
                />
            </View>
            <View style={styles.boton}>
                <Button 
                    title="Limpiar dia"
                    onPress={async () => {
                        await limpiarDia(fecha); 
                        setProgreso(await cargarProgreso(fecha)); 
                    }}
                />
            </View>
        </ScrollView>
    ); 
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1, 
        backgroundColor: '#141414', 
    },
    contenido: {
        padding: 24,
        paddingTop: 60, 
    },
    titulo: {
        color: '#fff', 
        fontSize: 26, 
        marginBottom: 16
    }, 
    resaltado: {
        color: '#ffc400', 
        fontWeight: '800'
    }, 
    prueba: {
        color: '#888', 
        marginTop: 8, 
    }, 
    boton: {
        marginTop: 12
    }
}); 