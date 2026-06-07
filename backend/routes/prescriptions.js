const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// Create Prescription (Doctor only)
router.post('/', auth('doctor'), async (req, res) => {
    const { appointment_id, patient_id, diagnosis, medicines } = req.body;
    const doctor_id = req.user.id;

    try {
        // Resolve doctor_id from users.id
        const [doctorRows] = await db.execute('SELECT id FROM doctors WHERE user_id = ?', [doctor_id]);
        if (doctorRows.length === 0) {
            return res.status(404).json({ message: 'Doctor record not found for this user.' });
        }
        const actualDoctorId = doctorRows[0].id;

        const [result] = await db.execute(
            'INSERT INTO prescriptions (appointment_id, doctor_id, patient_id, diagnosis) VALUES (?, ?, ?, ?)',
            [appointment_id, actualDoctorId, patient_id, diagnosis]
        );
        const prescriptionId = result.insertId;

        // Insert details
        for (const item of medicines) {
            await db.execute(
                'INSERT INTO prescription_details (prescription_id, medicine_id, dosage, quantity) VALUES (?, ?, ?, ?)',
                [prescriptionId, item.medicine_id, item.dosage, item.quantity]
            );
            // Update stock
            await db.execute(
                'UPDATE medicines SET stock_quantity = stock_quantity - ? WHERE id = ?',
                [item.quantity, item.medicine_id]
            );
        }

        // Update appointment status to completed
        await db.execute('UPDATE appointments SET status = "completed" WHERE id = ?', [appointment_id]);

        res.status(201).json({ message: 'Prescription created successfully', id: prescriptionId });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Get prescription details for a specific appointment
router.get('/appointment/:appointmentId', auth(), async (req, res) => {
    try {
        const [prescriptions] = await db.execute(`
            SELECT p.*, u.full_name as doctor_name 
            FROM prescriptions p
            JOIN doctors doc ON p.doctor_id = doc.id
            JOIN users u ON doc.user_id = u.id
            WHERE p.appointment_id = ?
        `, [req.params.appointmentId]);

        if (prescriptions.length === 0) {
            return res.status(404).json({ message: 'No prescription found' });
        }

        const prescription = prescriptions[0];
        const [details] = await db.execute(`
            SELECT pd.*, m.name as medicine_name, m.unit 
            FROM prescription_details pd
            JOIN medicines m ON pd.medicine_id = m.id
            WHERE pd.prescription_id = ?
        `, [prescription.id]);

        res.json({ ...prescription, medicines: details });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
