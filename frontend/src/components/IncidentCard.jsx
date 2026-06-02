import { useState } from 'react';
import { incidentApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

const priorityLabel = (incident) => {
  const value = incident.urgency || incident.priority || incident.criticality || incident.severity;
  if (!value) return 'Middels';
  return String(value).charAt(0).toUpperCase() + String(value).slice(1);
};

const badgeClass = (priority) => {
  if (!priority) return 'badge badge-medium';
  const normalized = String(priority).toLowerCase();
  if (normalized.includes('høy') || normalized.includes('high') || normalized.includes('critical')) {
    return 'badge badge-high';
  }
  if (normalized.includes('lav') || normalized.includes('low')) {
    return 'badge badge-low';
  }
  return 'badge badge-medium';
};

export default function IncidentCard({ incident, onDeleted }) {
  const { isAdmin } = useAuth();
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [fix, setFix] = useState(incident.fix || '');
  const [assignedTo, setAssignedTo] = useState(incident.assigned_to || incident.assignedTo || '');
  const [isActive, setIsActive] = useState(incident.isActive === 1 || incident.isActive === true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [saveSuccess, setSaveSuccess] = useState('');

  const handleDelete = async () => {
    if (!window.confirm('Slett hendelsen? Dette kan ikke angres.')) {
      return;
    }
    setError(null);
    setIsDeleting(true);
    try {
      await incidentApi.deleteIncident(incident.id || incident._id);
      onDeleted?.();
    } catch (err) {
      setError(err.response?.data?.message || 'Kunne ikke slette hendelsen.');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSave = async () => {
    setSaveError(null);
    setSaveSuccess('');
    setIsSaving(true);
    try {
      const id = incident.incident_id || incident.id || incident._id;
      await incidentApi.updateIncident(id, fix, assignedTo, isActive ? 1 : 0);
      setSaveSuccess('Oppdatert.');
      setIsEditing(false);
      onDeleted?.();
    } catch (err) {
      setSaveError(err.response?.data?.message || 'Kunne ikke oppdatere hendelsen.');
    } finally {
      setIsSaving(false);
    }
  };

  const label = priorityLabel(incident);

  return (
    <article className="incident-card card">
      <div className="card-header">
        <div>
          <h3>{incident.title || 'Uten tittel'}</h3>
          <span className={badgeClass(label)}>{label}</span>
        </div>
        <span className="meta-text">{incident.assigned_to || incident.assignedTo || incident.responsible || 'Ansvarlig ikke satt'}</span>
      </div>
      <p className="incident-description">{incident.description || 'Ingen detaljert beskrivelse tilgjengelig.'}</p>
      <div className="incident-meta">
        <span>{incident.status ? `Status: ${incident.status}` : 'Status: Åpen'}</span>
        <span>{incident.createdAt ? new Date(incident.createdAt).toLocaleString('nb-NO') : 'Tidspunkt ikke satt'}</span>
      </div>
      {isAdmin && (
        <div className="card-actions">
          {!isEditing ? (
            <>
              <button className="button button-secondary" type="button" onClick={() => setIsEditing(true)}>
                Rediger
              </button>
              <button className="button button-secondary" type="button" onClick={handleDelete} disabled={isDeleting}>
                {isDeleting ? 'Sletter…' : 'Slett'}
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', gap: 8 }}>
              <input value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} placeholder="Ansvarlig" />
              <input value={fix} onChange={(e) => setFix(e.target.value)} placeholder="Tiltak / oppfølging" />
              <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} /> Aktiv
              </label>
              <button className="button button-primary" type="button" onClick={handleSave} disabled={isSaving}>
                {isSaving ? 'Lagrer…' : 'Lagre'}
              </button>
              <button className="button button-secondary" type="button" onClick={() => setIsEditing(false)} disabled={isSaving}>
                Avbryt
              </button>
            </div>
          )}
        </div>
      )}
      {saveError && <p className="form-error">{saveError}</p>}
      {saveSuccess && <p className="form-success">{saveSuccess}</p>}
      {error && <p className="form-error">{error}</p>}
    </article>
  );
}
