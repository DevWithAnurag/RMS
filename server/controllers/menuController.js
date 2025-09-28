import Menu from "../models/Menu.js";

// Admin adds a menu item
export const addMenuItem = async (req, res) => {
  const { name, price, readyTime, image, qty, category, description } =
    req.body; // ← replaced category with qty
  try {
    const newMenuItem = new Menu({
      name,
      price,
      readyTime,
      image,
      qty,
      category,
      description,
    });
    const savedItem = await newMenuItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    console.error("Error adding menu item:", error);
    res.status(400).json({ message: error.message });
  }
};

// Get all menu items (for user end)
export const getMenuItems = async (req, res) => {
  try {
    const items = await Menu.find({});
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a menu item by ID (Admin only)
export const deleteMenuItem = async (req, res) => {
  try {
    const deletedItem = await Menu.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ message: "Menu item not found" });
    }
    res.status(200).json({ message: "Menu item deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};

// Add a review to a menu item
export const addReview = async (req, res) => {
  const { rating, comment, user } = req.body;
  const menuId = req.params.id;

  try {
    const menuItem = await Menu.findById(menuId);
    if (!menuItem) {
      return res.status(404).json({ message: "Menu item not found" });
    }

    const review = {
      user,
      rating: Number(rating),
      comment,
    };

    menuItem.reviews.push(review);
    await menuItem.save();

    res.status(201).json({ message: "Review added", review });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateMenuQty = async (req, res) => {
  try {
    const updatedMenu = await Menu.findByIdAndUpdate(
      req.params.id,
      { qty: req.body.qty },
      { new: true }
    );
    res.json(updatedMenu);
  } catch (err) {
    res.status(500).json({ message: "Failed to update qty" });
  }
};
