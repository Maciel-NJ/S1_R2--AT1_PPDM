import { View, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={[styles.box, styles.box1]} /> 
      <View style={[styles.box, styles.box2]} />
      <View style={[styles.box, styles.box3]} />
    </View>
    //Adicionar dois tipos de "styles", um geral para definir tamanho; e outro específico para definir a cor.
  );
}
const styles = StyleSheet.create({ //Deixando com espaços iguais e retos
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20
  },

  box: {
    width: 80,
    height: 80
  },


  box1: {
    backgroundColor: 'darkblue'
  },


  box2: {
    backgroundColor: 'darkgray'
  },


  box3: {
    backgroundColor: 'darkgreen'
  }
});