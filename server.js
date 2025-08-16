
const express = require('express');
const path = require('path');
const automationEngine = require('./automation');
const contentManager = require('./content-manager');

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize automation engine
automationEngine.initialize().then(() => {
    console.log('Automation engine ready');
}).catch(console.error);

// Serve static files
app.use(express.static(__dirname));

// Serve the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve JSON data
app.use(express.json());

// API endpoint for automation tasks status
app.get('/api/status', (req, res) => {
    res.json({
        pendingApproval: 256,
        scheduled: 246,
        sent: 277,
        status: 'running'
    });
});

// API endpoint for platforms
app.get('/api/platforms', (req, res) => {
    res.json([
        { name: 'Instagram', icon: '📷', color: 'from-pink-500 to-purple-600', connected: true, posts: 156, engagement: '4.2%' },
        { name: 'Twitter', icon: '🐦', color: 'from-blue-400 to-blue-600', connected: true, posts: 289, engagement: '3.8%' },
        { name: 'Facebook', icon: '📘', color: 'from-blue-600 to-blue-800', connected: true, posts: 134, engagement: '5.1%' },
        { name: 'LinkedIn', icon: '💼', color: 'from-blue-700 to-indigo-800', connected: false, posts: 67, engagement: '6.3%' },
        { name: 'YouTube', icon: '📺', color: 'from-red-500 to-red-600', connected: true, posts: 23, engagement: '8.7%' },
        { name: 'TikTok', icon: '🎵', color: 'from-black to-red-600', connected: false, posts: 89, engagement: '12.4%' }
    ]);
});

// API endpoint for automation rules
app.get('/api/automation-rules', (req, res) => {
    res.json([
        { id: 1, name: 'Cross-platform posting', source: 'Instagram', target: 'Twitter', status: 'active', trigger: 'New post' },
        { id: 2, name: 'Scheduled content', source: 'Content Library', target: 'All platforms', status: 'active', trigger: 'Time-based' },
        { id: 3, name: 'Hashtag monitoring', source: 'Twitter', target: 'Engagement bot', status: 'paused', trigger: '#TechNews' },
        { id: 4, name: 'Story republishing', source: 'Instagram', target: 'Facebook', status: 'active', trigger: 'Story upload' }
    ]);
});

// API endpoint for creating new posts
app.post('/api/posts', (req, res) => {
    const { content, platforms, scheduleTime } = req.body;
    // Mock response for post creation
    res.json({
        success: true,
        postId: Math.random().toString(36).substr(2, 9),
        message: 'Post created successfully',
        scheduledFor: scheduleTime || 'immediate'
    });
});

// API endpoint for content analytics
app.get('/api/analytics', (req, res) => {
    res.json({
        totalPosts: 1247,
        totalEngagement: 89456,
        averageEngagement: '5.2%',
        bestPerformingPlatform: 'Instagram',
        weeklyGrowth: '+12%',
        monthlyStats: [
            { month: 'Jan', posts: 45, engagement: 2340 },
            { month: 'Feb', posts: 52, engagement: 2876 },
            { month: 'Mar', posts: 48, engagement: 2654 },
            { month: 'Apr', posts: 61, engagement: 3287 },
            { month: 'May', posts: 58, engagement: 3142 },
            { month: 'Jun', posts: 67, engagement: 3789 }
        ]
    });
});

// API endpoint for content calendar
app.get('/api/calendar', (req, res) => {
    const scheduledPosts = contentManager.getScheduledPosts();
    res.json(scheduledPosts);
});

// API endpoint to start/stop automation
app.post('/api/automation/toggle', async (req, res) => {
    try {
        const status = automationEngine.getStatus();
        if (status.isRunning) {
            await automationEngine.stopAutomation();
            res.json({ success: true, status: 'stopped' });
        } else {
            await automationEngine.startAutomation();
            res.json({ success: true, status: 'started' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// API endpoint to create automation rule
app.post('/api/automation/rules', async (req, res) => {
    try {
        const rule = await automationEngine.createAutomationRule(req.body);
        res.json(rule);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// API endpoint for content management
app.post('/api/content', async (req, res) => {
    try {
        const post = await contentManager.createPost(req.body);
        res.json(post);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// API endpoint for hashtag generation
app.post('/api/content/hashtags', async (req, res) => {
    try {
        const { content } = req.body;
        const hashtags = await contentManager.generateHashtags(content);
        res.json({ hashtags });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// API endpoint for content optimization
app.post('/api/content/optimize', async (req, res) => {
    try {
        const { post, platform } = req.body;
        const optimized = await contentManager.optimizePostForPlatform(post, platform);
        res.json(optimized);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// API endpoint for scheduling posts
app.post('/api/schedule', async (req, res) => {
    try {
        const { postId, scheduleTime, platforms } = req.body;
        const scheduled = await contentManager.schedulePost(postId, scheduleTime, platforms);
        res.json(scheduled);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// API endpoint for automation status
app.get('/api/automation/status', (req, res) => {
    const status = automationEngine.getStatus();
    res.json(status);
});

// Process scheduled posts every minute
setInterval(async () => {
    try {
        await contentManager.processScheduledPosts();
    } catch (error) {
        console.error('Error processing scheduled posts:', error);
    }
}, 60000);

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Social Media Automation web app running on port ${PORT}`);
    console.log(`Open your browser and navigate to the webview to see your app`);
});
