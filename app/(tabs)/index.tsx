import { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Index() {
  const [tarefa, setTarefa] = useState('');
  const [lista, setLista] = useState<any[]>([]);

  function adicionarTarefa() {
    if (tarefa.trim() === '') return;

    setLista([
      ...lista,
      { id: Date.now().toString(), texto: tarefa, concluida: false }
    ]);
    setTarefa('');
  }

  function marcarConcluida(id: string) {
    const novaLista = lista.map(item => {
      if (item.id === id) {
        return { ...item, concluida: !item.concluida };
      }
      return item;
    });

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