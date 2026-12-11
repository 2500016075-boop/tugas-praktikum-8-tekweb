function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li
      className={`flex animate-slide-up items-center gap-3.5 rounded-[14px] border border-slate-100 border-l-[5px] px-4 py-3.5 shadow-sm transition hover:translate-x-1 hover:shadow-lg hover:shadow-primary/15 ${
        todo.done ? 'border-l-accent bg-[#fafffe]' : 'border-l-primary bg-white'
      }`}
    >
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        className="relative size-[22px] shrink-0 cursor-pointer appearance-none rounded-[7px] border-2 border-slate-300 transition hover:border-primary checked:border-transparent checked:bg-linear-to-br checked:from-accent checked:to-[#0abde3] after:absolute after:left-[6px] after:top-[2px] after:h-[11px] after:w-[6px] after:rotate-45 after:border-b-[2.5px] after:border-r-[2.5px] after:border-solid after:border-transparent after:content-[''] checked:after:border-white"
      />
      <span
        className="flex-1 break-words text-[0.95rem] transition-colors"
        style={{
          textDecoration: todo.done ? 'line-through' : 'none',
          color: todo.done ? '#a0a8b5' : '#2d3436'
        }}
      >
        {todo.text}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        className="cursor-pointer rounded-[10px] bg-rose-50 px-3.5 py-1.5 text-xs font-medium text-danger transition hover:scale-105 hover:bg-danger hover:text-white"
      >
        Hapus
      </button>
    </li>
  );
}

export default TodoItem;