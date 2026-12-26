exports.getInfo = (req, res) => {
    res.status(200).json({
        name: 'Aurum Tape',
        version: '1.0.0',
        description: 'Open community beat marketplace and artist microblogging platform by Aurum Records',
        team: [
            { name: 'Dmitriy Rochshupkin', group: 'IT-2505', role: 'Solo Developer' }
        ]
    });
};

exports.getExternal = async (req, res) => {
    const term = req.query.term || 'instrumental hip hop';
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=music&limit=5`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            return res.status(502).json({ error: 'External API returned an error' });
        }

        const data = await response.json();
        const tracks = (data.results || []).map((item) => ({
            trackName: item.trackName,
            artistName: item.artistName,
            genre: item.primaryGenreName,
            releaseDate: item.releaseDate,
            previewUrl: item.previewUrl,
        }));

        res.status(200).json({ source: 'iTunes Search API', query: term, count: tracks.length, tracks });
    } catch (err) {
        console.error('External API error:', err.message);
        res.status(502).json({ error: 'External API is currently unavailable' });
    }
};