import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ExamPortal from './pages/ExamPortal';
import Results from './pages/Results';
import Certificate from './pages/Certificate';
import VerifyCertificate from './pages/VerifyCertificate';
import AdminDashboard from './pages/AdminDashboard';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      
      {/* Protected Routes */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/exam" element={<ExamPortal />} />
        <Route path="/results" element={<Results />} />
        <Route path="/certificate" element={<Certificate />} />
        <Route path="/verify" element={<VerifyCertificate />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
