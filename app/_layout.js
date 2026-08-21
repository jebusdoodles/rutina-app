import { Stack } from 'expo-router'; 
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';

export default function RootLayout(){
    return(
        <SafeAreaProvider>
            <SafeAreaView style={styles.contenedor}>
                <Stack 
                    screenOptions={{
                        headerShown: false, 
                        contentStyle: {backgroundColor: '#141414'}
                    }}
                />
            </SafeAreaView>
        </SafeAreaProvider>
    ); 
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1, 
        backgroundColor: '#141414',
    }
})