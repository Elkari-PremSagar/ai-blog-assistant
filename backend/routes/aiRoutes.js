const express = require("express");
const router = express.Router();

console.log("✅ AI Routes Loaded");

router.post("/generate", async (req, res) => {
  try {
    const { message } = req.body;
    const msg = message.toLowerCase();

    let reply = "";

    // Greetings
    if (msg.includes("hello") || msg.includes("hi")) {
      reply = "👋 Hello! I’m your AI assistant. Ask me anything!";
    }

    // Blog generator
    else if (msg.includes("blog")) {
      reply = `
📝 Blog Idea Generated

Title: ${message} - Complete Guide

Outline:
1. Introduction
2. Why it matters
3. Key Concepts
4. Practical Examples
5. Conclusion

✅ Perfect topic for beginners and professionals.
`;
    }

    // React
    else if (msg.includes("react")) {
      reply =
        "⚛️ React is a JavaScript library used to build fast UI using reusable components and virtual DOM.";
    }

    // AI explanation
    else if (msg.includes("ai")) {
      reply =
        "🤖 Artificial Intelligence enables machines to learn, reason, and solve problems like humans.";
    }

    // Coding
    else if (msg.includes("code")) {
      reply =
        "💻 Coding is the process of writing instructions for computers using programming languages like JavaScript, Python, or Java.";
    }

    // Default smart reply
    else {
      reply = `🤖 Smart AI Response:

I understand you're asking about "${message}".

Try asking:
• Blog ideas
• React concepts
• AI explanation
• Coding help`;
    }

    res.json({ reply });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI generation failed" });
  }
});

router.get("/test", (req, res) => {
  res.send("AI route working");
});

module.exports = router;