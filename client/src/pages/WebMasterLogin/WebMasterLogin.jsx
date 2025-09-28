import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './webMasterlogin.css'
const WebMasterLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axios.post(
        'http://localhost:5000/api/webmaster/login',
        { email, password }
      );

      // 1) Extract token correctly
      const token = res.data.token;

      // 2) Persist under the same key your dashboard expects
      localStorage.setItem('adminToken', token);

      // 3) Tell axios to send it on every request
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      // 4) Redirect
      navigate('/webmaster/dashboard');
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
        'Login failed. Check your credentials.'
      );
    }
  };

  return (
    <div className='webMasterLogin'>
      <h2>WebMaster Login</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label>Email</label><br />
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>Password</label><br />
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>
        <button className='webMaster-btn' type="submit" style={{ padding: '0.5rem 1rem' }}>
          Log In
        </button>
      </form>
    </div>
  );
};

export default WebMasterLogin;
