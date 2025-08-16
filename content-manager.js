
const fs = require('fs').promises;
const path = require('path');

class ContentManager {
    constructor() {
        this.contentLibrary = [];
        this.templates = [];
        this.scheduledPosts = [];
        this.contentDir = './content';
        this.init();
    }

    async init() {
        try {
            await fs.mkdir(this.contentDir, { recursive: true });
            await this.loadContent();
        } catch (error) {
            console.error('Failed to initialize content manager:', error);
        }
    }

    async loadContent() {
        try {
            const contentFile = path.join(this.contentDir, 'library.json');
            const data = await fs.readFile(contentFile, 'utf8');
            this.contentLibrary = JSON.parse(data);
        } catch (error) {
            // File doesn't exist yet, start with empty library
            this.contentLibrary = [];
        }
    }

    async saveContent() {
        try {
            const contentFile = path.join(this.contentDir, 'library.json');
            await fs.writeFile(contentFile, JSON.stringify(this.contentLibrary, null, 2));
        } catch (error) {
            console.error('Failed to save content:', error);
        }
    }

    async createPost(postData) {
        const post = {
            id: Date.now().toString(),
            ...postData,
            createdAt: new Date(),
            status: 'draft'
        };

        this.contentLibrary.push(post);
        await this.saveContent();
        
        console.log(`Created new post: ${post.title || post.id}`);
        return post;
    }

    async schedulePost(postId, scheduleTime, platforms) {
        const scheduledPost = {
            id: Date.now().toString(),
            postId,
            scheduleTime: new Date(scheduleTime),
            platforms,
            status: 'scheduled',
            createdAt: new Date()
        };

        this.scheduledPosts.push(scheduledPost);
        console.log(`Scheduled post ${postId} for ${scheduleTime}`);
        
        return scheduledPost;
    }

    async generateHashtags(content) {
        // Mock hashtag generation based on content analysis
        const commonHashtags = [
            '#socialmedia', '#marketing', '#digitalmarketing', '#content',
            '#automation', '#growth', '#engagement', '#brand', '#strategy',
            '#social', '#online', '#digital', '#trending', '#viral'
        ];

        // In a real implementation, this would use AI/ML to analyze content
        const relevantHashtags = commonHashtags
            .sort(() => 0.5 - Math.random())
            .slice(0, 5 + Math.floor(Math.random() * 5));

        return relevantHashtags;
    }

    async optimizePostForPlatform(post, platform) {
        const optimized = { ...post };

        switch (platform.toLowerCase()) {
            case 'twitter':
                // Limit to 280 characters
                if (optimized.content.length > 280) {
                    optimized.content = optimized.content.substring(0, 277) + '...';
                }
                break;
            
            case 'instagram':
                // Add hashtags and optimize for visual content
                if (optimized.hashtags) {
                    optimized.content += '\n\n' + optimized.hashtags.join(' ');
                }
                break;
            
            case 'linkedin':
                // Professional tone and longer form content
                optimized.content = optimized.content.replace(/\n/g, '\n\n');
                break;
            
            case 'facebook':
                // Optimize for engagement
                if (!optimized.content.includes('?') && Math.random() > 0.5) {
                    optimized.content += '\n\nWhat do you think?';
                }
                break;
        }

        return optimized;
    }

    async createTemplate(templateData) {
        const template = {
            id: Date.now().toString(),
            ...templateData,
            createdAt: new Date()
        };

        this.templates.push(template);
        console.log(`Created new template: ${template.name}`);
        
        return template;
    }

    async getContentAnalytics() {
        return {
            totalPosts: this.contentLibrary.length,
            scheduledPosts: this.scheduledPosts.filter(p => p.status === 'scheduled').length,
            templates: this.templates.length,
            popularHashtags: await this.getPopularHashtags(),
            bestPerformingContent: await this.getBestPerformingContent()
        };
    }

    async getPopularHashtags() {
        // Mock popular hashtags analysis
        return [
            { tag: '#socialmedia', usage: 156 },
            { tag: '#marketing', usage: 134 },
            { tag: '#automation', usage: 98 },
            { tag: '#growth', usage: 87 },
            { tag: '#engagement', usage: 76 }
        ];
    }

    async getBestPerformingContent() {
        // Mock best performing content
        return this.contentLibrary
            .filter(post => post.engagement)
            .sort((a, b) => b.engagement - a.engagement)
            .slice(0, 5);
    }

    getScheduledPosts() {
        return this.scheduledPosts.filter(post => 
            post.status === 'scheduled' && 
            new Date(post.scheduleTime) > new Date()
        );
    }

    async processScheduledPosts() {
        const now = new Date();
        const duePosts = this.scheduledPosts.filter(post => 
            post.status === 'scheduled' && 
            new Date(post.scheduleTime) <= now
        );

        for (const scheduledPost of duePosts) {
            try {
                // Execute the scheduled post
                console.log(`Publishing scheduled post: ${scheduledPost.postId}`);
                scheduledPost.status = 'published';
                scheduledPost.publishedAt = now;
            } catch (error) {
                console.error(`Failed to publish scheduled post ${scheduledPost.postId}:`, error);
                scheduledPost.status = 'failed';
                scheduledPost.error = error.message;
            }
        }
    }
}

module.exports = new ContentManager();
