const mysql = require('mysql2/promise');
const db = require('../database/db');

async function fetchIncidents() {
    try {
        const [rows] = await db.execute(`
            SELECT
                i.incident_id,
                i.title,
                i.description,
                i.urgency,
                s.section_id,
                s.section,
                u.user_id,
                u.username AS assigned_to,
                i.fix,
                i.isActive
                FROM incident i
                LEFT JOIN section s ON i.section = s.section_id
                LEFT JOIN user u ON i.assigned_to = u.user_id
                WHERE i.isActive = 1
                ORDER BY i.urgency DESC
            `);
            
            return rows;
    } catch (error) {
        console.error('Error fetching incidents:', error);
        throw error;
    }
}

async function createIncident(title, description, urgency, section, isActive) {
    try {
        const [results] = await db.execute(
            'INSERT INTO incident (title, description, urgency, section, isActive) VALUES (?, ?, ?, ?, ?)',
            [title, description, urgency, section, isActive]
        );

        return results;
    } catch (error) {
        console.error('Error creating incident:', error);
        throw error;
    }
}

async function updateIncident(incident_id, fix, assigned_to, isActive) {
    try {
        const [results] = await db.execute(
            'UPDATE incident SET fix = ?, assigned_to = ?, isActive = ? WHERE incident_id = ?',
            [fix, assigned_to, isActive, incident_id]
        );

        return results;
    } catch (error) {
        console.error('Error updating incident:', error);
        throw error;
    }
}

async function fetchAllSections() {
    try {
        const [rows] = await db.execute(`
            SELECT 
                section_id,
                section
            FROM section
        `);
        
        return rows;
    } catch (error) {
        console.error('Error fetching sections:', error);
        throw error;
    }
}

async function deleteIncident(incident_id) {
    try {
        const [results] = await db.execute(
            'DELETE FROM incident WHERE incident_id = ?',
            [incident_id]
        );

        return results;
    } catch (error) {
        console.error('Error deleting incident:', error);
        throw error;
    }
}

module.exports = {
    fetchIncidents,
    createIncident,
    updateIncident,
    fetchAllSections,
    deleteIncident
};