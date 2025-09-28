// server/routes/webMasterRoutes.js

import express from 'express';
import jwt    from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

import { getAllMenus, getAllOrders } from '../controllers/webMasterController.js';
import protectAdmin                  from '../middleware/authMiddleware.js';
import WebMaster                     from '../models/WebMaster.js';
import Users from '../models/User.js'
import Order from '../models/Order.js';
const router = express.Router();

// ── 1) PUBLIC: WebMaster Login ─────────────────────────────────────────────
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Find the admin by email
    const admin = await WebMaster.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // 2. Compare submitted password with hashed one
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // 3. Sign a JWT
    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // 4. Return token + basic info
    res.json({
      token,
      name:  admin.name,
      email: admin.email,
      role:  admin.role,
    });
  } catch (err) {
    console.error('WebMaster login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ── 2) PROTECTED: everything below requires a valid admin token ────────────
router.use(protectAdmin);

router.get('/menus',  getAllMenus);   // GET /api/webmaster/menus
router.get('/orders', getAllOrders);  // GET /api/webmaster/orders
router.post('/categories/add', async (req, res) => {
  try {
    const { name } = req.body;
    const newCategory = new Category({ name });
    await newCategory.save();
    res.json({ message: 'Category added successfully', category: newCategory });
  } catch (error) {
    res.status(500).json({ message: 'Error adding category', error });
  }
});

router.get('/categories', async (req, res) => {
  try {
    const categories = await Category.find();  // Ensure your category model is imported
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching categories', error });
  }
});

router.get('/total-users-count', async (req, res) => {
  try {
    const totalUsers = await Users.countDocuments(); // Count all users in the database
    res.json({ count: totalUsers });  // Respond with the total user count
  } catch (error) {
    console.error('Error fetching total users:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.get('/orders-count', async (req, res) => {
  try {
    const orderCount = await Order.countDocuments();
    res.json({ count: orderCount });
  } catch (error) {
    console.error('Error fetching order count:', error);
    res.status(500).json({ error: 'Failed to fetch order count' });
  }
});

export default router;
