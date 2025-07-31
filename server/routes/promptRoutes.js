const express = require("express");
const router = express.Router();
const Prompt = require("../models/Prompt");

// Get all prompts
router.get("/", async (req, res) => {
  try {
    const prompts = await Prompt.find();
    res.json(prompts);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch prompts" });
  }
});

// Get a random prompt
router.get("/random", async (req, res) => {
  try {
    const count = await Prompt.countDocuments();
    const random = Math.floor(Math.random() * count);
    const prompt = await Prompt.findOne().skip(random);
    res.json(prompt);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch random prompt" });
  }
});

// Seed all prompts (one-time use)
router.post("/seed", async (req, res) => {
  try {
    await Prompt.deleteMany(); // Optional: wipe old
    await Prompt.insertMany(req.body);
    res.json({ message: "Prompts seeded successfully" });
  } catch (err) {
    res.status(500).json({ error: "Seeding failed" });
  }
});

module.exports = router;
// This file defines the routes for managing prompts in the application.