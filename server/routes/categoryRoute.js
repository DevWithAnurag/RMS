import express from "express";

const router = express.Router();

import Category from "../models/Category.js";
// GET all categories
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find({});
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: "Error fetching categories" });
  }
});

// POST add new category (for Web Master)
router.post("/add", async (req, res) => {
  try {
    const { name } = req.body;
    const existing = await Category.findOne({ name });

    if (existing) return res.status(400).json({ message: "Category already exists" });

    const category = new Category({ name });
    await category.save();
    res.status(201).json({ message: "Category added", category });
  } catch (err) {
    res.status(500).json({ message: "Error adding category" });
  }
});

router.get('/all', async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json(categories);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch categories' });
  }
});

router.get('/categories', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch categories' });
  }
});
export default router;
