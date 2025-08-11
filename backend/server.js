const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { nanoid } = require('nanoid');
const Url = require('./models/Url');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/urlshortener', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log('MongoDB Connected'));

app.post('/api/shorten', async (req, res) => {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: 'URL is required' });

    const shortCode = nanoid(6);
    await Url.create({ original_url: url, short_code: shortCode });

    res.json({ shortUrl: `http://localhost:5000/${shortCode}` });
});

app.get('/:shortcode', async (req, res) => {
    const record = await Url.findOne({ short_code: req.params.shortcode });
    if (!record) return res.status(404).send('Not Found');

    record.clicks++;
    await record.save();
    res.redirect(record.original_url);
});

// Optional: Admin Route
app.get('/api/admin', async (req, res) => {
    const urls = await Url.find().sort({ createdAt: -1 });
    res.json(urls);
});

app.listen(5000, () => console.log('Server running on port 5000'));
