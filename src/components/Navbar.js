import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { tasks } = useContext(TaskContext);
  const { pathname } = useLocation();
  const pending = tasks.filter((t) => !t.done).length;

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.brand}>
        <span className={styles.brandMark}>✦</span>
        <span className={styles.brandName}>Tarefas</span>
        {pending > 0 && <span className={styles.badge}>{pending}</span>}
      </Link>

      <div className={styles.links}>
        <Link
          to="/"
          className={`${styles.link} ${pathname === '/' ? styles.active : ''}`}
        >
          Lista
        </Link>
        <Link
          to="/add-task"
          className={`${styles.link} ${pathname === '/add-task' ? styles.active : ''}`}
        >
          + Nova
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
