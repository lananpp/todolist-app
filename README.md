# 📱 Lista de Tarefas (To-Do List)

Aplicativo de lista de tarefas desenvolvido com React Native utilizando Expo.
O app permite gerenciar tarefas com persistência local, mantendo os dados mesmo após fechar e reabrir o aplicativo.

---

## ✨ Funcionalidades

* Adicionar novas tarefas
* Visualizar lista de tarefas
* Marcar tarefas como concluídas (texto riscado)
* Remover tarefas da lista
* 💾 Persistência local com AsyncStorage

---

## 🛠️ Tecnologias utilizadas

* React Native
* Expo
* TypeScript
* AsyncStorage

---

## 💾 Persistência de dados

O aplicativo utiliza o AsyncStorage para armazenar as tarefas localmente no dispositivo.

As tarefas são:

* salvas automaticamente ao serem adicionadas, editadas ou removidas
* carregadas automaticamente ao iniciar o aplicativo

Isso garante que os dados não sejam perdidos ao fechar e abrir o app.

---

## 🚀 Como executar o projeto

### 1. Clone o repositório

```bash
git clone <link-do-repositorio>
```

---

### 2. Acesse a pasta do projeto

```bash
cd todolist-app
```

---

### 3. Instale as dependências

```bash
npm install
```

---

### 4. Instale o AsyncStorage (caso necessário)

```bash
npx expo install @react-native-async-storage/async-storage
```

---

### 5. Execute o projeto

```bash
npx expo start -c
```

---

### 6. Abra no celular

* Instale o aplicativo Expo Go
* Escaneie o QR Code exibido no terminal ou navegador

---

## 📌 Observações

Este projeto foi desenvolvido para fins acadêmicos na disciplina de Desenvolvimento de Aplicações Mobile.

---