
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 5000;

// Serve static files
app.use(express.static(__dirname));

// Serve the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API endpoint for automation tasks (placeholder)
app.get('/api/status', (req, res) => {
    res.json({
        pendingApproval: 256,
        scheduled: 246,
        sent: 277,
        status: 'running'
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Social Media Automation web app running on port ${PORT}`);
    console.log(`Open your browser and navigate to the webview to see your app`);
});
