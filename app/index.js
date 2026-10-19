import { useEffect, useRef, useState } from "react";
import { View, Text, FlatList, AppState, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { obtenerListaDeHoy } from '../src/usecases/obtenerListaDeHoy'; 
import { cambioElDia } from "../src/services/fechaService";

import ResumenSemana from '../src/components/ResumenSemana';

import {
    marcarEjercicioComoHecho, 
    desmarcarEjercicio, 
} from '../src/services/progresoService'; 
import TarjetaEjercicio from "../src/components/TarjetaEjercicio";

export default function HomeScreen(){
    const [lista, setLista] = useState(null); 
    const listaRef = useRef(null); 
    const insets = useSafeAreaInsets(); 

    const [versionSemana, setVersionSemana] = useState(0);

    useEffect(() => {
        listaRef.current = lista; 
    }, [lista]); 

    async function refrescar(){
        setLista(await obtenerListaDeHoy()); 
    }

    useEffect(() => {
        refrescar(); 

        const subscription = AppState.addEventListener('change', (estado) => {
            if(estado !== 'active') return; 
            const actual = listaRef.current; 
            if(!actual || cambioElDia(actual.fecha)){
                refrescar();
                setVersionSemana((v) => v + 1); 
            }
        }); 

        return () => subscription.remove();  
    }, []); 

    async function alternarEjercicio(idEjercicio){
        const ejercicio = lista.ejercicios.find((e) => e.id ===idEjercicio); 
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

        setVersionSemana((v) => v + 1);
    }

    if(!lista){
        return(
            <View style={styles.centro}>
                <Text style={styles.textoSuave}>Cargando...</Text>
            </View>
        )
    }

    if(lista.esDescanso){
        return(
            <View style={styles.centro}>
                <Text style={styles.descanso}>
                    Hoy es dia de {'\n'}
                    <Text style={styles.descansoResaltado}>recuperación</Text>
                </Text>
            </View>
        ); 
    }
    
    return(
        <View style={[styles.contenedor, {paddingTop: insets.top + 24}]}>
            <ResumenSemana version={versionSemana} />
            <Text style={styles.titulo}>
                Hoy toca, {' '}
                        <Text style={styles.tituloResaltado}>{lista.titulo.toUpperCase()}</Text>
            </Text>
            <Text style={styles.contador}>
                {lista.completados} de {lista.totalEjercicios} completados 
                {lista.diaCompletado ? '· ¡Día completado! 💪' : ''}  
            </Text>

            <FlatList 
                data={lista.ejercicios}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.lista}
                renderItem={({ item }) => (
                    <TarjetaEjercicio 
                        ejercicio={item}
                        onPress={() => alternarEjercicio(item.id)}
                    />
                )}
            />
        </View>
    ); 
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1, 
        backgroundColor: '#141414', 
        paddingHorizontal: 20,
    }, 
    titulo: {
        color: '#fff', 
        fontSize: 26, 
    }, 
    tituloResaltado: {
        color: '#ffcc00', 
        fontWeight: '800', 
    }, 
    contador: {
        color: '#777', 
        marginTop: 6, 
        marginBottom: 18, 
        fontSize: 13, 
    }, 
    lista: {
        paddingBottom: 40
    }, 
    centro: {
        flex: 1, 
        backgroundColor: '#141414', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: 24, 
    }, 
    descanso: {
        color: '#fff', 
        fontSize: 24, 
        textAlign: 'center', 
        lineHeight: 34, 
    }, 
    descansoResaltado: {
        color: '#ffcc00', 
        fontWeight: '700', 
    }, 
    textoSuave: {
        color: '#777'
    }
}); 