import React, { useState } from 'react';

import { StyleSheet, Text, TextInput, Image, TouchableOpacity, View } from 'react-native';


export default function App() {
  var [valor1, setValor1] = useState('');
  var [valor2, setValor2] = useState('');
  var [resultado, setResultado] = useState('');

  var calcular = (operador) => {
    if (valor1 === '' || valor2 === '') {
      setResultado('Preencha os dois números, amigo!');
      return;
    }

    var num1 = Number(valor1);
    var num2 = Number(valor2);
    var res = 0;

    if (operador === '+') {
      res = num1 + num2;
    } else if (operador === '-') {
      res = num1 - num2;
    } else if (operador === '*') {
      res = num1 * num2;
    } else if (operador === '/') {
      if (num1 === 0) {
        setResultado('Não pode dividir por zero, amigo :c');
        return;
      }
       if (num2 === 0) {
        setResultado('Não pode dividir por zero, amigo :c');
        return;
      }
      res = num1 / num2;
    }

    setResultado('Resultado: ' + res);
  };


  return (
    <View style={styles.container}>

      <Image source={require('./assets/mini-micro.png')} style={styles.imagem} />



      <TextInput
        style={styles.input}
        placeholder="Digite o primeiro número!"
        keyboardType="default"
        onChangeText={setValor1}
        value={valor1}
      />

      <TextInput
        style={styles.input}
        placeholder="Digite o segundo número!"
        keyboardType="default"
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

var styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8e8f0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#a3899c'
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ebd9a0',
    borderWidth: 2,
    borderRadius: 10,
    paddingHorizontal: 10,
    fontSize: 18,
    backgroundColor: '#fff',
    marginBottom: 10
  },
  botoes: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginVertical: 20
  },
  botao: {
    backgroundColor: '#a3899c',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 15
  },
  botaoTexto: {
    color: '#fff',
  fontSize: 22,
    fontWeight: 'bold'
  },
  resultado: {
    fontSize: 22,
    color: '#a3899c',
    marginTop: 15,
    fontWeight: 'bold',
    backgroundColor: '#ebd9a0'
  },
  imagem: {
    width: 300,
    height: 300,
    marginBottom: 0
  }
});