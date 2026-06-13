import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { BookOpen, LayoutDashboard, Award, ShieldCheck, LogOut, User } from 'lucide-react';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, query, where, getDocs } from 'firebase/firestore';
import './Layout.css';

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [userName, setUserName] = useState('');
  const [userId, setUserId] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUserId(`CAND-${user.uid.substring(0, 6).toUpperCase()}`);
        const q = query(collection(db, 'users'), where('uid', '==', user.uid));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          setUserName(querySnapshot.docs[0].data().name);
        } else {
          setUserName('Candidate');
        }
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    auth.signOut().then(() => {
      navigate('/');
    });
  };

  return (
    <div className="layout-container">
      <aside className="sidebar glass-panel">
        <div className="logo-container">
          <img src="/logo.png" alt="I-SUCCESSNODE Logo" style={{ height: '40px', objectFit: 'contain' }} />
        </div>

        <nav className="nav-menu">
          {location.pathname === '/admin' ? (
            <Link to="/admin" className="nav-item active">
              <LayoutDashboard size={20} />
              <span>Admin Dashboard</span>
            </Link>
          ) : (
            <>
              <Link to="/dashboard" className={`nav-item ${location.pathname === '/dashboard' ? 'active' : ''}`}>
                <LayoutDashboard size={20} />
                <span>Dashboard</span>
              </Link>
              <Link to="/results" className={`nav-item ${location.pathname === '/results' ? 'active' : ''}`}>
                <Award size={20} />
                <span>Results</span>
              </Link>
            </>
          )}
        </nav>

        <div className="user-profile">
          <div className="avatar">
            <User size={24} color="#64748b" />
          </div>
          <div className="user-info">
            {location.pathname === '/admin' ? (
              <>
                <p className="user-name">System Admin</p>
                <p className="user-id">ADMIN-001</p>
              </>
            ) : (
              <>
                <p className="user-name">{userName || 'Candidate'}</p>
                <p className="user-id">{userId || 'ID: Pending'}</p>
              </>
            )}
          </div>
          <button className="logout-btn" onClick={handleLogout} title="Logout">
            <LogOut size={20} />
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="top-header">
          <h1>{
            location.pathname === '/dashboard' ? 'Candidate Dashboard' :
            location.pathname === '/exam' ? 'Examination Portal' :
            location.pathname === '/results' ? 'Examination Results' :
            location.pathname === '/certificate' ? 'Digital Certificate' :
            location.pathname === '/verify' ? 'Certificate Verification' :
            location.pathname === '/admin' ? 'Administration' : 'Portal'
          }</h1>
        </header>
        <div className="content-area slide-up">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
