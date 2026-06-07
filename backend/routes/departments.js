const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// Get all departments
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM departments');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Create department (Admin only)
router.post('/', auth('admin'), async (req, res) => {
    const { name, description } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO departments (name, description) VALUES (?, ?)',
            [name, description]
        );
        res.status(201).json({ id: result.insertId, name, description });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Update department (Admin only)
router.put('/:id', auth('admin'), async (req, res) => {
    const { id } = req.params;
    const { name, description } = req.body;
    try {
        await db.execute(
            'UPDATE departments SET name = ?, description = ? WHERE id = ?',
            [name, description, id]
        );
        res.json({ id, name, description });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Delete department (Admin only)
router.delete('/:id', auth('admin'), async (req, res) => {
    const { id } = req.params;
    try {
        await db.execute('DELETE FROM departments WHERE id = ?', [id]);
        res.json({ message: 'Department deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;

