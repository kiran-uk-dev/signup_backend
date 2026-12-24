
const db = require('../utils/database');
const bcrypt = require('bcryptjs');

const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const userEmail = email.trim().toLowerCase();

        // Check existing email
        const [user] = await db.query(
            'SELECT * FROM users WHERE email = ?',
            [userEmail]
        );

        if (user.length > 0) {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user
        await db.query(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name.trim(), userEmail, hashedPassword]
        );

        res.status(201).json({
            message: 'Signup successful!'
        });

    } catch (error) {

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

        console.log(error);

        res.status(500).json({
            message: 'Something went wrong'
        });
    }
};

module.exports = { signup };
