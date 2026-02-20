const express = require('express');
const mongoose = require('mongoose');
const recommendationEngine = require('./recommendation');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

// Mock DB Connection
mongoose.connect('mongodb://localhost:27017/commerce-ai', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected"))
    .catch(err => console.log("DB Connection Error (Mock):", err.message));

app.get('/api/products/recommend/:userId', async (req, res) => {
    const { userId } = req.params;
    try {
        const recommendations = await recommendationEngine.getRecommendations(userId);
        res.json({ userId, recommendations });
    } catch (error) {
        res.status(500).json({ error: "Failed to generate recommendations" });
    }
});

app.listen(PORT, () => {
    console.log(`CommerceAI Backend running on port ${PORT}`);
});
