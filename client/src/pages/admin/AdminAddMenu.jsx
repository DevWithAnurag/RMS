import React, { useState, useEffect } from "react";
import axios from "axios";
import AdminMenuList from "./AdminMenuList";
import "./adminMenu.css";

const AdminAddMenu = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [readyTime, setReadyTime] = useState("");
  const [image, setImage] = useState("");
  const [qty, setQty] = useState(""); // ✅ New quantity state
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [menuItems, setMenuItems] = useState([]);
  const [editingItemId, setEditingItemId] = useState(null);
  const [newQty, setNewQty] = useState("");

  const fetchMenuItems = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/menu");
      setMenuItems(res.data);
    } catch (error) {
      console.error("Error fetching menu items:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("adminToken");
      const res = await axios.post(
        "http://localhost:5000/api/menu/add",
        {
          name,
          price: Number(price),
          readyTime: Number(readyTime),
          image,
          qty: Number(qty), // ✅ include qty
          description,
        },
        {
          headers: {
            Authorization: token,
            "Content-Type": "application/json",
          },
        }
      );
      fetchMenuItems();
      setMessage("Menu item added successfully!");
      setName("");
      setPrice("");
      setReadyTime("");
      setImage("");
      setQty(""); // ✅ reset qty
      setDescription("");
    } catch (error) {
      setMessage("Error adding menu item.");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        setMessage("No admin token found.");
        return;
      }

      await axios.delete(`http://localhost:5000/api/menu/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Menu item deleted successfully!");
      fetchMenuItems();
    } catch (error) {
      console.error("Error deleting menu item:", error.response?.data || error.message);
      setMessage("Error deleting menu item: " + (error.response?.data?.message || error.message));
    }
  };

  const updateQty = async (id) => {
    try {
      const token = localStorage.getItem("adminToken");
      const res = await axios.put(
        `http://localhost:5000/api/menu/${id}`,
        { qty: Number(newQty) },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setMessage("Qty updated successfully!");
      setEditingItemId(null);
      setNewQty("");
      fetchMenuItems();
    } catch (error) {
      console.error("Error updating qty:", error);
      setMessage("Error updating qty");
    }
  };

  return (
    <>
      <div className="add-menu">
        <h2>Add Menu Item</h2>
        {message && <p>{message}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name of the item"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <br />
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <br />
          <input
            type="number"
            placeholder="Quantity"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            required
          />
          <br />
          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
          />
          <br />
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <br />
          <button type="submit">Add Menu Item</button>
        </form>
      </div>

      <div className="show-Menu">
        <h2>Admin Menu List</h2>
        {message && <p>{message}</p>}
        <div className="card-container">
          {menuItems.map((item) => (
            <div key={item._id} className="card">
              <img
                src={item.image}
                alt={item.name}
                style={{ width: "100px", height: "100px", objectFit: "cover" }}
              />
              <div className="item-content">
                <h3>{item.name}</h3>
                <p>Description: {item.description}</p>
                <p>Price: Rs. {item.price}</p>
                <p>Available Qty: {item.qty}</p>
                {editingItemId === item._id ? (
                  <>
                    <input
                      type="number"
                      placeholder="New Qty"
                      value={newQty}
                      onChange={(e) => setNewQty(e.target.value)}
                    />
                    <button onClick={() => updateQty(item._id)}>Update</button>
                    <button onClick={() => setEditingItemId(null)}>Cancel</button>
                  </>
                ) : (
                  <button onClick={() => {
                    setEditingItemId(item._id);
                    setNewQty(item.qty);
                  }}>
                    Edit Qty
                  </button>
                )}

                {item.reviews && item.reviews.length > 0 ? (
                  <p>
                    ⭐ Average Rating:{" "}
                    {(
                      item.reviews.reduce((acc, curr) => acc + curr.rating, 0) /
                      item.reviews.length
                    ).toFixed(1)}{" "}
                    / 5 ({item.reviews.length} reviews)
                  </p>
                ) : (
                  <p>⭐ No reviews yet</p>
                )}
              </div>
              <div className="btn">
                <button onClick={() => handleDelete(item._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default AdminAddMenu;
