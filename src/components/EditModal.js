import { useState, useContext } from 'react';
import { TaskContext } from '../context/TaskContext';

const EditModal = ({ task, onClose }) => {
  const { editTask } = useContext(TaskContext);
  const [title, setTitle] = useState(task.title);
  const [desc, setDesc] = useState(task.desc || '');

  const handleSubmit = () => {
    if (!title.trim()) return;
    editTask({ ...task, title: title.trim(), desc: desc.trim() });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">Editar tarefa</h2>
        <div className="form">
          <div className="field">
            <label className="field-label">Título</label>
            <input
              className="field-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>
          <div className="field">
            <label className="field-label">Descrição</label>
            <textarea
              className="field-textarea"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Opcional"
            />
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Cancelar</button>
          <button className="btn-submit" onClick={handleSubmit} disabled={!title.trim()}>
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditModal;
