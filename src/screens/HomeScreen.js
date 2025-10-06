import { Pressable, StyleSheet, Text, View } from 'react-native'


export default function HomeScreen ({navigation}) {

    return (
        <View style={styles.container}>
        <Text style={styles.title}>Home</Text>
        <Text style={styles.bienvenido}>Bienvenid@ </Text>

        <Pressable style={styles.boton} onPress={() => {
            navigation.navigate('Login')
        }}
        >
            <Text style={styles.botonTexto}>Log in</Text>
        </Pressable>
        </View>
    )
}



const styles = StyleSheet.create({
    container: {
    flex: 1, // ocupa toda la pantalla
    justifyContent: 'center', // centra verticalmente
    alignItems: 'center', // centra horizontalmente
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  bienvenido: {
    fontSize: 24,
    marginBottom: 30,
  },
  boton: {
    backgroundColor: '#1976d2',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  botonTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
})