const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const PUBLIC_DIR = path.resolve(__dirname, 'public');

const MIME_TYPES = {
    '.css': 'text/css',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.otf': 'font/otf',
    '.woff2': 'font/woff2',
    '.js': 'application/javascript',
};

const serveFile = (res, filepath, contentType, statusCode = 200) => {
    fs.readFile(filepath, (err, data) => {
        if (err) {
            if (err.code === 'ENOENT' && statusCode === 200) {
                serveFile(res, path.join(__dirname, 'views', '404.html'), 'text/html', 404);
                return;
            }
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('500 - Internal Server Error');
            return;
        }
        res.writeHead(statusCode, { 'Content-Type': contentType });
        res.end(data);
    });
};

const resolvePublicFile = (urlPath) => {
    const cleanPath = urlPath.split('?')[0];
    let relPath = null;

    if (cleanPath.startsWith('/public/')) {
        relPath = cleanPath.slice('/public/'.length);
    } else if (cleanPath.startsWith('/icons/') || cleanPath.startsWith('/fonts/')) {
        relPath = cleanPath.slice(1);
    } else if (cleanPath === '/style.css') {
        relPath = 'style.css';
    }

    if (!relPath) return null;

    const resolved = path.resolve(PUBLIC_DIR, relPath);
    if (!resolved.startsWith(PUBLIC_DIR + path.sep)) return null;
    return resolved;
};

const server = http.createServer((req, res) => {
    console.log(`${req.method} ${req.url}`);

    if (req.method !== 'GET') {
        res.writeHead(405, { 'Content-Type': 'text/plain' });
        res.end('405 - Method Not Allowed');
        return;
    }

    const publicFile = resolvePublicFile(req.url);
    if (publicFile) {
        const ext = path.extname(publicFile).toLowerCase();
        serveFile(res, publicFile, MIME_TYPES[ext] || 'application/octet-stream');
        return;
    }

    switch (req.url) {
        case '/':
        case '/home':
            serveFile(res, path.join(__dirname, 'views', 'index.html'), 'text/html');
            break;
        case '/about':
            serveFile(res, path.join(__dirname, 'views', 'about.html'), 'text/html');
            break;
        case '/contact':
            serveFile(res, path.join(__dirname, 'views', 'contact.html'), 'text/html');
            break;
        default:
            serveFile(res, path.join(__dirname, 'views', '404.html'), 'text/html', 404);
            break;
    }
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
})