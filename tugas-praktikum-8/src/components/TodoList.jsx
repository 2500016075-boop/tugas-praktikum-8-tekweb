import TodoItem from './TodoItem.jsx';

function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-slate-200 px-4 py-10 text-center text-muted">
        <div className="mb-1.5 animate-float text-4xl">📝</div>
        <p className="m-0 font-medium">Belum ada tugas</p>
      </div>
    );
  }

  return (
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;