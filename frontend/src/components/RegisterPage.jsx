import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register, error } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLocalError('');
    setLoading(true);

    const result = await register(username.trim(), password, 'user');
    setLoading(false);

    if (result.success) {
      navigate('/', { replace: true });
    } else {
      setLocalError(result.error || 'Registrering feilet.');
    }
  };

  return (
    <section className="card page-card">
      <div className="page-header">
        <h2>Opprett konto</h2>
        <p>Registrer deg for tilgang til Kommune 69 sitt interne varslingssystem.</p>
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
            placeholder="Velg brukernavn"
          />
        </label>
        <label>
          Passord
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="new-password"
            placeholder="Velg passord"
          />
        </label>
        <button type="submit" className="button button-primary" disabled={loading}>
          {loading ? 'Oppretter konto…' : 'Registrer'}
        </button>
        {(localError || error) && <p className="form-error">{localError || error}</p>}
      </form>
      <p className="form-note">
        Har du allerede konto? <Link to="/login">Logg inn her</Link>.
      </p>
    </section>
  );
}
