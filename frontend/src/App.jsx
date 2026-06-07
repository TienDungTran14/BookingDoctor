import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AIDiagnosis from './pages/AIDiagnosis';
import Booking from './pages/Booking';
import PatientProfile from './pages/PatientProfile';
import axios from 'axios';

// Ngrok & API Configuration
axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL || '';
axios.defaults.headers.common['ngrok-skip-browser-warning'] = 'true';

function AppContent({ user, login, logout }) {
    const location = useLocation();
    const isDashboard = location.pathname.startsWith('/admin') || location.pathname.startsWith('/doctor');

    const ProtectedRoute = ({ children, allowedRoles }) => {
        if (!user) return <Navigate to="/login" />;
        if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" />;
        return children;
    };

    return (
        <div className="grow bg-slate-50 relative">
            {!isDashboard && <Navbar user={user} logout={logout} />}
            <main className={`grow ${!isDashboard ? 'pt-20' : ''}`}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login login={login} />} />
                    <Route path="/register" element={<Register />} />

                    {/* Patient Routes */}
                    <Route path="/patient/*" element={
                        <ProtectedRoute allowedRoles={['patient']}>
                            <Routes>
                                <Route index element={<PatientDashboard />} />
                                <Route path="ai-diagnosis" element={<AIDiagnosis />} />
                                <Route path="booking" element={<Booking />} />
                                <Route path="profile" element={<PatientProfile />} />
                            </Routes>
                        </ProtectedRoute>
                    } />

                    {/* Doctor Routes */}
                    <Route path="/doctor/*" element={
                        <ProtectedRoute allowedRoles={['doctor']}>
                            <Routes>
                                <Route index element={<DoctorDashboard logout={logout} />} />
                            </Routes>
                        </ProtectedRoute>
                    } />

                    {/* Admin Routes */}
                    <Route path="/admin/*" element={
                        <ProtectedRoute allowedRoles={['admin']}>
                            <Routes>
                                <Route index element={<AdminDashboard logout={logout} />} />
                            </Routes>
                        </ProtectedRoute>
                    } />
                </Routes>
            </main>
            {!isDashboard && (
                <footer className="bg-white border-t py-6 text-center text-slate-500 text-sm">
                    © 2026 Smart Clinic - Giải pháp y tế thông minh.
                </footer>
            )}
        </div>
    );
}

function App() {
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

    const login = (userData) => {
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <Router>
            <AppContent user={user} login={login} logout={logout} />
        </Router>
    );
}

export default App;
