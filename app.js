require('dotenv').config();
const express = require('express');
const path = require('path');

const { initDb } = require('./db');
const logger = require('./middleware/logger');
const pageRoutes = require('./routes/pageRoutes');
const contactRoutes = require('./routes/contactRoutes');
const itemRoutes = require('./routes/itemRoutes');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(logger);

app.use(pageRoutes);
app.use(contactRoutes);
app.use(itemRoutes);
app.use('/api', apiRoutes);

app.use('/api', (req, res) => {
    res.status(404).json({ error: 'API Route Not Found' });
})

app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

const startServer = async () => {
    try {
        await initDb();
        app.listen(PORT, () => {
            console.log(`Aurum Tape is running at http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Failed to start server', err.message);
        process.exit(1);
    }
};

startServer();