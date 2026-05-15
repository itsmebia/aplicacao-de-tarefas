import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import Nav from './components/Nav';
import Home from './pages/Home';
import AddTask from './pages/AddTask';
import { css } from './styles';

const App = () => (
  <>
    <style>{css}</style>
    <Router>
      <TaskProvider>
        <div className="app">
          <Nav />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/adicionar" element={<AddTask />} />
          </Routes>
        </div>
      </TaskProvider>
    </Router>
  </>
);

export default App;
