import { useContext, useState } from 'react';
import { TaskContext } from '../context/TaskContext';
import EditModal from '../components/EditModal';

const Home = () => {
  const { tasks, removeTask, toggleTask } = useContext(TaskContext);
  const [editing, setEditing] = useState(null);

  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  const pending = total - done;

  return (
    <main className="page">
      <div className="page-header">
        <h1 className="page-title">Minhas Tarefas</h1>
        <p className="page-subtitle">Gerencie suas atividades do dia</p>
      </div>

      {total > 0 && (
        <div className="stats-bar">
          <div className="stat-pill">
            <div className="stat-pill-value">{total}</div>
            <div className="stat-pill-label">Total</div>
          </div>
          <div className="stat-pill">
            <div className="stat-pill-value">{pending}</div>
            <div className="stat-pill-label">Pendentes</div>
          </div>
          <div className="stat-pill">
            <div className="stat-pill-value">{done}</div>
            <div className="stat-pill-label">Concluídas</div>
          </div>
        </div>
      )}

      {total === 0 ? (
        <div className="empty">
          <div className="empty-icon">📋</div>
          Nenhuma tarefa ainda. Adicione uma!
        </div>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={`task-item${task.done ? ' done' : ''}`}>
              <div
                className={`task-check${task.done ? ' checked' : ''}`}
                onClick={() => toggleTask(task.id)}
                title="Marcar como concluída"
              >
                {task.done && '✓'}
              </div>
              <div className="task-body">
                <p className="task-title">{task.title}</p>
                {task.desc && <p className="task-desc">{task.desc}</p>}
                <p className="task-meta">{task.createdAt}</p>
              </div>
              <div className="task-actions">
                <button className="icon-btn" onClick={() => setEditing(task)} title="Editar">
                  ✎
                </button>
                <button className="icon-btn danger" onClick={() => removeTask(task.id)} title="Excluir">
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editing && <EditModal task={editing} onClose={() => setEditing(null)} />}
    </main>
  );
};

export default Home;
