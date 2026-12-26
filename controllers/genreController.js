const { pool } = require('../db');

exports.getAllGenres = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM genres ORDER BY id ASC');
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error while fetching genres' });
    }
};