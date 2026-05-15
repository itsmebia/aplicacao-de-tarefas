import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

const AddTask = () => {
  const { addTask } = useContext(TaskContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const handleSubmit = () => {
    if (!title.trim()) return;

    addTask({
      id: crypto.randomUUID(),
      title: title.trim(),
      desc: desc.trim(),
      done: false,
      createdAt: new Date().toLocaleDateString('pt-BR', {
        day: '2-digit', month: 'short', year: 'numeric',
      }),
    });

    navigate('/');
  };

  return (
    <main className="page">
      <div className="page-header">
        <h1 className="page-title">Nova Tarefa</h1>
        <p className="page-subtitle">Preencha os campos e salve</p>
      </div>

      <div className="form">
        <div className="field">
          <label className="field-label">Título *</label>
          <input
            className="field-input"
            placeholder="Ex: Estudar React Router"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
        </div>

        <div className="field">
          <label className="field-label">Descrição</label>
          <textarea
            className="field-textarea"
            placeholder="Detalhes opcionais sobre a tarefa..."
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </div>

        <button
          className="btn-submit"
          onClick={handleSubmit}
          disabled={!title.trim()}
        >
          Adicionar Tarefa
        </button>
      </div>
    </main>
  );
};

export default AddTask;
