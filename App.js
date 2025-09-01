import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [valor1, setValor1] = useState('');
  const [valor2, setValor2] = useState('');
  const [resultado, setResultado] = useState('');

  const calcular = (operador) => {
    if (valor1 === '' || valor2 === '') {
      setResultado('Preencha os dois números!');
      return;
    }

    const num1 = Number(valor1);
    const num2 = Number(valor2);
    let res = 0;

    if (operador === '+') {
      res = num1 + num2;
    } else if (operador === '-') {
      res = num1 - num2;
    } else if (operador === '*') {
      res = num1 * num2;
    } else if (operador === '/') {
      if (num2 === 0) {
        setResultado('Não pode dividir por zero, migo :c');
        return;
      }
      res = num1 / num2;
    }

    setResultado('Resultado: ' + res);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Micro-mini calculadora!</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o primeiro número!"
        keyboardType="numeric"
        onChangeText={setValor1}
        value={valor1}
      />

      <TextInput
        style={styles.input}
        placeholder="Digite o segundo número!"
        keyboardType="numeric"
        onChangeText={setValor2}
        value={valor2}
      />

      <View style={styles.botoes}>
        <TouchableOpacity style={styles.botao} onPress={() => calcular('+')}>
          <Text style={styles.botaoTexto}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={() => calcular('-')}>
          <Text style={styles.botaoTexto}>−</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={() => calcular('*')}>
          <Text style={styles.botaoTexto}>×</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={() => calcular('/')}>
          <Text style={styles.botaoTexto}>÷</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.resultado}>{resultado}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDCADB',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#DF5198'
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#97BBE9',
    borderWidth: 2,
    borderRadius: 10,
    paddingHorizontal: 10,
    fontSize: 18,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  botoes: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginVertical: 20,
  },
  botao: {
    backgroundColor: '#5581B1',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  botaoTexto: {
    color: '#fff',
  fontSize: 22,
    fontWeight: 'bold',
  },
  resultado: {
    fontSize: 22,
    color: '#DF5198',
    marginTop: 15,
    fontWeight: 'bold',
  },
});