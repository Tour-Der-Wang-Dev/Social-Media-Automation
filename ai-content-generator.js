
class AIContentGenerator {
    constructor() {
        this.contentTemplates = {
            promotional: [
                "🚀 Exciting news! {product} is now available. {cta} #promotion #newlaunch",
                "Limited time offer! Get {discount}% off {product}. {cta} #sale #limitedtime",
                "Transform your {industry} with {product}. {cta} #innovation #growth"
            ],
            educational: [
                "Did you know? {fact} Learn more about {topic} in our latest post. #education #tips",
                "Quick tip: {tip} What's your experience with {topic}? #protip #community",
                "Master {skill} in 5 steps: {steps} #learning #mastery"
            ],
            engagement: [
                "What's your biggest challenge with {topic}? Share below! 👇 #community #discussion",
                "Poll time! Which {option1} or {option2}? Vote in comments! #poll #engagement",
                "Tag someone who needs to see this! 👥 {content} #share #community"
            ],
            inspirational: [
                "Monday motivation: {quote} How will you make this week count? #motivation #mondaymood",
                "Success story: {story} What's your biggest win this week? #success #inspiration",
                "Dream big, start small, act now. {message} #inspiration #goals"
            ]
        };

        this.hashtagSets = {
            business: ['#business', '#entrepreneur', '#startup', '#growth', '#success', '#leadership'],
            technology: ['#tech', '#innovation', '#digital', '#AI', '#future', '#technology'],
            lifestyle: ['#lifestyle', '#wellness', '#mindfulness', '#selfcare', '#motivation', '#inspiration'],
            marketing: ['#marketing', '#socialmedia', '#content', '#branding', '#advertising', '#digital'],
            education: ['#education', '#learning', '#tips', '#knowledge', '#skills', '#development']
        };

        this.platformOptimizations = {
            instagram: {
                maxLength: 2200,
                hashtagCount: 30,
                features: ['stories', 'reels', 'carousel'],
                tone: 'visual-first'
            },
            twitter: {
                maxLength: 280,
                hashtagCount: 3,
                features: ['threads', 'polls'],
                tone: 'conversational'
            },
            facebook: {
                maxLength: 63206,
                hashtagCount: 5,
                features: ['events', 'groups'],
                tone: 'community-focused'
            },
            linkedin: {
                maxLength: 3000,
                hashtagCount: 5,
                features: ['articles', 'polls'],
                tone: 'professional'
            },
            tiktok: {
                maxLength: 150,
                hashtagCount: 5,
                features: ['videos', 'sounds'],
                tone: 'trendy'
            }
        };
    }

    async generateContent(options) {
        const {
            type = 'promotional',
            platform = 'instagram',
            topic,
            brand,
            targetAudience,
            tone = 'friendly',
            includeHashtags = true,
            includeEmojis = true
        } = options;

        // Select template based on type
        const templates = this.contentTemplates[type] || this.contentTemplates.promotional;
        const template = templates[Math.floor(Math.random() * templates.length)];

        // Generate content variables
        const variables = this.generateVariables(topic, brand, targetAudience);
        
        // Replace template variables
        let content = this.replaceVariables(template, variables);

        // Optimize for platform
        content = this.optimizeForPlatform(content, platform, tone);

        // Add hashtags if requested
        if (includeHashtags) {
            const hashtags = this.generateHashtags(topic, platform);
            content += '\n\n' + hashtags.join(' ');
        }

        // Add emojis if requested
        if (includeEmojis && !content.match(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]/u)) {
            content = this.addEmojis(content, type);
        }

        return {
            content,
            platform,
            type,
            estimatedEngagement: this.calculateEngagementScore(content, platform),
            suggestions: this.generateSuggestions(content, platform)
        };
    }

    generateVariables(topic, brand, targetAudience) {
        return {
            product: brand || 'our amazing product',
            topic: topic || 'success',
            brand: brand || 'our brand',
            audience: targetAudience || 'everyone',
            cta: this.generateCTA(),
            fact: this.generateFact(topic),
            tip: this.generateTip(topic),
            quote: this.generateQuote(),
            discount: Math.floor(Math.random() * 50) + 10,
            industry: this.inferIndustry(topic),
            skill: topic || 'productivity',
            steps: this.generateSteps(topic),
            option1: 'Option A',
            option2: 'Option B',
            story: this.generateStory(),
            message: this.generateMotivationalMessage()
        };
    }

    generateCTA() {
        const ctas = [
            'Click the link in bio!',
            'DM us for details!',
            'Get started today!',
            'Learn more below!',
            'Join us now!',
            'Don\'t miss out!',
            'Try it free today!'
        ];
        return ctas[Math.floor(Math.random() * ctas.length)];
    }

    generateFact(topic) {
        const facts = {
            business: '90% of startups fail within the first year',
            marketing: '70% of marketers actively invest in content marketing',
            technology: 'AI will contribute $15.7 trillion to the global economy by 2030',
            default: 'Success is 99% preparation and 1% inspiration'
        };
        return facts[topic] || facts.default;
    }

    generateTip(topic) {
        const tips = {
            productivity: 'Use the 2-minute rule: if it takes less than 2 minutes, do it now',
            marketing: 'Post when your audience is most active for better engagement',
            business: 'Focus on solving one problem really well before expanding',
            default: 'Consistency beats perfection every time'
        };
        return tips[topic] || tips.default;
    }

    generateQuote() {
        const quotes = [
            'The only way to do great work is to love what you do - Steve Jobs',
            'Innovation distinguishes between a leader and a follower - Steve Jobs',
            'Success is not final, failure is not fatal - Winston Churchill',
            'The future belongs to those who believe in the beauty of their dreams - Eleanor Roosevelt'
        ];
        return quotes[Math.floor(Math.random() * quotes.length)];
    }

    replaceVariables(template, variables) {
        let content = template;
        Object.entries(variables).forEach(([key, value]) => {
            content = content.replace(new RegExp(`{${key}}`, 'g'), value);
        });
        return content;
    }

    optimizeForPlatform(content, platform, tone) {
        const platformConfig = this.platformOptimizations[platform.toLowerCase()];
        if (!platformConfig) return content;

        // Trim content if too long
        if (content.length > platformConfig.maxLength) {
            content = content.substring(0, platformConfig.maxLength - 3) + '...';
        }

        // Adjust tone based on platform
        switch (platformConfig.tone) {
            case 'professional':
                content = content.replace(/🚀|🔥|💯/g, '');
                break;
            case 'conversational':
                content = content.replace(/\. /g, '. ');
                break;
            case 'visual-first':
                content = content + '\n\n📸 Swipe for more!';
                break;
        }

        return content;
    }

    generateHashtags(topic, platform) {
        const platformConfig = this.platformOptimizations[platform.toLowerCase()];
        const maxHashtags = platformConfig?.hashtagCount || 5;

        // Get relevant hashtag sets
        let hashtagPool = [];
        if (topic) {
            Object.entries(this.hashtagSets).forEach(([category, hashtags]) => {
                if (topic.toLowerCase().includes(category) || category.includes(topic.toLowerCase())) {
                    hashtagPool = [...hashtagPool, ...hashtags];
                }
            });
        }

        // Add general hashtags if pool is empty
        if (hashtagPool.length === 0) {
            hashtagPool = this.hashtagSets.business;
        }

        // Select random hashtags
        const selectedHashtags = [];
        const shuffled = [...hashtagPool].sort(() => 0.5 - Math.random());
        
        for (let i = 0; i < Math.min(maxHashtags, shuffled.length); i++) {
            if (!selectedHashtags.includes(shuffled[i])) {
                selectedHashtags.push(shuffled[i]);
            }
        }

        return selectedHashtags;
    }

    addEmojis(content, type) {
        const emojiMap = {
            promotional: ['🚀', '🔥', '💯', '✨', '🌟'],
            educational: ['📚', '💡', '🧠', '📖', '🎯'],
            engagement: ['👥', '💬', '🤝', '❤️', '👇'],
            inspirational: ['💪', '🌟', '🚀', '🏆', '💫']
        };

        const emojis = emojiMap[type] || emojiMap.promotional;
        const selectedEmoji = emojis[Math.floor(Math.random() * emojis.length)];

        // Add emoji at the beginning
        return selectedEmoji + ' ' + content;
    }

    calculateEngagementScore(content, platform) {
        let score = 50; // Base score

        // Length optimization
        const platformConfig = this.platformOptimizations[platform.toLowerCase()];
        if (platformConfig) {
            const optimalLength = platformConfig.maxLength * 0.7;
            if (content.length <= optimalLength) score += 10;
        }

        // Emoji presence
        if (content.match(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]/u)) {
            score += 15;
        }

        // Question presence (engagement)
        if (content.includes('?')) score += 10;

        // CTA presence
        if (content.toLowerCase().includes('click') || content.toLowerCase().includes('dm') || content.toLowerCase().includes('link')) {
            score += 10;
        }

        // Hashtag presence
        if (content.includes('#')) score += 5;

        return Math.min(100, score);
    }

    generateSuggestions(content, platform) {
        const suggestions = [];

        if (!content.includes('?')) {
            suggestions.push('Add a question to increase engagement');
        }

        if (!content.match(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]/u)) {
            suggestions.push('Consider adding emojis to make the post more visually appealing');
        }

        if (platform === 'instagram' && content.length < 500) {
            suggestions.push('Instagram allows longer captions - consider expanding your message');
        }

        if (platform === 'twitter' && content.length > 200) {
            suggestions.push('Consider creating a thread for better readability');
        }

        return suggestions;
    }

    async generateContentSeries(options) {
        const { count = 5, theme, platform } = options;
        const series = [];

        for (let i = 0; i < count; i++) {
            const postOptions = {
                ...options,
                type: ['promotional', 'educational', 'engagement', 'inspirational'][i % 4]
            };
            
            const content = await this.generateContent(postOptions);
            series.push({
                ...content,
                seriesIndex: i + 1,
                seriesTotal: count
            });
        }

        return series;
    }

    inferIndustry(topic) {
        const industryMap = {
            tech: 'technology',
            business: 'business',
            health: 'healthcare',
            fitness: 'fitness',
            food: 'food & beverage',
            travel: 'travel',
            fashion: 'fashion',
            education: 'education'
        };

        for (const [key, industry] of Object.entries(industryMap)) {
            if (topic.toLowerCase().includes(key)) {
                return industry;
            }
        }

        return 'business';
    }

    generateSteps(topic) {
        const stepTemplates = {
            productivity: '1. Plan your day 2. Prioritize tasks 3. Eliminate distractions 4. Take breaks 5. Review progress',
            marketing: '1. Define goals 2. Know your audience 3. Create content 4. Distribute widely 5. Measure results',
            default: '1. Set clear goals 2. Make a plan 3. Take action 4. Stay consistent 5. Celebrate wins'
        };

        return stepTemplates[topic] || stepTemplates.default;
    }

    generateStory() {
        const stories = [
            'Sarah increased her sales by 300% using our automation tools',
            'John built a 6-figure business in just 12 months',
            'Maria went from 100 to 10K followers in 6 months',
            'David automated his workflow and saved 20 hours per week'
        ];

        return stories[Math.floor(Math.random() * stories.length)];
    }

    generateMotivationalMessage() {
        const messages = [
            'Your dreams are waiting for you to take action',
            'Every expert was once a beginner',
            'Success is not about perfection, it\'s about progress',
            'The best time to start was yesterday, the second best time is now'
        ];

        return messages[Math.floor(Math.random() * messages.length)];
    }
}

module.exports = new AIContentGenerator();
