import { Pressable, Text, View, StyleSheet } from 'react-native'; 
import { LinearGradient } from 'expo-linear-gradient'; 

export default function TarjetaEjercicio({ ejercicio, onPress }){
    return(
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [styles.tarjeta, pressed && styles.tarjetaPresionada]}
        >
            {ejercicio.completado ? (
                <LinearGradient 
                    colors={['#ffcc00', '#ff6600']}
                    start={{ x: 0, y:0 }}
                    end={{ x: 0.6, y: 1 }}
                    style={StyleSheet.absoluteFill}
                />
            ) : null}

            <View style={styles.fila}>
                <View style={styles.textos}>
                    <Text style={[styles.nombre, ejercicio.completado && styles.nombreCompletado]}>
                        {ejercicio.nombre}
                    </Text>
                    <Text style={[styles.nombre, ejercicio.completado && styles.detalleCompletado]}>
                        {ejercicio.repeticiones} repeticiones x {ejercicio.series} series
                    </Text>
                </View>

                {ejercicio.completado ? (
                    <View style={styles.checkActivo}>
                        <Text style={styles.checkIcono}>✓</Text>
                    </View>
                ) : (
                    <View style={styles.checkInactivo} /> 
                )}
            </View>
        </Pressable>
    ); 
}

const styles = StyleSheet.create({
    tarjeta: {
        borderRadius: 18,
        backgroundColor: '#FFF', 
        marginBottom: 14, 
        overflow: 'hidden', 
    }, 
    tarjetaPresionada: {
        opacity: 0.85, 
    }, 
    fila: {
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        padding: 16, 
    }, 
    textos: {
        flex: 1, 
        paddingRight: 12, 
    }, 
    nombre: {
        color: '#000', 
        fontSize: 16, 
        fontWeight: '600', 
    }, 
    nombreCompletado: {
        color: '#fff', 
        fontWeight: '700', 
    }, 
    detalle: {
        color: '#555', 
        marginTop: 4, 
        fontSize: 14, 
    }, 
    detalleCompletado: {
        color: 'rgba(255, 255, 255, 0.85)'
    }, 
    checkInactivo: {
        width: 36, 
        height: 36, 
        borderRadius: 18, 
        backgroundColor: '#ccc', 
    }, 
    checkActivo: {
        width: 36, 
        height: 36, 
        borderRadius: 18, 
        borderWidth: 2, 
        borderColor: '#fff', 
        backgroundColor: 'transparent', 
        alignItems: 'center', 
        justifyContent: 'center', 
    }, 
    checkIcono: {
        color: '#ff0004', 
        fontSize: 18, 
        fontWeight: '800'
    }, 
}); 