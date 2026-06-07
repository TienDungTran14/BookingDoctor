const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ── Multer config ──────────────────────────────────
const avatarDir = path.join(__dirname, '../uploads/avatars');
if (!fs.existsSync(avatarDir)) fs.mkdirSync(avatarDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, avatarDir),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `doctor_${req.user.id}_${Date.now()}${ext}`);
    }
});
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) cb(null, true);
        else cb(new Error('Only image files are allowed'));
    }
});

// Upload / update doctor avatar
router.post('/avatar', auth('doctor'), upload.single('avatar'), async (req, res) => {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const imageUrl = `/uploads/avatars/${req.file.filename}`;
    try {
        await db.execute(
            'UPDATE doctors SET image = ? WHERE user_id = ?',
            [imageUrl, req.user.id]
        );
        res.json({ message: 'Avatar updated', imageUrl });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Get current doctor profile
router.get('/profile', auth('doctor'), async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT d.*, u.full_name, u.email, u.phone, dept.name as department_name 
            FROM doctors d
            JOIN users u ON d.user_id = u.id
            JOIN departments dept ON d.department_id = dept.id
            WHERE d.user_id = ?
        `, [req.user.id]);

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Doctor profile not found' });
        }
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Get examination history (Doctor only)
router.get('/history', auth('doctor'), async (req, res) => {
    try {
        const [doctorRows] = await db.execute('SELECT id FROM doctors WHERE user_id = ?', [req.user.id]);
        if (doctorRows.length === 0) return res.status(404).json({ message: 'Doctor not found' });
        const doctorId = doctorRows[0].id;

        const [rows] = await db.execute(`
            SELECT 
                a.id as appointment_id,
                a.appointment_date,
                a.slot_time,
                a.status,
                u.full_name as patient_name,
                p.id as prescription_id,
                p.diagnosis,
                p.created_at as examined_at
            FROM appointments a
            JOIN users u ON a.patient_id = u.id
            LEFT JOIN prescriptions p ON a.id = p.appointment_id
            WHERE a.doctor_id = ? AND a.status = 'completed'
            ORDER BY p.created_at DESC
        `, [doctorId]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Get all doctors with department info
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT d.*, u.full_name, u.email, u.phone, dept.name as department_name 
            FROM doctors d
            JOIN users u ON d.user_id = u.id
            JOIN departments dept ON d.department_id = dept.id
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Get doctors by department
router.get('/department/:deptId', async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT d.*, u.full_name, u.email, u.phone, dept.name as department_name 
            FROM doctors d
            JOIN users u ON d.user_id = u.id
            JOIN departments dept ON d.department_id = dept.id
            WHERE d.department_id = ?
        `, [req.params.deptId]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Update own doctor profile
router.put('/profile', auth('doctor'), async (req, res) => {
    const { full_name, phone, bio, experience } = req.body;
    try {
        // Update user table
        await db.execute(
            'UPDATE users SET full_name = ?, phone = ? WHERE id = ?',
            [full_name, phone, req.user.id]
        );

        // Update doctors table
        await db.execute(
            'UPDATE doctors SET bio = ?, experience = ? WHERE user_id = ?',
            [bio, experience, req.user.id]
        );

        res.json({ message: 'Profile updated successfully' });
    } catch (err) {
        console.error('Error updating own profile:', err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Update doctor profile (Admin only)
router.put('/:id', auth('admin'), async (req, res) => {
    const { id } = req.params;
    const { full_name, phone, department_id, bio, experience } = req.body;
    console.log('Updating doctor:', id, req.body);
    try {
        const [doctor] = await db.execute('SELECT user_id FROM doctors WHERE id = ?', [id]);
        if (doctor.length === 0) return res.status(404).json({ message: 'Doctor not found' });

        const userId = doctor[0].user_id;

        // Update user table
        await db.execute(
            'UPDATE users SET full_name = ?, phone = ? WHERE id = ?',
            [full_name, phone, userId]
        );

        // Update doctors table
        await db.execute(
            'UPDATE doctors SET department_id = ?, bio = ?, experience = ? WHERE id = ?',
            [department_id, bio, experience, id]
        );

        res.json({ message: 'Doctor updated' });
    } catch (err) {
        console.error('Error updating doctor:', err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Delete doctor (Admin only)
router.delete('/:id', auth('admin'), async (req, res) => {
    const { id } = req.params;
    try {
        const [doctor] = await db.execute('SELECT user_id FROM doctors WHERE id = ?', [id]);
        if (doctor.length === 0) return res.status(404).json({ message: 'Doctor not found' });

        const userId = doctor[0].user_id;

        // Delete from both tables
        await db.execute('DELETE FROM doctors WHERE id = ?', [id]);
        await db.execute('DELETE FROM users WHERE id = ?', [userId]);

        res.json({ message: 'Doctor deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
