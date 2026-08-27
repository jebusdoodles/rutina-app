import { useEffect, useState } from 'react'; 
import { View, Text, Pressable, FlatList, StyleSheet } from 'react-native'; 
import { obtenerListaDeHoy } from '../src/usecases/obtenerListaDeHoy'; 
import {
    marcarEjercicioComoHecho, 
    desmarcarEjercicio,
} from '../src/services/progresoService'; 

const DIA_DE_PRUEBA = null; 

export default function HomeScreen(){
    const [lista, setLista] = useState(null); 
    useEffect(() => {
        obtenerListaDeHoy(DIA_DE_PRUEBA).then(setLista);
    }, []); 

    async function alternarEjercicio(idEjercicio){
        const ejercicio = lista.ejercicios.find((e) => e.id === idEjercicio); 
        const progreso = ejercicio.completado 
            ? await desmarcarEjercicio(lista.fecha, idEjercicio)
            : await marcarEjercicioComoHecho(lista.fecha, idEjercicio, lista.totalEjercicios); 

        setLista((previa) => {
            const ejercicios = previa.ejercicios.map((e) => ({
                ...e, 
                completado: progreso.ejerciciosCompletados.includes(e.id), 
            })); 
            return {
                ...previa, 
                ejercicios, 
                completados: ejercicios.filter((e) => e.completado).length, 
                diaCompletado: progreso.diaCompletado, 
            }; 
        }); 
    }

    if(!lista){
        return(
            <View style={styles.centro}>
                <Text style={styles.textoSuave}>Cargando...</Text>
            </View>
        ); 
    }

    if(lista.esDescanso){
        return(
            <View style={styles.centro}>
                <Text style={styles.descanso}>
                    Hoy es dia de {' '}
                    <Text style={styles.resaltado}>recuperacion</Text>
                </Text>
            </View>
        ); 
    }

    return(
        <View style={styles.contador}>
            <Text style={styles.titulo}>
                Hoy toca, <Text style={styles.resaltado}>{lista.titulo.toUpperCase()}</Text>
            </Text>
            <Text style={styles.contador}>
                {lista.completados} de {lista.totalEjercicios} completados
                {lista.diaCompletado ? '🎉' : ''}
            </Text>

            <FlatList
                data={lista.ejercicios}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.lista}
                renderItem={({ item }) => (
                    <Pressable
                        style={[styles.tarjeta, item.completado && styles.tarjetaCompletada]}
                        onPress={() => alternarEjercicio(item.id)}
                    >
                        <View style={styles.textos}>
                            <Text style={styles.nombre}>{item.nombre}</Text>
                            <Text style={styles.detalle}>
                                {item.repeticiones} repeticiones x {item.series} seires
                            </Text>
                        </View>
                        <View style={[styles.check, item.completado && styles.checkCompletado]}>
                            {item.completado ? <Text style={styles.checkTexto}>✓</Text> : null} 
                        </View>
                    </Pressable>
                )}
            />
        </View>
    ); 
}

const styles = StyleSheet.create({
    contenedor: { 
        flex: 1,
        backgroundColor: '#141414',
        padding: 24, 
        paddingTop: 60
     }, 
     titulo: {
        color: '#fff', 
        fontSize: 26, 
     }, 
     resaltado: {
        color: '#ffc400', 
        fontWeight: '800', 
     },
     contador: {
        color: '#888888', 
        marginTop: 8, 
        marginBottom: 16, 
     }, 
     lista: {
        paddingBottom: 40, 
     }, 
     tarjeta: {
        backgroundColor: '#fff', 
        borderRadius: 12, 
        padding: 16, 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        marginBottom: 12, 
     }, 
     tarjetaCompletada: {
        backgroundColor: '#ffc400', 
     }, 
     textos: {
        flex: 1, 
        paddingRight: 12, 
     }, 
     nombre: {
        color: '#111111', 
        fontSize: 16, 
        fontWeight: '600', 
     }, 
     detalle: {
        color: '#666666', 
        marginTop: 4,
     }, 
     check: {
        width: 34, 
        height: 34, 
        borderRadius: 17, 
        backgroundColor: '#dddddd',
        alignItems: 'center', 
        justifyContent: 'center'
     }, 
     checkCompletado: {
        backgroundColor: '#fff'
     },
     checkTexto: {
        color: '#D32f2f', 
        fontSize: 18, 
        fontWeight: '700'
     }, 
     centro: {
        flex: 1, 
        backgroundColor: '#141414', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: 24, 
     }, 
     descanso: {
        color: '#ffffff', 
        fontSize: 22, 
        textAlign: 'center'
     }, 
     textoSuave: {
        color: '#888888'
     }
}); 