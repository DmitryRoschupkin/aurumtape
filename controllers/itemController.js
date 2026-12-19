function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

exports.searchItems = (req, res) => {
    const q = req.query.q;

    if (typeof q !== 'string' || !q.trim()) {
        return res.status(400).send('400 Bad Request: Query parameter "q" is required.');
    }

    res.send(`<h1>Search results for: ${escapeHtml(q.trim())}</h1><a href="/">Back to Home</a>`);
};

exports.getItemById = (req, res) => {
    const { id } = req.params;
    res.send(`<h1>Item Details</h1>
              <p>Viewing Aurum Tape item ID: <strong>${escapeHtml(id)}</strong></p>
              <a href="/">Back to Home</a>`);
};