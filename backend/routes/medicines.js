const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// Get all medicines
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM medicines');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Create medicine (Admin only)
router.post('/', auth('admin'), async (req, res) => {
    const { name, unit, price, stock_quantity } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO medicines (name, unit, price, stock_quantity) VALUES (?, ?, ?, ?)',
            [name, unit, price, stock_quantity]
        );
        res.status(201).json({ id: result.insertId, name, unit, price, stock_quantity });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Update medicine (Admin only)
router.put('/:id', auth('admin'), async (req, res) => {
    const { name, unit, price, stock_quantity } = req.body;
    try {
        await db.execute(
            'UPDATE medicines SET name = ?, unit = ?, price = ?, stock_quantity = ? WHERE id = ?',
            [name, unit, price, stock_quantity, req.params.id]
        );
        res.json({ message: 'Medicine updated successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Delete medicine (Admin only)
router.delete('/:id', auth('admin'), async (req, res) => {
    try {
        await db.execute('DELETE FROM medicines WHERE id = ?', [req.params.id]);
        res.json({ message: 'Medicine deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
