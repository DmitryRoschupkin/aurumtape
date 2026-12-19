const express = require('express');
const path = require('path');

const logger = require('./middleware/logger');
const pageRoutes = require('./routes/pageRoutes');
const contactRoutes = require('./routes/contactRoutes');
const itemRoutes = require('./routes/itemRoutes');

const app = express();
const PORT = 3000;

app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.use(pageRoutes);
app.use(contactRoutes);
app.use(itemRoutes);

app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

app.listen(PORT, () => {
    console.log(`Aurum Tape Express server running at http://localhost:${PORT}`);
});