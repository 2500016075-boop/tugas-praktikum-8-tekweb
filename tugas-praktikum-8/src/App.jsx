import { useState } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('semua');

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      done: false
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'aktif') return !todo.done;
    if (filter === 'selesai') return todo.done;
    return true;
  });

  const totalTugas = todos.length;
  const tugasSelesai = todos.filter((todo) => todo.done).length;

  const filterClass = (namaFilter) =>
    `flex-1 cursor-pointer rounded-[10px] py-2 text-sm font-medium transition ${
      filter === namaFilter
        ? 'bg-linear-to-br from-primary to-primary-dark text-white shadow-md shadow-primary/35'
        : 'text-slate-500 hover:text-primary'
    }`;

  return (
    <div className="flex min-h-screen items-start justify-center overflow-x-hidden bg-linear-to-br from-primary via-[#a29bfe] to-[#74b9ff] px-4 py-12">
      <div className="w-full max-w-[520px] animate-card-enter rounded-3xl bg-white/95 p-5 shadow-[0_20px_50px_rgba(72,52,212,0.35)] sm:p-8">
        <div className="animate-fade-right [animation-delay:500ms]">
          <h2 className="bg-linear-to-r from-primary to-accent bg-clip-text text-3xl font-bold text-transparent">
            To-Do List
          </h2>
          <p className="mb-5 mt-1 text-sm text-muted">
            Catat dan selesaikan tugasmu satu per satu
          </p>
        </div>

        <div className="mb-5 flex animate-fade-right flex-wrap gap-2.5 [animation-delay:650ms]">
          <span className="rounded-full bg-[#edeaff] px-3.5 py-1.5 text-xs font-semibold text-primary-dark">
            Total tugas: {totalTugas}
          </span>
          <span className="rounded-full bg-[#d9fbf8] px-3.5 py-1.5 text-xs font-semibold text-[#00827e]">
            Tugas selesai: {tugasSelesai}
          </span>
        </div>

        <div className="animate-fade-right [animation-delay:800ms]">
          <TodoForm onAdd={addTodo} />
        </div>

        {/* Filter (Bonus) */}
        <div className="mb-4 flex animate-fade-right gap-2 rounded-[14px] bg-[#f5f6fa] p-1.5 [animation-delay:950ms]">
          <button className={filterClass('semua')} onClick={() => setFilter('semua')}>
            Semua
          </button>
          <button className={filterClass('aktif')} onClick={() => setFilter('aktif')}>
            Aktif
          </button>
          <button className={filterClass('selesai')} onClick={() => setFilter('selesai')}>
            Selesai
          </button>
        </div>

        <div className="animate-fade-right [animation-delay:1100ms]">
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        </div>
      </div>
    </div>
  );
}

export default App;