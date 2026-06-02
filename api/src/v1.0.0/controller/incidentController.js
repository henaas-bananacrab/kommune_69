const { fetchIncidents, createIncident, fetchAllSections, updateIncident, deleteIncident } = require('../repositories/incidentRepository');

async function getIncidents(req, res) {
    try {
        const incidents = await fetchIncidents();
        res.status(200).json({ success: true, incidents });
    } catch (error) {
        console.error('Error fetching incidents:', error);
        res.status(500).json({ success: false, message: 'Error fetching incidents' });
    }
}

async function getSections(req, res) {
    try {
        const sections = await fetchAllSections();
        res.status(200).json({ success: true, sections });
    } catch (error) {
        console.error('Error fetching sections:', error);
        res.status(500).json({ success: false, message: 'Error fetching sections' });
    }
}

async function createIncidentController(req, res) {
    const { title, description, urgency, section, isActive } = req.body;
    try {
        const result = await createIncident(title, description, urgency, section, isActive);
        res.status(201).json({ success: true, message: 'Incident created successfully', incidentId: result.insertId });
    } catch (error) {
        console.error('Error creating incident:', error);
        res.status(500).json({ success: false, message: 'Error creating incident' });
    }
}

async function updateIncidentController(req, res) {
    const { incident_id } = req.params;
    const { fix, assigned_to, isActive } = req.body;
    try {
        const result = await updateIncident(incident_id, fix, assigned_to, isActive);
        res.status(200).json({ success: true, message: 'Incident updated successfully', incidentId: incident_id });
    } catch (error) {
        console.error('Error updating incident:', error);
        res.status(500).json({ success: false, message: 'Error updating incident' });
    }
}

async function deleteIncidentController(req, res) {
    const { incident_id } = req.params;
    try {
        const result = await deleteIncident(incident_id);
        res.status(200).json({ success: true, message: 'Incident deleted successfully', incidentId: incident_id });
    } catch (error) {
        console.error('Error deleting incident:', error);
        res.status(500).json({ success: false, message: 'Error deleting incident' });
    }
}

module.exports = {
    getIncidents,
    createIncidentController,
    getSections,
    updateIncidentController,
    deleteIncidentController
};