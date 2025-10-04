import { useState, useEffect } from "react";

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [
      { id: 1, text: "Belajar React", done: false },
      { id: 2, text: "Belajar Tailwindcss", done: true },
    ];
  });
  const [newTodo, setNewTodo] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | completed

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodos([...todos, { id: Date.now(), text: newTodo.trim(), done: false }]);
    setNewTodo("");
  };

  const deleteTodo = (id) => setTodos(todos.filter(todo => todo.id !== id));
  const toggleDone = (id) =>
    setTodos(todos.map(todo => todo.id === id ? { ...todo, done: !todo.done } : todo));

  // Filter logic
  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.done;
    if (filter === "completed") return todo.done;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200 flex flex-col justify-center items-center p-6">
      <h1 className="text-5xl font-bold mb-8 text-purple-800 drop-shadow-lg">✨ My Todo List ✨</h1>

      {/* Input tambah task */}
      <div className="flex w-full max-w-lg mb-8 shadow-md rounded-xl overflow-hidden">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Tambah task baru..."
          className="flex-1 px-5 py-3 rounded-l-xl border-none focus:ring-2 focus:ring-purple-400 text-gray-700"
        />
        <button
          onClick={addTodo}
          className="px-6 bg-purple-600 text-white font-semibold rounded-r-xl hover:bg-purple-700 transition-all"
        >
          Add
        </button>
      </div>

      {/* Tombol Filter */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-xl font-semibold transition-all ${
            filter === "all" ? "bg-purple-600 text-white" : "bg-white text-purple-600"
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter("active")}
          className={`px-4 py-2 rounded-xl font-semibold transition-all ${
            filter === "active" ? "bg-green-500 text-white" : "bg-white text-green-500"
          }`}
        >
          Active
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={`px-4 py-2 rounded-xl font-semibold transition-all ${
            filter === "completed" ? "bg-yellow-500 text-white" : "bg-white text-yellow-500"
          }`}
        >
          Completed
        </button>
      </div>

      {/* Daftar Todo */}
      <ul className="w-full max-w-lg space-y-4">
        {filteredTodos.map(todo => (
          <li
            key={todo.id}
            className="flex flex-col md:flex-row justify-between items-center bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all"
          >
            <span className={`text-lg md:text-xl font-medium ${todo.done ? "line-through text-gray-400" : "text-gray-800"}`}>
              {todo.done ? `✓ ${todo.text}` : todo.text}
            </span>

            <div className="flex gap-3 mt-3 md:mt-0">
              <button
                onClick={() => toggleDone(todo.id)}
                className={`px-4 py-1 rounded-xl font-semibold transition-all ${
                  todo.done ? "bg-yellow-400 text-white hover:bg-yellow-500" : "bg-green-400 text-white hover:bg-green-500"
                }`}
              >
                {todo.done ? "Undo" : "Done"}
              </button>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="px-4 py-1 rounded-xl bg-red-400 text-white font-semibold hover:bg-red-500 transition-all"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
