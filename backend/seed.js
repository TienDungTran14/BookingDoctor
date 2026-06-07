const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config(); // Load from .env in same directory

async function seed() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME
    });

    console.log('Seeding data...');

    const hashedPass = await bcrypt.hash('123456', 10);

    // Create Users
    await connection.execute('INSERT IGNORE INTO users (email, password, full_name, phone, role) VALUES (?, ?, ?, ?, ?)',
        ['admin@demo.com', hashedPass, 'Hệ thống Quản trị', '0123456789', 'admin']);

    await connection.execute('INSERT IGNORE INTO users (email, password, full_name, phone, role) VALUES (?, ?, ?, ?, ?)',
        ['doctor@demo.com', hashedPass, 'Bác sĩ Nguyễn Thành Trung', '0987654321', 'doctor']);

    await connection.execute('INSERT IGNORE INTO users (email, password, full_name, phone, role) VALUES (?, ?, ?, ?, ?)',
        ['patient@demo.com', hashedPass, 'Bệnh nhân Trần Văn An', '0333444555', 'patient']);

    // Create Departments
    await connection.execute('INSERT IGNORE INTO departments (id, name, description) VALUES (1, ?, ?)',
        ['Nội tổng quát', 'Khám các bệnh nội khoa phổ biến']);
    await connection.execute('INSERT IGNORE INTO departments (id, name, description) VALUES (2, ?, ?)',
        ['Nhi khoa', 'Chăm sóc sức khỏe trẻ em']);

    // Create Doctor Profile
    const [docUser] = await connection.execute('SELECT id FROM users WHERE email = ?', ['doctor@demo.com']);
    if (docUser.length > 0) {
        await connection.execute('INSERT IGNORE INTO doctors (user_id, department_id, bio, experience) VALUES (?, ?, ?, ?)',
            [docUser[0].id, 1, 'Chuyên gia nội khoa với hơn 10 năm kinh nghiệm.', 10]);
    }

    // Create Medicines
    await connection.execute('INSERT IGNORE INTO medicines (name, unit, price, stock_quantity) VALUES (?, ?, ?, ?)',
        ['Paracetamol 500mg', 'Viên', 2000, 1000]);
    await connection.execute('INSERT IGNORE INTO medicines (name, unit, price, stock_quantity) VALUES (?, ?, ?, ?)',
        ['Amoxicillin', 'Viên', 5000, 500]);

    console.log('Seeding completed successfully.');
    process.exit();
}

seed().catch(err => {
    console.error('Seeding failed:', err);
    process.exit(1);
});
