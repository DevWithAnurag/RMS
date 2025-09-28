import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './style.css'
const WebMasterDashboard = () => {
  const [menus, setMenus] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loadingMenus, setLoadingMenus] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [error, setError] = useState(null);
  const [categoryList, setCategoryList] = useState([]);
  const [newCategory, setNewCategory] = useState('');
  const token = localStorage.getItem('adminToken');
  const [totalUsersCount, setTotalUsersCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);

  useEffect(() => {

    const fetchCategories = async () => {
      try {
        const res = await axios.get('/api/webmaster/categories', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCategoryList(res.data);
      } catch (err) {
        console.error(err);
        setError('Failed to load categories');
      }
    }


    const fetchTotalUsersCount = async () => {
      try {
        const token = localStorage.getItem('adminToken'); // or from wherever you're storing the token
        const res = await axios.get('http://localhost:5000/api/webmaster/total-users-count', {
          headers: {
            Authorization: `Bearer ${token}` // Include the token in the request headers
          }
        });

        setTotalUsersCount(res.data.count); // Set the total users count
        console.log(res.data.count)
      } catch (err) {
        console.error(err);
        setError('Failed to load total users count');
      }
    };
    const fetchOrderCount = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/webmaster/orders-count', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setOrderCount(res.data.count); // Set order count
      } catch (err) {
        console.error(err);
      }
    };

    fetchTotalUsersCount();
    fetchOrderCount();
    // fetchMenus();
    // fetchOrders();
    fetchCategories();
  }, [token]);

  // Add new category handler
  const handleAddCategory = async (categoryName) => {
    alert("Category Added !")
    try {
      const response = await axios.post(
        'http://localhost:5000/api/webmaster/categories/add',
        { name: categoryName },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log('Category added:', response.data);
      // Optionally, you can refresh the list of categories after adding one
    } catch (error) {
      console.error("Error adding category:", error.response?.data || error);
    }
  };
  if (error) return <p className="error">{error}</p>;

  return (

    <div className="wmdashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Web Master Dashboard</h2>
        <ul>
          <li>Manage Female Householders</li>
          <li>Manage Consumers</li>
          <li>Control Products & Services</li>
          <li>View Orders</li>
          <li>Generate Reports</li>
          <li>Platform Analytics</li>
        </ul>
      </div>

      {/* Dashboard Content */}
      <div className="content">
        <h1>Welcome to Web Master Dashboard</h1>
        <div className="card">
          <h2>Total Female Householders</h2>
          <p>1 Registered Users</p>
        </div>
        <div className="card">
          <h2>Total Consumers</h2>
          <p>{totalUsersCount} Active Users</p>
        </div>
        <div className="card">
          <h2>Products & Services</h2>
          <p>{orderCount} Orders</p> {/* Display order count here */}
        </div>

      </div>

      {/* <div className="add-options">

         <div className="heading">

         <h2>Add New Category</h2>
         </div>

       <form onSubmit={handleAddCategory}>
           <input
           type="text"
             placeholder="Enter category name"
             value={newCategory}
             onChange={(e) => setNewCategory(e.target.value)}
             required
           />
           <button type="submit">Add Category</button>
         </form>
      </div> */}

    </div>
  );
};

export default WebMasterDashboard;
