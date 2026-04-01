import React, { useState } from 'react';
import './Auth.css';
import { useNavigate } from "react-router-dom";

const EmailIcon = () => (
  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const PasswordIcon = () => (
  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const UserIcon = () => (
  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const EyeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

export default function Auth() {
  const [activeTab, setActiveTab] = useState('login');
  
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [loginErrors, setLoginErrors] = useState({});
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  const [signupData, setSignupData] = useState({ name: '', email: '', password: '', confirm: '' });
  const [signupErrors, setSignupErrors] = useState({});
  const [isSignupLoading, setIsSignupLoading] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleTabSwitch = (tab) => {
    setActiveTab(tab);
    setLoginErrors({});
    setSignupErrors({});
    setLoginData({ email: '', password: '' });
    setSignupData({ name: '', email: '', password: '', confirm: '' });
  };

  const onLoginSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    
    if (!validateEmail(loginData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (loginData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    if (Object.keys(errors).length > 0) {
      setLoginErrors(errors);
      return;
    }

    setIsLoginLoading(true);
    const res = await fetch("http://localhost:5000/api/auth/login", 
      {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          email: loginData.email,
          password: loginData.password
        }),
      }
    );

    const data = await res.json();
    setIsLoginLoading(false);

    if (res.status === 200) {
      localStorage.setItem("token", data.token);
      navigate("/dashboard");
    } else {
      alert("Wrong credintials!");
    }

  };

  const onSignupSubmit = async (e) => {
    e.preventDefault();
    const errors = {};

    if (signupData.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }
    if (!validateEmail(signupData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (signupData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    if (signupData.password !== signupData.confirm || signupData.confirm === '') {
      errors.confirm = 'Passwords do not match';
    }

    if (Object.keys(errors).length > 0) {
      setSignupErrors(errors);
      return;
    }

    setIsSignupLoading(true);
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: signupData.name,
        email: signupData.email,
        password: signupData.password
      })
    });

    const data = await res.json();
    setIsSignupLoading(false);

    if (res.status === 200) {
      localStorage.setItem("token", data.token);
      navigate("/dashboard");
    } else {
      alert("Signup failed");
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <div className="card-header">
          <button 
            className={`tab ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => handleTabSwitch('login')}
          >
            Login
          </button>
          <button 
            className={`tab ${activeTab === 'signup' ? 'active' : ''}`}
            onClick={() => handleTabSwitch('signup')}
          >
            Sign Up
          </button>
          <div 
            className="tab-indicator" 
            style={{ transform: activeTab === 'login' ? 'translateX(0)' : 'translateX(100%)' }}
          />
        </div>
        
        <div className="card-body">
          <div 
            className="form-slider"
            style={{ transform: activeTab === 'login' ? 'translateX(0)' : 'translateX(-50%)' }}
          >
            
            <form className="auth-form" onSubmit={onLoginSubmit} noValidate>
              <div className={`input-group ${loginErrors.email ? 'invalid' : ''}`}>
                <EmailIcon />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  value={loginData.email}
                  onChange={(e) => {
                    setLoginData({...loginData, email: e.target.value});
                    setLoginErrors({...loginErrors, email: null});
                  }}
                  required 
                />
                <div className="error-text">{loginErrors.email}</div>
              </div>
              
              <div className={`input-group ${loginErrors.password ? 'invalid' : ''}`}>
                <PasswordIcon />
                <input 
                  type={showLoginPassword ? "text" : "password"} 
                  placeholder="Password" 
                  value={loginData.password}
                  onChange={(e) => {
                    setLoginData({...loginData, password: e.target.value});
                    setLoginErrors({...loginErrors, password: null});
                  }}
                  required 
                />
                <button 
                  type="button" 
                  className="password-toggle"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                >
                  {showLoginPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
                <div className="error-text">{loginErrors.password}</div>
              </div>

              <div className="form-options">
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="#" className="forgot-link">Forgot Password?</a>
              </div>

              <button type="submit" className="primary-btn" disabled={isLoginLoading}>
                {isLoginLoading ? <div className="spinner" /> : <span>Login</span>}
              </button>
            </form>

            <form className="auth-form" onSubmit={onSignupSubmit} noValidate>
              <div className={`input-group ${signupErrors.name ? 'invalid' : ''}`}>
                <UserIcon />
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  value={signupData.name}
                  onChange={(e) => {
                    setSignupData({...signupData, name: e.target.value});
                    setSignupErrors({...signupErrors, name: null});
                  }}
                  required 
                />
                <div className="error-text">{signupErrors.name}</div>
              </div>

              <div className={`input-group ${signupErrors.email ? 'invalid' : ''}`}>
                <EmailIcon />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  value={signupData.email}
                  onChange={(e) => {
                    setSignupData({...signupData, email: e.target.value});
                    setSignupErrors({...signupErrors, email: null});
                  }}
                  required 
                />
                <div className="error-text">{signupErrors.email}</div>
              </div>

              <div className={`input-group ${signupErrors.password ? 'invalid' : ''}`}>
                <PasswordIcon />
                <input 
                  type={showSignupPassword ? "text" : "password"} 
                  placeholder="Password" 
                  value={signupData.password}
                  onChange={(e) => {
                    setSignupData({...signupData, password: e.target.value});
                    setSignupErrors({...signupErrors, password: null});
                  }}
                  required 
                />
                <button 
                  type="button" 
                  className="password-toggle"
                  onClick={() => setShowSignupPassword(!showSignupPassword)}
                >
                  {showSignupPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
                <div className="error-text">{signupErrors.password}</div>
              </div>

              <div className={`input-group ${signupErrors.confirm ? 'invalid' : ''}`}>
                <PasswordIcon />
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  placeholder="Confirm Password" 
                  value={signupData.confirm}
                  onChange={(e) => {
                    setSignupData({...signupData, confirm: e.target.value});
                    setSignupErrors({...signupErrors, confirm: null});
                  }}
                  required 
                />
                <button 
                  type="button" 
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
                <div className="error-text">{signupErrors.confirm}</div>
              </div>

              <button type="submit" className="primary-btn" disabled={isSignupLoading}>
                {isSignupLoading ? <div className="spinner" /> : <span>Create Account</span>}
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}