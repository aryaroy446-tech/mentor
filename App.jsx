import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Advisor from './pages/Advisor';
import Goals from './pages/Goals';

function App() {
  const { user } = useAuth();

  return (
    <Router>
      <div className="flex bg-dark-bg min-h-screen text-dark-text overflow-hidden">
        {user && <Sidebar />}
        <div className="flex-1 flex flex-col h-screen overflow-y-auto">
          {!user && <Navbar />} {/* Simple navbar for unauthenticated users */}
          <main className="flex-1 h-full relative z-10">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={!user ? <Home /> : <Navigate to="/dashboard" />} />
              <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
              <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
              
              {/* Private Routes */}
              <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
              <Route path="/advisor" element={user ? <Advisor /> : <Navigate to="/login" />} />
              <Route path="/goals" element={user ? <Goals /> : <Navigate to="/login" />} />
              
              {/* Catch all */}
              <Route path="*" element={<Navigate to={user ? "/dashboard" : "/"} />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
