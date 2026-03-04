import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { absoluteFill } from 'react-native/types_generated/Libraries/StyleSheet/StyleSheetExports';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>Beba Água💧</Text>
        <Text style={styles.appSubTitle}>Hidratação diária</Text>
      </View>
      {/* indicador visual */}
      <View style={styles.content}>
        {/* Circulo*/}
        <View style={styles.outerCircle}>
          <View style={styles.waterLevel}>
        
          </View>
        </View>
      </View>
      {/* NIVEL DE ÁGUA */}
      
      {/* Botões */}
      <Text>ooi</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f9Ff',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
  header: {
    marginTop: 60,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0369A1',
  },
  appSubTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#38bdf8',
    letterSpacing: 2,
    marginTop: 4,
  },
  content: {
    alignItems: 'center',
    width: '100%',
  },
  outerCircle: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 8,
    borderColor: '#BAE6FD',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 5},
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  waterLevel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: '60%',
    backgroundColor: '#0EA5E9',
    opacity: 0.2,
  }
});
