import { useEffect, useMemo, useState } from 'react';
import { incidentApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import IncidentCard from './IncidentCard';
import IncidentForm from './IncidentForm';

const sortBySeverity = (incidents) => {
  const priorityScore = (incident) => {
    const value = incident.urgency || incident.priority || incident.criticality || incident.severity;
    if (!value) return 2;
    const normalized = String(value).toLowerCase();
    if (normalized.includes('høy') || normalized.includes('high') || normalized.includes('critical')) return 3;
    if (normalized.includes('lav') || normalized.includes('low')) return 1;
    return 2;
  };

  return [...incidents].sort((a, b) => {
    const scoreA = priorityScore(a);
    const scoreB = priorityScore(b);
    if (scoreA !== scoreB) return scoreB - scoreA;
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  });
};

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    incidentApi
      .getIncidents()
      .then((incidents) => {
        if (!active) return;
        setIncidents(Array.isArray(incidents) ? incidents : []);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.response?.data?.message || 'Kunne ikke hente hendelser.');
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [refreshKey]);

  const sortedIncidents = useMemo(() => sortBySeverity(incidents), [incidents]);
  const mostCritical = sortedIncidents.slice(0, 3);
  const openIncidents = incidents.filter((incident) => !incident.status || incident.status.toLowerCase() !== 'resolved');

  return (
    <div className="dashboard-grid">
      <section className="hero-card card">
        <div>
          <h2>Velkommen, {user?.username}</h2>
          <p>
            Dette er Kommune 69 sitt lokale varslingssystem. Her kan du registrere hendelser, følge opp kritiske saker og
            holde oversikt over ansvarlige personer.
          </p>
        </div>
        <div className="hero-summary">
          <div>
            <strong>{incidents.length}</strong>
            <span>Totalt registrerte hendelser</span>
          </div>
          <div>
            <strong>{openIncidents.length}</strong>
            <span>Åpne hendelser</span>
          </div>
          <div>
            <strong>{mostCritical.length}</strong>
            <span>Høy kritikalitet</span>
          </div>
        </div>
      </section>

      <section className="card list-card">
        <div className="panel-header">
          <h3>De mest kritiske hendelsene</h3>
          <p>Systemet viser prioriterte hendelser basert på kritikalitet. Dette hjelper driftspersonell og IT å prioritere riktig.</p>
        </div>
        {loading ? (
          <p>Laster hendelser…</p>
        ) : error ? (
          <p className="form-error">{error}</p>
        ) : mostCritical.length > 0 ? (
          <div className="incident-grid">
            {mostCritical.map((incident) => (
              <IncidentCard key={incident.incident_id || incident.id || incident._id} incident={incident} onDeleted={() => setRefreshKey((value) => value + 1)} />
            ))}
          </div>
        ) : (
          <p>Ingen kritiske hendelser funnet.</p>
        )}
      </section>

      <section className="card panel-card">
        <div className="panel-header">
          <h3>Hendelsesregister</h3>
          <p>Alle hendelser fra systemet er listet her. Du kan registrere nye saker og se hvem som er ansvarlig.</p>
        </div>
        <IncidentForm onCreated={() => setRefreshKey((value) => value + 1)} />
        {loading ? (
          <p>Laster hendelser…</p>
        ) : error ? (
          <p className="form-error">{error}</p>
        ) : (
          <div className="incident-grid">
            {sortedIncidents.map((incident) => (
              <IncidentCard key={incident.incident_id || incident.id || incident._id} incident={incident} onDeleted={() => setRefreshKey((value) => value + 1)} />
            ))}
          </div>
        )}
      </section>

      {isAdmin && (
        <section className="card admin-card">
          <div className="panel-header">
            <h3>Admin og logg</h3>
            <p>Som administrator har du ekstra tilgang til oppfølging og sletting av hendelser.</p>
          </div>
          <div className="admin-detail">
            <p>Alle administrasjonsfunksjoner og loggdata er kun synlige her for godkjenning og sikkerhet.</p>
            <p>Dette understøtter at utenforstående brukere ikke får tilgang til administrative handlinger.</p>
          </div>
        </section>
      )}
    </div>
  );
}
