const express = require('express');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const { exec } = require('child_process');
const path = require('path');


const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


// rate limit (heavy traffic safe)
app.use('/api/', rateLimit({ windowMs: 60 * 1000, max: 60 }));


app.post('/api/download', (req, res) => {
const { url } = req.body;
if (!url) return res.status(400).json({ error: 'url required' });


const cmd = `yt-dlp -f mp4 -g "${url}"`;
exec(cmd, (err, stdout) => {
if (err) return res.status(500).json({ error: 'failed' });
res.json({ direct: stdout.trim() });
});
});


app.listen(3000, () => console.log('running on :3000'));
