import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, User, LogOut, Calendar, ShieldCheck, LayoutDashboard } from 'lucide-react';

const Navbar = ({ user, logout }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-100 backdrop-blur-md bg-white/70 border-b border-slate-200/50 transition-all duration-300">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo Section */}
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center group">
                            <div className="bg-primary/10 p-2 rounded-lg group-hover:scale-110 transition-transform duration-300">
                                <Activity className="h-7 w-7 text-primary" />
                            </div>
                            <div className="ml-3 flex flex-col">
                                <span className="text-lg font-semibold tracking-tight text-slate-900 leading-tight">
                                    Smart<span className="text-primary font-semibold line-through decoration-primary/20">Clinic</span>
                                </span>
                                <span className="text-[10px] font-medium text-slate-400 uppercase tracking-widest leading-none">AI Health Platform</span>
                            </div>
                        </Link>
                    </div>

                    {/* Navigation Links */}
                    <div className="hidden lg:flex items-center space-x-1">
                        <NavLink to="/" label="Trang chủ" />
                        {user?.role === 'patient' && (
                            <>
                                <NavLink to="/patient/ai-diagnosis" label="Dự đoán AI" />
                                <NavLink to="/patient/booking" label="Đặt lịch ngay" />
                            </>
                        )}
                        {user?.role === 'doctor' && <NavLink to="/doctor" label="Lịch chờ khám" icon={<Calendar className="h-4 w-4" />} />}
                        {user?.role === 'admin' && <NavLink to="/admin" label="Quản trị hệ thống" icon={<ShieldCheck className="h-4 w-4" />} />}
                    </div>

                    {/* Action Section */}
                    <div className="flex items-center gap-6">
                        {user ? (
                            <div className="flex items-center gap-3 pl-6 border-l border-slate-100">
                                <Link
                                    to={user?.role === 'admin' ? '/admin' : user?.role === 'doctor' ? '/doctor' : '/patient'}
                                    className="flex items-center gap-3 p-1.5 pr-4 rounded-lg hover:bg-slate-50 transition-all group border border-transparent hover:border-slate-100"
                                >
                                    <div className="h-10 w-10 rounded-full bg-slate-900 flex items-center justify-center text-white font-semibold text-sm overflow-hidden group-hover:scale-105 transition-transform">
                                        {user?.full_name?.charAt(0) || 'U'}
                                    </div>
                                    <div className="hidden sm:block">
                                        <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{user?.role || 'user'}</p>
                                        <p className="text-sm font-semibold text-slate-800">{user?.full_name || 'Người dùng'}</p>
                                    </div>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                    title="Đăng xuất"
                                >
                                    <LogOut className="h-5 w-5" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link to="/login" className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
                                    Đăng nhập
                                </Link>
                                <Link
                                    to="/register"
                                    className="bg-slate-900 text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-primary transition-all"
                                >
                                    Bắt đầu ngay
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

const NavLink = ({ to, label, icon }) => (
    <Link
        to={to}
        className="px-5 py-2 text-sm font-semibold text-slate-500 hover:text-primary relative group flex items-center gap-2"
    >
        {icon}
        <span>{label}</span>
        <span className="absolute bottom-0 left-5 right-5 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
    </Link>
);

export default Navbar;
