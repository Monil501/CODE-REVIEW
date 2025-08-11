const aiService = require('../services/ai.service');

module.exports.getReview = async (req, res) => {
    const { code } = req.body;

    if (!code) {
        return res.status(400).json({ error: 'Code is required' });
    }

    if (typeof code !== 'string') {
        return res.status(400).json({ error: 'Code must be a string' });
    }

    if (code.trim().length === 0) {
        return res.status(400).json({ error: 'Code cannot be empty' });
    }

    try {
        console.log('Received code for review:', code.substring(0, 100) + '...');
        
        const response = await aiService(code);
        
        if (!response || typeof response !== 'string') {
            return res.status(500).json({ error: 'Invalid response from AI service' });
        }

        console.log('AI response length:', response.length);
        console.log('AI response preview:', response.substring(0, 200) + '...');
        
        // Set proper headers for markdown content
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.send(response);
    } catch (error) {
        console.error('Error generating review:', error);
        res.status(500).json({ 
            error: 'Error generating review',
            details: error.message 
        });
    }
};
