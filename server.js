
const express = require('express');
const path = require('path');
const automationEngine = require('./automation');
const contentManager = require('./content-manager');
const analyticsEngine = require('./analytics-dashboard');
const aiContentGenerator = require('./ai-content-generator');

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

// Advanced Analytics Endpoints
app.get('/api/analytics/advanced', async (req, res) => {
    try {
        const { timeRange = '30d' } = req.query;
        const analytics = await analyticsEngine.generateAnalytics(timeRange);
        res.json(analytics);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/analytics/export', async (req, res) => {
    try {
        const { format = 'json' } = req.query;
        const report = await analyticsEngine.exportReport(format);
        
        if (format === 'csv') {
            res.setHeader('Content-Type', 'text/csv');
            res.setHeader('Content-Disposition', 'attachment; filename=analytics-report.csv');
            res.send(report);
        } else {
            res.json(report);
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// AI Content Generation Endpoints
app.post('/api/content/generate', async (req, res) => {
    try {
        const content = await aiContentGenerator.generateContent(req.body);
        res.json(content);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/content/generate-series', async (req, res) => {
    try {
        const series = await aiContentGenerator.generateContentSeries(req.body);
        res.json(series);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Trend Analysis Endpoint
app.get('/api/trends', async (req, res) => {
    try {
        const trends = {
            hashtags: [
                { tag: '#AI', growth: '+45%', posts: 12500 },
                { tag: '#sustainability', growth: '+32%', posts: 8900 },
                { tag: '#remote work', growth: '+28%', posts: 7600 },
                { tag: '#wellness', growth: '+25%', posts: 9200 },
                { tag: '#entrepreneurship', growth: '+22%', posts: 11300 }
            ],
            topics: [
                { topic: 'Artificial Intelligence', mentions: 15600, sentiment: 'positive' },
                { topic: 'Climate Change', mentions: 12400, sentiment: 'concerned' },
                { topic: 'Digital Marketing', mentions: 11200, sentiment: 'positive' },
                { topic: 'Work-Life Balance', mentions: 9800, sentiment: 'mixed' },
                { topic: 'Cryptocurrency', mentions: 8900, sentiment: 'volatile' }
            ],
            emerging: [
                { trend: 'Short-form video content', platforms: ['TikTok', 'Instagram', 'YouTube'], growth: '+67%' },
                { trend: 'Live shopping streams', platforms: ['Instagram', 'Facebook'], growth: '+54%' },
                { trend: 'Audio content', platforms: ['Twitter', 'LinkedIn'], growth: '+43%' },
                { trend: 'Interactive polls', platforms: ['Instagram', 'Twitter'], growth: '+38%' }
            ]
        };
        res.json(trends);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Competitor Analysis Endpoint
app.get('/api/competitors', async (req, res) => {
    try {
        const competitors = [
            {
                name: 'Competitor A',
                platform: 'Instagram',
                followers: 125000,
                avgEngagement: '4.2%',
                postFrequency: '2 posts/day',
                topContent: 'Behind-the-scenes content',
                growth: '+12%'
            },
            {
                name: 'Competitor B',
                platform: 'Twitter',
                followers: 89000,
                avgEngagement: '3.8%',
                postFrequency: '5 tweets/day',
                topContent: 'Industry insights',
                growth: '+8%'
            },
            {
                name: 'Competitor C',
                platform: 'LinkedIn',
                followers: 67000,
                avgEngagement: '6.1%',
                postFrequency: '1 post/day',
                topContent: 'Thought leadership',
                growth: '+15%'
            }
        ];
        res.json(competitors);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Influencer Discovery Endpoint
app.get('/api/influencers', async (req, res) => {
    try {
        const { category = 'all', minFollowers = 1000, maxFollowers = 1000000 } = req.query;
        
        const influencers = [
            {
                name: 'Sarah Johnson',
                handle: '@sarahj_marketing',
                platform: 'Instagram',
                followers: 45000,
                engagement: '8.2%',
                category: 'Marketing',
                avgLikes: 3700,
                avgComments: 185,
                recentPosts: 15,
                contactEmail: 'sarah@example.com'
            },
            {
                name: 'Mike Chen',
                handle: '@mikechentech',
                platform: 'Twitter',
                followers: 28000,
                engagement: '5.7%',
                category: 'Technology',
                avgLikes: 1600,
                avgComments: 89,
                recentPosts: 24,
                contactEmail: 'mike@example.com'
            },
            {
                name: 'Lisa Rodriguez',
                handle: '@lisa_wellness',
                platform: 'TikTok',
                followers: 156000,
                engagement: '12.4%',
                category: 'Wellness',
                avgLikes: 19400,
                avgComments: 892,
                recentPosts: 8,
                contactEmail: 'lisa@example.com'
            }
        ];
        
        res.json(influencers.filter(inf => 
            inf.followers >= minFollowers && 
            inf.followers <= maxFollowers &&
            (category === 'all' || inf.category.toLowerCase() === category.toLowerCase())
        ));
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Content Templates Endpoint
app.get('/api/templates', (req, res) => {
    try {
        const templates = [
            {
                id: 1,
                name: 'Product Launch',
                category: 'Promotional',
                platforms: ['Instagram', 'Facebook', 'Twitter'],
                template: '🚀 Introducing {product}! {description} \n\n✨ Features:\n{features}\n\n{cta} #newlaunch #innovation',
                usage: 156
            },
            {
                id: 2,
                name: 'Behind the Scenes',
                category: 'Engagement',
                platforms: ['Instagram', 'TikTok'],
                template: '👀 Behind the scenes at {company}! \n\n{description}\n\nWhat would you like to see more of? 👇 #bts #company',
                usage: 89
            },
            {
                id: 3,
                name: 'Educational Tips',
                category: 'Educational',
                platforms: ['LinkedIn', 'Twitter', 'Instagram'],
                template: '💡 {tip_title}\n\n{tip_content}\n\nSave this post for later! 📌 #tips #education #learning',
                usage: 234
            },
            {
                id: 4,
                name: 'User Generated Content',
                category: 'Social Proof',
                platforms: ['Instagram', 'Facebook'],
                template: '❤️ Thank you {customer_name} for sharing!\n\n"{testimonial}"\n\nTag us to be featured! #ugc #customers #love',
                usage: 167
            }
        ];
        res.json(templates);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Social Listening Endpoint
app.get('/api/social-listening', async (req, res) => {
    try {
        const { keywords = '', timeRange = '7d' } = req.query;
        
        const mentions = [
            {
                id: 1,
                platform: 'Twitter',
                author: '@user123',
                content: `Just tried the new ${keywords || 'product'} and it's amazing! Highly recommend.`,
                sentiment: 'positive',
                engagement: { likes: 45, shares: 12, comments: 8 },
                timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
                reach: 2400
            },
            {
                id: 2,
                platform: 'Instagram',
                author: '@fashionista',
                content: `Mixed feelings about ${keywords || 'the brand'}. Quality is great but price is steep.`,
                sentiment: 'neutral',
                engagement: { likes: 23, shares: 3, comments: 15 },
                timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
                reach: 1200
            },
            {
                id: 3,
                platform: 'Facebook',
                author: 'John Smith',
                content: `Poor customer service experience with ${keywords || 'this company'}. Disappointed.`,
                sentiment: 'negative',
                engagement: { likes: 8, shares: 2, comments: 6 },
                timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
                reach: 890
            }
        ];

        const summary = {
            totalMentions: mentions.length,
            sentimentBreakdown: {
                positive: mentions.filter(m => m.sentiment === 'positive').length,
                neutral: mentions.filter(m => m.sentiment === 'neutral').length,
                negative: mentions.filter(m => m.sentiment === 'negative').length
            },
            totalReach: mentions.reduce((sum, m) => sum + m.reach, 0),
            averageEngagement: mentions.reduce((sum, m) => sum + m.engagement.likes + m.engagement.shares + m.engagement.comments, 0) / mentions.length
        };

        res.json({ mentions, summary });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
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
