
import express from "express";
import { generateAIResponse } from "../controllers/aiController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.post("/chat", authMiddleware, async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      res.status(400).json({
        success: false,
        message: "Please enter a valid message",
      });
      return;
    }

    // Dashboard analytics data
    const dashboardData = {
      totalRevenue: 52450,
      totalUsers: 2450,
      growthRate: 24.8,
    };

    // Give dashboard context to Gemini
    const prompt = `
You are InsightAI, an AI business analytics assistant.

Here is the user's current dashboard data:

Total Revenue: $${dashboardData.totalRevenue}
Total Users: ${dashboardData.totalUsers}
Growth Rate: ${dashboardData.growthRate}%

Use these metrics to answer the user's questions.
Explain the numbers clearly and provide useful business suggestions.
Do not invent additional analytics or claim access to other data.

User Question:
${message}
`;

    const reply = await generateAIResponse(prompt);

    res.status(200).json({
      success: true,
      reply,
      dashboardData,
    });
  } catch (error) {
    console.error("AI Chat Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate AI response",
    });
  }
});

export default router;
