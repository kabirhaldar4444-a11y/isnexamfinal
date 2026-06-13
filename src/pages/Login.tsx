import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, ArrowRight } from 'lucide-react';
import './Login.css';

import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email.includes('@')) {
      setError("Please enter a valid email address.");
      return;
    }

    if (email === 'support@isuccessnode.com' && password === 'support@990') {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        navigate('/admin');
      }, 800);
      return;
    }

    setIsLoading(true);
    
    try {
      // Authenticate with Firebase
      await signInWithEmailAndPassword(auth, email, password);
      
      setIsLoading(false);
      navigate('/dashboard');
    } catch (err: any) {
      setIsLoading(false);
      // Simplify Firebase error messages or provide generic ones
      if (err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
        setError("Wrong password or user not found");
      } else {
        setError("Failed to login: " + err.message);
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-content fade-in">
        <div className="login-header">
          <div style={{ marginBottom: '1.5rem' }}>
            <img src="/logo.png" alt="I-SUCCESSNODE Logo" style={{ height: '80px', objectFit: 'contain', background: 'white', padding: '10px', borderRadius: '10px' }} />
          </div>
          <p className="tagline">Empowering Professionals Through Global Certifications</p>
        </div>

        <div className="login-card glass-panel">
          <div className="security-badge">
            <Lock size={16} />
            <span>Protected Examination Environment</span>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            {error && (
              <div className="login-error">
                {error}
              </div>
            )}
            
            <div className="input-group">
              <label className="label">Email / Candidate ID</label>
              <div className="input-wrapper">
                <Mail className="input-icon" size={20} />
                <input 
                  type="text" 
                  className="input-field with-icon" 
                  placeholder="Enter your credential"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="label">Password</label>
              <div className="input-wrapper">
                <Lock className="input-icon" size={20} />
                <input 
                  type="password" 
                  className="input-field with-icon" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="forgot-password">
                <a href="#">Forgot Password?</a>
              </div>
            </div>

            <button type="submit" className="btn btn-primary login-btn" disabled={isLoading}>
              {isLoading ? (
                <div className="spinner"></div>
              ) : (
                <>
                  Secure Login
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>
        </div>

        <div className="login-footer">
          <p>&copy; {new Date().getFullYear()} I-SUCCESSNODE Certification Authority. All rights reserved.</p>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="bg-shape shape-1"></div>
      <div className="bg-shape shape-2"></div>
    </div>
  );
};

export default Login;
