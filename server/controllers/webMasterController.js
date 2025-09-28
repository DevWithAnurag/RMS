import Menu  from '../models/Menu.js';
import Order from '../models/Order.js';

export const getAllMenus = async (req, res) => {
  try {
    const menus = await menus.find()
      .populate('admin', 'name email');       // who added each menu
    res.json(menus);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await orders.find()
      .populate('users', 'name email')         // who placed each order
      .populate('items.menu', 'name price');   // what items were ordered
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
