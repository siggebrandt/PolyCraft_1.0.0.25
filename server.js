'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = process.env.PORT || 8765;
const ROOT_DIR = __dirname;
const SAVE_FILE = path.join(ROOT_DIR, 'save.json');

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.htm':  'text/html; charset=utf-8',
    '.js':   'application/javascript; charset=utf-8',
    '.css':  'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png':  'image/png',
    '.jpg':  'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif':  'image/gif',
    '.svg':  'image/svg+xml',
    '.ico':  'image/x-icon',
    '.dds':  'application/octet-stream',
    '.ogg':  'audio/ogg',
    '.wav':  'audio/wav',
    '.mp3':  'audio/mpeg',
    '.dae':  'application/xml',
    '.dae.json': 'application/json; charset=utf-8',
    '.cgfx.json': 'application/json; charset=utf-8',
    '.svg.json': 'application/json; charset=utf-8'
};

function getMimeType(filePath) {
    const lower = filePath.toLowerCase();
    for (const ext of Object.keys(MIME_TYPES)) {
        if (lower.endsWith(ext)) {
            return MIME_TYPES[ext];
        }
    }
    return 'application/octet-stream';
}

const server = http.createServer((req, res) => {
    // CORS headers just in case
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
    let pathname = decodeURIComponent(parsedUrl.pathname);

    // ── API: Save file management ────────────────────────────────────────────

    if (pathname === '/api/save') {
        if (req.method === 'GET') {
            try {
                if (fs.existsSync(SAVE_FILE)) {
                    const content = fs.readFileSync(SAVE_FILE, 'utf8');
                    const parsed = JSON.parse(content);
                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ ok: true, data: parsed }));
                    console.log(`[Save] Läste sparfil (${(content.length / 1024).toFixed(1)} KB)`);
                } else {
                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ ok: true, data: {} }));
                }
            } catch (err) {
                console.error('[Save] Fel vid läsning av sparfil:', err);
                res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ ok: false, error: err.message }));
            }
            return;
        }

        if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk; });
            req.on('end', () => {
                try {
                    const parsed = JSON.parse(body);
                    const formatted = JSON.stringify(parsed, null, 2);
                    fs.writeFileSync(SAVE_FILE, formatted, 'utf8');
                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ ok: true }));
                    console.log(`[Save] Sparade till ${path.basename(SAVE_FILE)} (${(formatted.length / 1024).toFixed(1)} KB)`);
                } catch (err) {
                    console.error('[Save] Fel vid skrivning till sparfil:', err);
                    res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ ok: false, error: err.message }));
                }
            });
            return;
        }
    }

    // ── Static files ────────────────────────────────────────────────────────

    if (pathname === '/' || pathname === '') {
        pathname = '/index.html';
    }

    const safePath = path.normalize(path.join(ROOT_DIR, pathname));
    if (!safePath.startsWith(ROOT_DIR)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
    }

    fs.stat(safePath, (err, stats) => {
        if (err || !stats.isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end(`File not found: ${pathname}`);
            return;
        }

        const mime = getMimeType(safePath);
        res.writeHead(200, {
            'Content-Type': mime,
            'Content-Length': stats.size,
            'Cache-Control': 'no-cache'
        });

        const stream = fs.createReadStream(safePath);
        stream.pipe(res);
    });
});

server.listen(PORT, '127.0.0.1', () => {
    const url = `http://localhost:${PORT}`;
    console.log('\n======================================================');
    console.log('   🎮 POLYCRAFT LOKAL SERVER STARTAD!');
    console.log(`   Länk i webbläsaren: ${url}`);
    console.log(`   Sparfil:            ${SAVE_FILE}`);
    console.log('======================================================\n');
    console.log('Spelet sparar automatiskt din progress till save.json.');
    console.log('Tryck Ctrl + C i terminalen för att avsluta.\n');

    // Öppna automatiskt i standardwebbläsaren på Mac
    if (process.platform === 'darwin' && !process.env.NO_OPEN) {
        exec(`open "${url}"`);
    }
});
