# ✅ Aplicação de Tarefas

Aplicação React para gerenciamento de tarefas (to-do list), com rotas, estado global via Context API e persistência no `localStorage`.

---

## ✨ Funcionalidades

- **Adicionar** tarefas com título e descrição opcional
- **Visualizar** lista de tarefas com contador de pendentes e concluídas
- **Editar** tarefas via modal
- **Excluir** tarefas individualmente
- **Marcar como concluída** com checkbox
- **Persistência automática** via `localStorage`
- Navegação entre páginas com **React Router**
- **Tema Escuro** e **Tema Claro**

---

## 🛠️ Tecnologias

- [React](https://react.dev/) 18+
- [React Router DOM](https://reactrouter.com/) v6
- [Create React App](https://create-react-app.dev/)
- Context API + Hooks (`useState`, `useEffect`)
- CSS-in-JS (estilos encapsulados, zero dependências de UI)

---

## 🚀 Como executar

### Pré-requisitos

- Node.js 16+
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone https://github.com/itsmebia/aplicacao-de-tarefas.git
cd aplicacao-de-tarefas

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm start
```

A aplicação estará disponível em `http://localhost:3000`.

---

## 📁 Estrutura do projeto

```
aplicacao-de-tarefas/
├── public/
│   └── index.html
├── src/
│   ├── context/
│   │   └── TaskContext.js     # Context API — estado global das tarefas
│   ├── components/
│   │   ├── Nav.js             # Barra de navegação com React Router
│   │   └── EditModal.js       # Modal de edição de tarefa
│   ├── pages/
│   │   ├── Home.js            # Lista de tarefas
│   │   └── AddTask.js         # Formulário de nova tarefa
│   ├── styles.js              # Estilos globais encapsulados
│   ├── App.js                 # Configuração de rotas e providers
│   └── index.js               # Ponto de entrada
├── package.json
└── README.md
```

---

## 🧩 Arquitetura

### Context API — `TaskContext`

Gerencia o estado global das tarefas e expõe as seguintes ações:

| Função | Descrição |
|---|---|
| `addTask(task)` | Adiciona uma nova tarefa |
| `removeTask(id)` | Remove uma tarefa pelo id |
| `editTask(task)` | Atualiza os dados de uma tarefa |
| `toggleTask(id)` | Alterna o status de concluída |

### Rotas

| Rota | Componente | Descrição |
|---|---|---|
| `/` | `Home` | Lista todas as tarefas |
| `/adicionar` | `AddTask` | Formulário para nova tarefa |

---

## 📚 Conceitos praticados

| Conceito | Aplicação |
|---|---|
| `useState` | Estado local de formulários e modal |
| `useEffect` | Sincronização com `localStorage` |
| `useContext` | Consumo do `TaskContext` nos componentes |
| `Context API` | Estado global das tarefas sem prop drilling |
| React Router v6 | `Routes`, `Route`, `NavLink`, `useNavigate` |
| `localStorage` | Persistência entre sessões |

---
