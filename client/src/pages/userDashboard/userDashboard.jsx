import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './userDashboard.css';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]); // Store orders data
  const [loading, setLoading] = useState(true); // To handle loading state
  const [searchQuery, setSearchQuery] = useState(''); // State for search input
  const username = localStorage.getItem("username");

  // Fetch orders from the backend
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/orders'); // Make sure to use the correct API URL
        setOrders(response.data); // Set the fetched orders to the state
        setLoading(false); // Set loading to false after data is fetched
      } catch (error) {
        console.error('Error fetching orders:', error);
        setLoading(false);
      }
    };

    fetchOrders(); // Call fetch function
  }, []); // Empty dependency array means it will run once when the component is mounted

  // Filter orders based on the item name inside the order
  const filteredOrders = orders.filter((order) =>
    order.items.some((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) // Match item name
    )
  );

  if (loading) {
    return <p>Loading orders...</p>; // Show loading message while data is being fetched
  }

  return (
    <div className="userDashboard-con">
      <div className="left">
        <div className="heading">
          <h2>Welcome, {username}</h2>
        </div>
      </div>

      <div className='right'>
        <div className="heading">
          <h2>Your Orders</h2>
        </div>

        {/* Search Bar */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by Item Name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-btn" onClick={() => setSearchQuery("")}>
              ✖
            </button>
          )}
        </div>

        {filteredOrders.length === 0 ? (
          <p>No orders found matching your search.</p> // Display message when no orders match the search
        ) : (
          <ul className='order-history'>
            {filteredOrders.map((order) => (
              <li className='order-item' key={order._id}>
                <p><strong>Order ID:</strong> {order.orderId}</p>
                <p><strong>Status:</strong> {order.status}</p>
                <p><strong>Ordered On:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>

                <ul>
                  {order.items.map((item) => (
                    <li key={item._id}>
                      <p><strong>Item:</strong> {item.name}</p>
                      <p><strong>Price:</strong> ₹{item.price}</p>
                      <p><strong>Quantity:</strong> {item.quantity}</p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
