const db = require("./db.service");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// REGISTER
async function register(name, email, password, role = "client") {
    const hash = await bcrypt.hash(password, 10);

    const sql = `
        INSERT INTO users (name, email, password, role, is_active)
        VALUES (?, ?, ?, ?, 1)
    `;

    await db.query(sql, [name, email, hash, role]);
    return true;
}

// LOGIN
async function login(email, password) {
    const sql = `SELECT * FROM users WHERE email = ? LIMIT 1`;
    const [rows] = await db.query(sql, [email]);

    if (rows.length === 0) return null;

    const user = rows[0];

    // user.password must contain a real bcrypt hash
    const match = await bcrypt.compare(password, user.password);
    if (!match) return null;

    const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    return { token, role: user.role };
}

module.exports = {
    register,
    login
};