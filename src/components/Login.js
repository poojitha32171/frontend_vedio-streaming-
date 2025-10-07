import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Simple validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    // Mock authentication - in real app, this would be an API call
    if (formData.email === 'user@streamhub.com' && formData.password === 'password') {
      onLogin({
        email: formData.email,
        name: 'John Doe',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
      });
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <div className="logo">
            <i className="fas fa-play-circle"></i>
            <h1>StreamHub</h1>
          </div>
          <p>Your Ultimate Video Streaming Experience</p>
        </div>
        
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" className="login-btn">
            <i className="fas fa-sign-in-alt"></i>
            Sign In
          </button>
          
          <div className="login-options">
            <a href="#" className="forgot-password">Forgot Password?</a>
            <a href="#" className="signup-link">Don't have an account? Sign Up</a>
          </div>
        </form>
        
        <div className="demo-credentials">
          <p>Demo Credentials:</p>
          <p>Email: user@streamhub.com</p>
          <p>Password: password</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
