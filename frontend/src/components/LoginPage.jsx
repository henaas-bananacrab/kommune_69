import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login, error } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLocalError('');
    setLoading(true);

    const result = await login(username.trim(), password);
    setLoading(false);

    if (result.success) {
      navigate('/', { replace: true });
    } else {
      setLocalError(result.error || 'Innlogging feilet.');
    }
  };

  return (
    <section className="card page-card">
      <div className="page-header">
        <h2>Logg inn</h2>
        <p>Bruk kommunen sitt varslingssystem for å se og følge opp hendelser.</p>
      </div>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Brukernavn
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            autoComplete="username"
            placeholder="Skriv brukernavn"
          />
        </label>
        <label>
          Passord
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            placeholder="Skriv passord"
          />
        </label>
        <button type="submit" className="button button-primary" disabled={loading}>
          {loading ? 'Logger inn…' : 'Logg inn'}
        </button>
        {(localError || error) && <p className="form-error">{localError || error}</p>}
      </form>
      <p className="form-note">
        Ny bruker? <Link to="/register">Opprett en konto</Link>.
      </p>
    </section>
  );
}
