import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Dashboard from './components/Dashboard';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import { PrivateRoute } from './components/ProtectedRoute';
import './App.css';

function App() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Kommune 69</p>
          <h1>Varslingssystem for hendelser</h1>
          <p className="hero-text">
            Intern applikasjon for registrering, oppfølging og prioritering av kritiske hendelser.
          </p>
        </div>
        <div className="header-actions">
          {isAuthenticated ? (
            <>
              <span className="user-chip">{user?.username} · {user?.role}</span>
              <button type="button" className="button button-secondary" onClick={logout}>
                Logg ut
              </button>
            </>
          ) : (
            <>
              <Link className="button button-secondary" to="/login">
                Logg inn
              </Link>
              <Link className="button button-primary" to="/register">
                Registrer
              </Link>
            </>
          )}
        </div>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to="/" replace />} />
          <Route path="/register" element={!isAuthenticated ? <RegisterPage /> : <Navigate to="/" replace />} />
          <Route element={<PrivateRoute />}>
            <Route path="/" element={<Dashboard />} />
          </Route>
          <Route path="*" element={<Navigate to={isAuthenticated ? '/' : '/login'} replace />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>Systemet er for intern bruk i Kommune 69. Data er beskyttet med rollebasert tilgang.</p>
      </footer>
    </div>
  );
}

export default App;
