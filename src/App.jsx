import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  const [input, setInput] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [todoList, setTodoList] = useState([]);
  const [editId, setEditId] = useState("");

  const addTodoItem = () => {
    if (isEdit) {
      setTodoList(
        todoList.map((t) =>
          t.id === editId ? { ...t, text: input } : t
        )
      );
      setIsEdit(false);
    } else {
      const item = {
        id: todoList.length + 1,
        text: input,
        completed: false,
      };
      setTodoList((prev) => [...prev, item]);
    }
    setInput("");
  };

  const toggleCompleted = (id) => {
    setTodoList(
      todoList.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTodo = (id) => {
    setTodoList(todoList.filter((t) => t.id !== id));
  };

  const editTodo = (id) => {
    const item = todoList.find((t) => t.id === id);
    setIsEdit(true);
    setInput(item.text);
    setEditId(id);
  };

  return (
    <div className="container">
      <input
        type="text"
        placeholder="Enter todo"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addTodoItem}>
        {isEdit ? "Edit" : "Add"}
      </button>

      <ul>
        {todoList.map((t) => (
          <li key={t.id}>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleCompleted(t.id)}
            />
            <span className={t.completed ? "strikeThrough" : ""}>
              {t.text}
            </span>
            <button onClick={() => deleteTodo(t.id)}>Delete</button>
            <button onClick={() => editTodo(t.id)}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
