import { useContext, useState } from 'react';
import { TaskContext } from '../context/TaskContext';
import styles from './TaskItem.module.css';

const TaskItem = ({ task }) => {
  const { removeTask, editTask, toggleTask } = useContext(TaskContext);
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(task.title);
  const [desc, setDesc] = useState(task.description || '');

  const handleSave = () => {
    if (!value.trim()) return;
    editTask({ ...task, title: value.trim(), description: desc.trim() });
    setEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') setEditing(false);
  };

  if (editing) {
    return (
      <li className={`${styles.item} ${styles.editMode}`}>
        <div className={styles.editFields}>
          <input
            className={styles.editInput}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            placeholder="Título da tarefa"
          />
          <textarea
            className={styles.editTextarea}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Descrição (opcional)"
            rows={2}
          />
        </div>
        <div className={styles.editActions}>
          <button className={styles.saveBtn} onClick={handleSave}>Salvar</button>
          <button className={styles.cancelBtn} onClick={() => setEditing(false)}>Cancelar</button>
        </div>
      </li>
    );
  }

  return (
    <li className={`${styles.item} ${task.done ? styles.done : ''}`}>
      <button
        className={styles.check}
        onClick={() => toggleTask(task.id)}
        aria-label={task.done ? 'Marcar como pendente' : 'Marcar como concluída'}
      >
        {task.done ? '✓' : ''}
      </button>

      <div className={styles.content}>
        <span className={styles.title}>{task.title}</span>
        {task.description && (
          <span className={styles.description}>{task.description}</span>
        )}
        <span className={styles.date}>{task.createdAt}</span>
      </div>

      <div className={styles.actions}>
        <button
          className={styles.editBtn}
          onClick={() => setEditing(true)}
          aria-label="Editar tarefa"
        >
          ✎
        </button>
        <button
          className={styles.deleteBtn}
          onClick={() => removeTask(task.id)}
          aria-label="Excluir tarefa"
        >
          ✕
        </button>
      </div>
    </li>
  );
};

export default TaskItem;
