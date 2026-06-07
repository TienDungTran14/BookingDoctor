const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');
const axios = require('axios');

// Create Appointment with AI Prediction
router.post('/', auth(), async (req, res) => {
    const { department_id, doctor_id, symptoms, appointment_date, slot_time, type } = req.body;
    const patient_id = req.user.id;

    try {
        // AI Prediction Logic (Gemini API)
        let ai_prediction = null;
        if (symptoms && process.env.GEMINI_API_KEY) {
            try {
                const prompt = `Bạn là một trợ lý y khoa chuyên nghiệp. Dựa trên triệu chứng: "${symptoms}", hãy dự đoán bệnh và khuyên chuyên khoa phù hợp dưới dạng JSON: { "disease": "tên bệnh", "level": "mức độ nguy hiểm Cao/Thấp", "advice": "lời khuyên", "specialty": "chuyên khoa nên khám" }. Lưu ý kèm theo cảnh báo đây chỉ là tham khảo.`;

                const response = await axios.post(
                    `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${process.env.GEMINI_API_KEY}`,
                    {
                        contents: [{ parts: [{ text: prompt }] }]
                    }
                );

                if (response.data.candidates && response.data.candidates[0].content) {
                    const text = response.data.candidates[0].content.parts[0].text;
                    const jsonMatch = text.match(/\{.*\}/s);
                    if (jsonMatch) {
                        ai_prediction = JSON.parse(jsonMatch[0]);
                    }
                } else {
                    console.error('AI Response format error:', response.data);
                }
            } catch (aiErr) {
                console.error('AI Prediction failed:', aiErr.response?.data || aiErr.message);
                ai_prediction = { error: "Không thể dự đoán bệnh lúc này." };
            }
        }

        const [result] = await db.execute(
            'INSERT INTO appointments (patient_id, doctor_id, department_id, symptoms, ai_prediction, appointment_date, slot_time, type) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [patient_id, doctor_id || null, department_id, symptoms, ai_prediction ? JSON.stringify(ai_prediction) : null, appointment_date, slot_time, type || 'normal']
        );

        res.status(201).json({ id: result.insertId, message: 'Appointment booked successfully', ai_prediction });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Get patient's appointments
router.get('/my', auth(), async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT a.*, d.name as department_name, u.full_name as doctor_name 
            FROM appointments a
            JOIN departments d ON a.department_id = d.id
            LEFT JOIN doctors doc ON a.doctor_id = doc.id
            LEFT JOIN users u ON doc.user_id = u.id
            WHERE a.patient_id = ?
            ORDER BY a.appointment_date DESC
        `, [req.user.id]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Update status (Auth required)
router.patch('/:id/status', auth(), async (req, res) => {
    const { status } = req.body;
    try {
        await db.execute('UPDATE appointments SET status = ? WHERE id = ?', [status, req.params.id]);
        res.json({ message: 'Status updated successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Assign doctor (Admin only)
router.patch('/:id/assign', auth('admin'), async (req, res) => {
    const { doctor_id } = req.body;
    try {
        await db.execute('UPDATE appointments SET doctor_id = ?, status = "confirmed" WHERE id = ?', [doctor_id, req.params.id]);
        res.json({ message: 'Doctor assigned and confirmed' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Get all appointments (Admin)
router.get('/all', auth('admin'), async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT a.*, d.name as department_name, u.full_name as patient_name, doc_u.full_name as doctor_name 
            FROM appointments a
            JOIN departments d ON a.department_id = d.id
            JOIN users u ON a.patient_id = u.id
            LEFT JOIN doctors doc ON a.doctor_id = doc.id
            LEFT JOIN users doc_u ON doc.user_id = doc_u.id
            ORDER BY a.created_at DESC
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Get appointments for doctor (Doctor only)
router.get('/doctor', auth('doctor'), async (req, res) => {
    try {
        // Need to find physical doctor_id first
        const [doctorRows] = await db.execute('SELECT id FROM doctors WHERE user_id = ?', [req.user.id]);
        if (doctorRows.length === 0) return res.status(404).json({ message: "Doctor profile not found" });
        const doctor_id = doctorRows[0].id;

        const [rows] = await db.execute(`
            SELECT a.*, d.name as department_name, u.full_name as patient_name 
            FROM appointments a
            JOIN departments d ON a.department_id = d.id
            JOIN users u ON a.patient_id = u.id
            WHERE a.doctor_id = ? AND a.status != 'completed'
            ORDER BY a.appointment_date ASC, a.slot_time ASC
        `, [doctor_id]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
