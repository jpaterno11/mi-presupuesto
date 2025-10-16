import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import MovementsList from './pages/MovementsList';
import NewMovement from './pages/NewMovement';
import EditMovement from './pages/EditMovement';
import Summary from './pages/Summary';
import Settings from './pages/Settings';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<MovementsList />} />
            <Route path="/nuevo" element={<NewMovement />} />
            <Route path="/editar/:id" element={<EditMovement />} />
            <Route path="/resumen" element={<Summary />} />
            <Route path="/ajustes" element={<Settings />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
