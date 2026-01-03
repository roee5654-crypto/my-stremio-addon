const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());

// הגשת קבצי הכתוביות מהתיקייה 'subs'
app.use('/subs', express.static(path.join(__dirname, 'subs')));

const manifest = {
    id: 'org.hebrew.subs.custom',
    version: '1.0.0',
    name: 'Hebrew Subtitles (Local)',
    description: 'Custom Hebrew subtitles addon',
    resources: ['subtitles'],
    types: ['movie', 'series'],
    catalogs: [],
    idPrefixes: ['tt']
};

app.get('/manifest.json', (req, res) => {
    res.json(manifest);
});

app.get('/subtitles/:type/:id.json', (req, res) => {
    let { id } = req.params;
    
    // ניקוי ה-ID למקרה שסטרימיו שולח אותו עם סיומת (כמו tt123:1:1)
    const cleanId = id.split(':')[0];
    
    const host = req.get('host');
    const protocol = req.protocol;
    const subUrl = `${protocol}://${host}/subs/${cleanId}.srt`;

    res.json({
        subtitles: [
            {
                id: `hebrew-${cleanId}`,
                lang: 'heb',
                label: 'Hebrew (Custom)',
                url: subUrl
            }
        ]
    });
});

const PORT = 7000;
app.listen(PORT, () => {
    console.log(`Addon is live! Port: ${PORT}`);
});