// categoriesController.js
import Category from '../models/Category.js';

export const addCategory = async (req, res) => {
  const { name } = req.body;

  try {
    const newCategory = new Category({ name });
    await newCategory.save();
    res.status(201).json(newCategory);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add category' });
  }
};

// categories.js (routes)
import express from 'express';
import { addCategory } from '../controllers/categoriesController.js';

const router = express.Router();

router.post('/add', addCategory);

export default router;
