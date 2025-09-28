import express from "express";
import {
  addMenuItem,
  getMenuItems,
  deleteMenuItem,
} from "../controllers/menuController.js";
import authMiddleware from "../middleware/authMiddleware.js"; // Protect admin route if needed
import { addReview } from "../controllers/menuController.js";
import { updateMenuQty } from "../controllers/menuController.js"; // Import update function
const router = express.Router();

// Admin route to add menu item
router.post("/add", addMenuItem);

// Admin: delete a menu item (protected)
router.delete("/:id", deleteMenuItem);

// Public route to get menu items
router.get("/", getMenuItems);
router.post("/:id/review", addReview);
router.get("/all", async (req, res) => {
  try {
    const items = await Menu.find();
    res.status(200).json(items);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching menu items", error: err.message });
  }
});
router.put("/:id", authMiddleware, updateMenuQty);

export default router;
