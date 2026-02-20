const getRecommendations = async (userId) => {
    console.log(`Generating AI recommendations for user ${userId}...`);

    // Simulate OpenAI API call latency
    await new Promise(resolve => setTimeout(resolve, 100));

    // Mock AI-generated personalized products
    return [
        { productId: "p-101", name: "AI Wireless Headphones", score: 0.98 },
        { productId: "p-204", name: "Smart Home Hub", score: 0.95 },
        { productId: "p-305", name: "Ergonomic Keybaord", score: 0.89 }
    ];
};

module.exports = { getRecommendations };
