const express = require("express");
const cors = require("cors");
const axios = require("axios");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Get available models
app.get("/api/models", async (req, res) => {
  try {
    const response = await axios.get("https://image.pollinations.ai/models");
    res.json(response.data);
  } catch (error) {
    console.error("Error fetching models:", error);
    res.status(500).json({ error: "Failed to fetch models" });
  }
});

// Generate image
app.get("/api/image", async (req, res) => {
  try {
    const { prompt, width = 1920, height = 1080, model = "flux" } = req.query;
    let { seed } = req.query;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    // Generate random seed if not provided
    if (!seed) {
      seed = Math.floor(Math.random() * 1000000);
    }

    const params = new URLSearchParams({
      width,
      height,
      nologo: "true",
      private: "true",
      seed,
      enhance: "false",
      model,
    });

    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?${params}`;

    const response = await axios.get(imageUrl, {
      responseType: "arraybuffer",
      timeout: 30000,
    });

    res.set({
      "Content-Type": "image/jpeg",
      "Content-Length": response.data.length,
      "X-Image-Seed": seed, // Send seed in header
      "X-Image-Prompt": encodeURIComponent(prompt),
      "X-Image-Model": model,
      "X-Image-Dimensions": `${width}x${height}`,
    });

    res.send(response.data);
  } catch (error) {
    console.error("Error generating image:", error);
    res.status(500).json({ error: "Failed to generate image" });
  }
});

// Generate text
app.get("/api/text/:prompt", async (req, res) => {
  try {
    const { prompt } = req.params;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const response = await axios.get(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`, {
      timeout: 30000,
    });

    res.json({ text: response.data });
  } catch (error) {
    console.error("Error generating text:", error);
    res.status(500).json({ error: "Failed to generate text" });
  }
});

// Serve main page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// For Vercel deployment
module.exports = app;

// For local development
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
