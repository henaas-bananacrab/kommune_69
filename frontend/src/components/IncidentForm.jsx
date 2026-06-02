import { useState, useEffect } from 'react';
import { incidentApi } from '../services/api';

export default function IncidentForm({ onCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('high');
  const [sections, setSections] = useState([]);
  const [sectionId, setSectionId] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setSuccess('');
    setLoading(true);

    try {
      await incidentApi.createIncident(title, description, priority, sectionId, 1);
      setTitle('');
      setDescription('');
      setPriority('high');
      setSuccess('Hendelsen er registrert.');
      onCreated?.();
    } catch (err) {
      setError(err.response?.data?.message || 'Kunne ikke opprette hendelsen.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    incidentApi
      .getSections()
      .then((s) => {
        if (!active) return;
        setSections(Array.isArray(s) ? s : []);
        if (Array.isArray(s) && s.length > 0) setSectionId(s[0].section_id || s[0].sectionId || s[0].id || 1);
      })
      .catch(() => {})
      .finally(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="card form-card">
      <div className="panel-header">
        <h3>Registrer ny hendelse</h3>
        <p>Registrer vannlekkasje, brannfare, IT-feil eller andre kritiske hendelser.</p>
      </div>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Tittel
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Kort beskrivelse av hendelsen"
          />
        </label>
        <label>
          Beskrivelse
          <textarea
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            placeholder="Detaljer om hva som har skjedd"
          />
        </label>
        <div className="two-column">
          <label>
            Kritikalitet
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="high">Høy</option>
              <option value="medium">Middels</option>
              <option value="low">Lav</option>
            </select>
          </label>
          <label>
            Seksjon
            <select value={sectionId} onChange={(e) => setSectionId(Number(e.target.value))}>
              {sections.length === 0 && <option value={1}>Ingen seksjoner</option>}
              {sections.map((s) => (
                <option key={s.section_id || s.sectionId || s.id} value={s.section_id || s.sectionId || s.id}>
                  {s.section}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button type="submit" className="button button-primary" disabled={loading}>
          {loading ? 'Sender...' : 'Registrer hendelse'}
        </button>
        {success && <p className="form-success">{success}</p>}
        {error && <p className="form-error">{error}</p>}
      </form>
    </section>
  );
}
