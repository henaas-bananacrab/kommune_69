const express = require('express');
const router = express.Router();
const { getIncidents, createIncidentController, getSections, updateIncidentController, deleteIncidentController } = require('../controller/incidentController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/v1/incidents - Fetch all incidents
router.get('/incidents', getIncidents);

// POST /api/v1/incidents - Create a new incident
router.post('/incidents', authenticateToken, createIncidentController);

// GET /api/v1/sections - Fetch all sections
router.get('/sections', getSections);

// PUT /api/v1/incidents/:incident_id - Update an existing incident
router.put('/incidents/:incident_id', authenticateToken, authorizeRoles('admin'), updateIncidentController);

// DELETE /api/v1/incidents/:incident_id - Delete an existing incident
router.delete('/incidents/:incident_id', authenticateToken, authorizeRoles('admin'), deleteIncidentController);

module.exports = router;