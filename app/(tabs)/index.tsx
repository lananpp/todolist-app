import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type Tarefa = {
  id: string;
  texto: string;
  concluida: boolean;
};

export default function Index() {
  const [tarefa, setTarefa] = useState('');
  const [lista, setLista] = useState<Tarefa[]>([]);

  // 🔹 SALVAR
  async function salvarTarefas(lista: Tarefa[]) {
    try {
      await AsyncStorage.setItem('tarefas', JSON.stringify(lista));
    } catch (error) {
      console.log(error);
    }
  }

  // 🔹 CARREGAR
  async function carregarTarefas() {
    try {
      const dados = await AsyncStorage.getItem('tarefas');
      if (dados) {
        setLista(JSON.parse(dados));
      }
    } catch (error) {
      console.log(error);
    }
  }

  // 🔹 carregar ao abrir
  useEffect(() => {
    carregarTarefas();
  }, []);

  // 🔹 salvar sempre que mudar
  useEffect(() => {
    salvarTarefas(lista);
  }, [lista]);

  function adicionarTarefa() {
    if (tarefa.trim() === '') return;

    setLista([
      ...lista,
      { id: Date.now().toString(), texto: tarefa, concluida: false }
    ]);
    setTarefa('');
  }

  function marcarConcluida(id: string) {
    const novaLista = lista.map(item =>
      item.id === id ? { ...item, concluida: !item.concluida } : item
    );
    setLista(novaLista);
  }

  function removerTarefa(id: string) {
    const novaLista = lista.filter(item => item.id !== id);
    setLista(novaLista);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>✨ Lista de Tarefas</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite uma tarefa..."
          placeholderTextColor="#aaa"
          value={tarefa}
          onChangeText={setTarefa}
        />

        <TouchableOpacity style={styles.botao} onPress={adicionarTarefa}>
          <Text style={styles.botaoTexto}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={() => marcarConcluida(item.id)}
            >
              <Text style={[styles.item, item.concluida && styles.concluida]}>
                {item.texto}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => removerTarefa(item.id)}>
              <Text style={styles.excluir}>❌</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: '#121212',
  },

  titulo: {
    fontSize: 26,
    marginBottom: 20,
    fontWeight: 'bold',
    color: '#DB7093',
    textAlign: 'center',
  },

  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  input: {
    flex: 1,
    backgroundColor: '#1e1e1e',
    padding: 12,
    borderRadius: 10,
    color: '#fff',
    borderWidth: 1,
    borderColor: '#DB7093',
  },

  botao: {
    marginLeft: 10,
    backgroundColor: '#DB7093',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    width: 50,
  },

  botaoTexto: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1e1e1e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#DB7093',
  },

  item: {
    fontSize: 16,
    color: '#fff',
  },

  concluida: {
    textDecorationLine: 'line-through',
    color: '#888',
  },

  excluir: {
    fontSize: 18,
  },
});