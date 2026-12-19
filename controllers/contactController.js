const fs = require('fs');
const path = require('path');

const messagesPath = path.join(__dirname, '..', 'data', 'messages.json');

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

exports.getContact = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'contact.html'));
};

exports.submitContact = (req, res) => {
    console.log('Form data:', req.body);
    const { name, email, message } = req.body || {};

    if (
        typeof name !== 'string' || !name.trim() ||
        typeof email !== 'string' || !email.trim() ||
        typeof message !== 'string' || !message.trim()
    ) {
        return res.status(400).send('400 Bad Request: All fields (name, email, message) are required.');
    }

    const newMessage = {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        createdAt: new Date().toISOString()
    };

    fs.readFile(messagesPath, 'utf8', (err, data) => {
        let messages = [];
        if (!err && data) {
            try {
                messages = JSON.parse(data);
            } catch (parseErr) {
                return res.status(500).send('500 Internal Server Error: Failed to parse messages storage.');
            }
        }

        messages.push(newMessage);

        fs.writeFile(messagesPath, JSON.stringify(messages, null, 2), (writeErr) => {
            if (writeErr) {
                return res.status(500).send('500 Internal Server Error: Failed to save message.');
            }
            res.status(201).send(
                `<h1>Message sent!</h1>
                 <p>Thanks, ${escapeHtml(newMessage.name)}. Your message has been saved.</p>
                 <a href="/contact">Back to Contact</a>`
            );
        });
    });
};