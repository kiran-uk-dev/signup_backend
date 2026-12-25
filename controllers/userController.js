const db = require('../utils/database');

// SIGNUP
const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const userEmail = email.trim().toLowerCase();

        const [users] = await db.query(
            'SELECT id FROM users WHERE email = ?',
            [userEmail]
        );

        if (users.length > 0) {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

        await db.query(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name.trim(), userEmail, password]
        );

        return res.status(201).json({
            message: 'Signup successful!'
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'Something went wrong'
        });
    }
};
module.exports  = {
    signup
}