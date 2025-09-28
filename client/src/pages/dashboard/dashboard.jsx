import React, { useEffect, useState } from 'react';
import AdminLogoutbtn from '../../components/AdminLogoutBtn/btn';
import './dashboard.css';
import axios from 'axios';

const Dashboard = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [orders, setOrders] = useState([]);

    const fetchMenuItems = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/menu");
            setMenuItems(res.data);
        } catch (error) {
            console.error("Failed to fetch menu items:", error);
        }
    };

    const fetchOrders = async () => {
        let username = localStorage.getItem("username");
        try {
            const res = await axios.get(`http://localhost:5000/api/order/all/${username}`);
            setOrders(res.data);
        } catch (error) {
            console.error("Failed to fetch orders:", error);
        }
    };

    // Function to delete an order
    const deleteMenuItem = async (orderId) => {
        try {
            await axios.delete(`http://localhost:5000/api/delete/${orderId}`);
            alert("Menu item deleted successfully!");
            fetchOrders(); // Refresh the menu list after deletion
        } catch (error) {
            console.error("Failed to delete menu item:", error);
        }
    };

    useEffect(() => {
        fetchMenuItems();
        fetchOrders();
    }, []);

    return (
        <div className="dashboard-container">
            <div className="content">
                <div className="left">
                    <div className="profile">
                        <img src="src/assets/admin-img.jpeg" alt="admin" width={"120px"} />
                        <p>Welcome, Admin</p>
                        <div className="logoutbtn"><AdminLogoutbtn /></div>
                    </div>
                    <div className="links">
                        <a href="/admin/add-menu">Click to enter your Menu</a>
                    </div>
                </div>

                <div className="right">
                    <div className="heading">
                        <h2>Your Menu</h2>
                    </div>
                    <div className="card">
                        {orders.length === 0 ? (
                            <p>No items found.</p>
                        ) : (
                            <ul className="menu-list ul" >
                                {orders.map(order => (
                                    <li className='li menu-item' key={order._id}  >
                                        <h3>Product Name :-{order.user}</h3>
                                        <h3>Order id :-{order.orderId}</h3>
                                        <p>Status: {order.status}</p>
                                        <div className="delete"><button onClick={() => deleteMenuItem(order._id)}>Order Complete!</button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Orders List Section */}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
