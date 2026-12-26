const { pool } = require('../db');

const isValidId = (value) => /^\d+$/.test(value) && Number(value) > 0;

exports.getAllBeats = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT b.*, g.name AS genre_name,
                   u.username AS producer_username
            FROM beats b
            LEFT JOIN genres g ON b.genre_id = g.id
            LEFT JOIN users u ON b.producer_id = u.id
            ORDER BY b.id ASC
        `);
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error while fetching beats' });
    }
};

exports.getBeatById = async (req, res) => {
    const { id } = req.params;
    if (!isValidId(id)) {
        return res.status(400).json({ error: 'Invalid id' });
    }

    try {
        const result = await pool.query(`
            SELECT
                b.*,
                g.name AS genre_name,
                u.username AS producer_username
            FROM beats b
            LEFT JOIN genres g ON b.genre_id = g.id
            LEFT JOIN users u ON b.producer_id = u.id
            WHERE b.id = $1
        `, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Beat Not Found' });
        }

        res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error while fetching beat' });
    }
}

exports.createBeat = async (req, res) => {
    console.log('BODY:', req.body);
    const { title, bpm, musical_key, price = 0, is_free = false, producer_id, genre_id } = req.body;

    if (!title || !title.trim() || !bpm || !musical_key || !musical_key.trim() || !producer_id) {
        return res.status(400).json({ error: 'Missing required fields: title, bpm, musical_key, producer_id' });
    }

    try {
        const result = await pool.query(`
            INSERT INTO beats (title, bpm, musical_key, price, is_free, producer_id, genre_id)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *
        `, [title.trim(), Number(bpm), musical_key.trim(), Number(price) ,Boolean(is_free), Number(producer_id), genre_id || null]);
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error while creating beat' });
    }
};

exports.updateBeat = async (req, res) => {
    const { id } = req.params;
    if (!isValidId(id)) {
        return res.status(400).json({ error: 'Invalid id' });
    }

    const { title, bpm, musical_key, price, is_free, genre_id } = req.body;

    if (!title || !title.trim() || !bpm || !musical_key || !musical_key.trim()) {
        return res.status(400).json({ error: 'Missing required fields: title, bpm, musical_key' });
    }

    try {
        const result = await pool.query(`
            UPDATE beats
            SET title = $1,
                bpm = $2,
                musical_key = $3,
                price = $4,
                is_free = $5,
                genre_id = $6,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $7
            RETURNING *
        `, [title.trim(), Number(bpm), musical_key.trim(), Number(price ?? 0), Boolean(is_free), genre_id || null, id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Beat not found' });
        }

        res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error while updating beat' });
    }
};

exports.deleteBeat = async (req, res) => {
    const { id } = req.params;
    if (!isValidId(id)) {
        return res.status(400).json({ error: 'Invalid id' });
    }

    try {
        const result = await pool.query(`DELETE FROM beats WHERE id = $1 RETURNING *`, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Beat not found' });
        }

        res.status(200).json({ message: 'Beat deleted successfully', deleted: result.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error while deleting beat' });
    }
};