// src/pages/user/UserOrderHistory.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';

const UserOrderHistory = ({ userId }) => {
  const [orders, setOrders] = useState([]);
 
  useEffect(() => {
    // const fetchOrders = async () => {
    //   try {
    //     const res = await axios.get(`http://localhost:5000/api/orders/user/${userId}`);
    //     setOrders(res.data);
    //   } catch (err) {
    //     console.error("Failed to fetch orders", err);
    //   }
    // };
    // fetchOrders();
  }, [userId]);

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Your Order History</h2>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <ul className="space-y-4">
          {orders.map(order => (
            <li key={order._id} className="p-4 border rounded-lg shadow-sm">
              <p><strong>Order ID:</strong> {order._id}</p>
              <p><strong>Items:</strong> {order.items.map(i => `${i.name} x${i.quantity}`).join(', ')}</p>
              <p><strong>Total:</strong> ₹{order.totalPrice}</p>
              <p><strong>Status:</strong> {order.status}</p>
              <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserOrderHistory;
