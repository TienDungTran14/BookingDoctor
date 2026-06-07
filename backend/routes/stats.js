const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// Admin Stats
router.get('/admin', auth('admin'), async (req, res) => {
    try {
        const [patients] = await db.execute('SELECT COUNT(*) as count FROM users WHERE role = "patient"');
        const [appointments] = await db.execute('SELECT COUNT(*) as count FROM appointments WHERE status = "pending"');
        const [medicines] = await db.execute('SELECT SUM(stock_quantity) as count FROM medicines');

        // Calculate dynamic revenue from prescriptions
        const [revenue] = await db.execute(`
            SELECT SUM(m.price * pd.quantity) as total 
            FROM prescription_details pd
            JOIN medicines m ON pd.medicine_id = m.id
        `);

        res.json({
            totalPatients: patients[0].count,
            pendingAppointments: appointments[0].count,
            totalMedicineStock: medicines[0].count || 0,
            revenue: (revenue[0].total || 0).toLocaleString('vi-VN') + ' VNĐ'
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Doctor Stats
router.get('/doctor', auth('doctor'), async (req, res) => {
    try {
        const [doctorRows] = await db.execute('SELECT id FROM doctors WHERE user_id = ?', [req.user.id]);
        if (doctorRows.length === 0) return res.status(404).json({ message: "Doctor not found" });
        const doctor_id = doctorRows[0].id;

        const [examined] = await db.execute(
            'SELECT COUNT(*) as count FROM appointments WHERE doctor_id = ? AND status = "completed"',
            [doctor_id]
        );

        const [today] = await db.execute(
            'SELECT COUNT(*) as count FROM appointments WHERE doctor_id = ? AND appointment_date = CURDATE()',
            [doctor_id]
        );

        res.json({
            examinedCount: examined[0].count,
            todayCount: today[0].count
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
