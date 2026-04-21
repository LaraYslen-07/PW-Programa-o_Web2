import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  function handleAddTask(e) {
    e.preventDefault();

    if (input.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setInput("");
  }

  function handleToggleTask(id) {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function handleRemoveTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div style={{ padding: 20 }}>
      <h2>Lista de Tarefas</h2>

      <form onSubmit={handleAddTask}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite uma tarefa"
        />
        <button type="submit">Adicionar</button>
      </form>

      <div style={{ marginTop: 10 }}>
        <button onClick={() => setFilter("all")}>Todas</button>
        <button onClick={() => setFilter("pending")}>Pendentes</button>
        <button onClick={() => setFilter("completed")}>Concluídas</button>
      </div>

      <ul>
        {filteredTasks.map(task => (
          <li key={task.id}>
            <span
              onClick={() => handleToggleTask(task.id)}
              style={{
                cursor: "pointer",
                textDecoration: task.completed ? "line-through" : "none"
              }}
            >
              {task.text}
            </span>

            <button onClick={() => handleRemoveTask(task.id)}>
              ❌
            </button>
          </li>
        ))}
      </ul>

      {filteredTasks.length === 0 && <p>Nenhuma tarefa</p>}
    </div>
  );
}

export default App;