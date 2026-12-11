import { useState } from 'react';

function TodoForm({ onAdd }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === '') {
      setError('Tugas tidak boleh kosong!');
      return;
    }
    onAdd(text.trim());
    setText('');
    setError('');
  };

  return (
    <div className="mb-5">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
        <input
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError('');
          }}
          placeholder="Tambah tugas baru..."
          className={`flex-1 rounded-[14px] border-2 px-4 py-3 text-[0.95rem] text-slate-700 outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/15 ${
            error ? 'border-danger bg-rose-50' : 'border-transparent bg-[#f5f6fa]'
          }`}
        />
        <button
          type="submit"
          className="cursor-pointer rounded-[14px] bg-linear-to-br from-primary to-primary-dark px-6 py-3 text-[0.95rem] font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/45 active:translate-y-0"
        >
          Tambah
        </button>
      </form>

      {error && (
        <p className="ml-1 mt-2 animate-shake text-sm text-danger">{error}</p>
      )}
    </div>
  );
}

export default TodoForm;