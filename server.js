const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const serveFile = (res, filepath, contentType, statusCode = 200) => {
    fs.readFile(filepath, (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('500 - Internal Server Error');
            return;
        }
        res.writeHead(statusCode, { 'Content-Type': contentType });
        res.end(data);
    });
};

const server = http.createServer((req, res) => {
    console.log(`${req.method} ${req.url}`);

    if (req.method !== 'GET') {
        res.writeHead(405, { 'Content-Type': 'text/plain' });
        res.end('405 - Method Not Allowed');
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
        case '/style.css':
        case '/public/style.css':
            serveFile(res, path.join(__dirname, 'public', 'style.css'), 'text/css');
            break;
        default:
            serveFile(res, path.join(__dirname, 'views', '404.html'), 'text/html', 404);
            break;
    }
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
})