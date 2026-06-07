import React, { useState, useEffect } from 'react';
import {
    Users, FileText, Database, Settings, BarChart3, Plus, Search,
    Filter, CheckCircle2, UserPlus, Home, LayoutDashboard,
    Briefcase, Activity, Calendar, Menu, X, ChevronRight, LogOut, Trash2
} from 'lucide-react';
import axios from 'axios';
import MedicineMgmtModal from '../components/MedicineMgmtModal';
import DoctorMgmtModal from '../components/DoctorMgmtModal';
import DepartmentMgmtModal from '../components/DepartmentMgmtModal';
import { useNavigate } from 'react-router-dom';
import { formatDate } from '../utils/format';

const AdminDashboard = ({ logout }) => {
    const navigate = useNavigate();
    const [appointments, setAppointments] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [stats, setStats] = useState({ totalPatients: 0, pendingAppointments: 0, totalMedicineStock: 0, revenue: '0M' });
    const [showMedModal, setShowMedModal] = useState(false);
    const [showDocModal, setShowDocModal] = useState(false);
    const [showDeptModal, setShowDeptModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const token = localStorage.getItem('token');
            const [appRes, docRes, statsRes] = await Promise.all([
                axios.get('/api/appointments/all', { headers: { Authorization: `Bearer ${token}` } }),
                axios.get('/api/doctors?all=true', { headers: { Authorization: `Bearer ${token}` } }),
                axios.get('/api/stats/admin', { headers: { Authorization: `Bearer ${token}` } })
            ]);
            setAppointments(appRes.data);
            setDoctors(docRes.data);
            setStats(statsRes.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleAssign = async (appointmentId, doctorId) => {
        try {
            const token = localStorage.getItem('token');
            await axios.patch(`/api/appointments/${appointmentId}/assign`, { doctor_id: doctorId }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchData();
        } catch (err) {
            alert('Lỗi khi gán bác sĩ');
        }
    };

    const handleCancelAppointment = async (appointmentId) => {
        if (!window.confirm('Bạn có chắc chắn muốn hủy lịch hẹn này?')) return;
        try {
            const token = localStorage.getItem('token');
            await axios.patch(`/api/appointments/${appointmentId}/status`, { status: 'cancelled' }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert('Đã hủy lịch hẹn!');
            fetchData();
        } catch (err) {
            alert('Lỗi khi hủy lịch hẹn');
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-50/50 overflow-hidden">
            {/* Sidebar */}
            <div className="w-72 bg-slate-900 text-white flex flex-col fixed inset-y-0 z-50">
                <div className="p-8 border-b border-white/5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                            <Activity className="text-white h-6 w-6" />
                        </div>
                        <div>
                            <h2 className="font-bold text-lg tracking-tight">SMART<span className="text-primary italic">CLINIC</span></h2>
                            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest">Admin Control</p>
                        </div>
                    </div>
                </div>

                <nav className="grow p-6 space-y-2">
                    <NavItem
                        icon={<LayoutDashboard className="h-5 w-5" />}
                        label="Tổng quan"
                        active={activeTab === 'overview'}
                        onClick={() => setActiveTab('overview')}
                    />
                    <NavItem
                        icon={<Calendar className="h-5 w-5" />}
                        label="Điều phối lịch"
                        active={activeTab === 'appointments'}
                        onClick={() => setActiveTab('appointments')}
                        count={appointments.filter(a => a.status === 'pending').length}
                    />
                    <NavItem
                        icon={<Users className="h-5 w-5" />}
                        label="Quản lý Bác sĩ"
                        active={activeTab === 'doctors_mgmt'}
                        onClick={() => setActiveTab('doctors_mgmt')}
                    />
                    <NavItem
                        icon={<LayoutDashboard className="h-5 w-5" />}
                        label="Quản lý Khoa"
                        active={activeTab === 'departments_mgmt'}
                        onClick={() => setActiveTab('departments_mgmt')}
                    />
                    <NavItem
                        icon={<Database className="h-5 w-5" />}
                        label="Dược phẩm"
                        active={activeTab === 'medicine'}
                        onClick={() => setActiveTab('medicine')}
                    />
                </nav>

                <div className="p-6 border-t border-white/5">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 text-slate-400 hover:text-white transition-all font-bold text-sm w-full"
                    >
                        <LogOut className="h-5 w-5" />
                        Đăng xuất
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <main className="grow ml-72 p-4 overflow-y-auto min-h-screen">
                {/* Header */}
                <header className="flex justify-between items-center mb-4">
                    <div>
                        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Admin Dashboard</h1>
                        <p className="text-slate-500 font-medium mt-1 text-sm flex items-center gap-2">
                            Hệ thống đang hoạt động ổn định <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={() => setShowDocModal(true)}
                            className="bg-white text-slate-700 px-5 py-3 rounded-lg font-medium border border-slate-200 hover:bg-slate-50 transition-all flex items-center gap-2 text-sm"
                        >
                            <UserPlus className="h-4 w-4 text-primary" />
                            Thêm bác sĩ
                        </button>
                        <button className="p-3 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-primary transition-all">
                            <Settings className="h-5 w-5" />
                        </button>
                    </div>
                </header>

                {/* Content based on Active Tab */}
                {activeTab === 'overview' && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* Stats Grid */}
                        <div className="grid grid-cols-4 gap-8">
                            <AdminStatCard
                                label="Bệnh nhân"
                                value={stats.totalPatients}
                                icon={<Users className="text-blue-500" />}
                                color="blue"
                                trend="+12%"
                            />
                            <AdminStatCard
                                label="Lịch chờ"
                                value={stats.pendingAppointments}
                                icon={<Calendar className="text-amber-500" />}
                                color="amber"
                                trend="+5%"
                            />
                            <AdminStatCard
                                label="Doanh thu"
                                value={stats.revenue}
                                icon={<BarChart3 className="text-emerald-500" />}
                                color="emerald"
                                trend="+18%"
                            />
                            <AdminStatCard
                                label="Tồn kho"
                                value={stats.totalMedicineStock}
                                icon={<Database className="text-indigo-500" />}
                                color="indigo"
                                trend="-2%"
                            />
                        </div>

                        <div>
                            {/* Orchestration Preview */}
                            <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                                    <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wider">Điều phối bệnh nhân</h3>
                                    <button
                                        onClick={() => setActiveTab('appointments')}
                                        className="text-primary text-xs font-semibold hover:underline px-3 py-1 bg-primary/5 rounded-md"
                                    >
                                        Xem tất cả
                                    </button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-semibold tracking-widest">
                                            <tr>
                                                <th className="px-6 py-3">Bệnh nhân</th>
                                                <th className="px-6 py-3 text-center">Thời gian</th>
                                                <th className="px-6 py-3">Gán bác sĩ</th>
                                                <th className="px-6 py-3"></th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {appointments.filter(a => ['pending', 'confirmed'].includes(a.status)).slice(0, 5).map(app => (
                                                <tr key={app.id} className="hover:bg-slate-50/50 transition-all">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 h-8 bg-primary/10 rounded-md flex items-center justify-center font-semibold text-primary text-xs">
                                                                {app.patient_name[0]}
                                                            </div>
                                                            <div>
                                                                <p className="font-semibold text-slate-800 text-sm">{app.patient_name}</p>
                                                                <p className="text-[10px] text-slate-400 font-semibold uppercase">{app.department_name}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-center">
                                                        <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-1 rounded-md">{app.slot_time}</span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        {app.doctor_name ? (
                                                            <div className="flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 rounded-md border border-green-100 w-fit">
                                                                <span className="text-[10px] font-bold uppercase tracking-tight">BS. {app.doctor_name}</span>
                                                            </div>
                                                        ) : (
                                                            <select
                                                                className="w-full min-w-[160px] px-3 py-2 rounded-md border border-slate-200 text-xs font-medium outline-none bg-white hover:border-primary transition-all"
                                                                defaultValue=""
                                                                onChange={(e) => {
                                                                    if (e.target.value) handleAssign(app.id, e.target.value);
                                                                }}
                                                            >
                                                                <option value="" disabled>Chọn bác sĩ...</option>
                                                                {doctors.filter(d => d.department_id === app.department_id).map(d => (
                                                                    <option key={d.id} value={d.id}>{d.full_name}</option>
                                                                ))}
                                                            </select>
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                                                        <button
                                                            onClick={() => handleCancelAppointment(app.id)}
                                                            className="text-red-500 hover:bg-red-50 p-2 rounded-md transition-all"
                                                            title="Hủy lịch hẹn"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                            {appointments.filter(a => ['pending', 'confirmed'].includes(a.status)).length === 0 && (
                                                <tr>
                                                    <td colSpan="4" className="py-12 text-center text-slate-400 text-xs italic">Không có bệnh nhân chờ điều phối.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'appointments' && (
                    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                            <h3 className="text-lg font-semibold text-slate-800">Điều phối lịch khám</h3>
                            <div className="flex items-center gap-3">
                                <div className="flex items-center bg-white rounded-md px-3 py-2 border border-slate-200">
                                    <Search className="h-4 w-4 text-slate-400 mr-2" />
                                    <input type="text" placeholder="Tìm bệnh nhân..." className="bg-transparent text-xs font-medium outline-none text-slate-700 w-48" />
                                </div>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-semibold tracking-widest">
                                    <tr>
                                        <th className="px-8 py-4">Bệnh nhân</th>
                                        <th className="px-8 py-4">Thông tin đăng ký</th>
                                        <th className="px-8 py-4">Chuyên khoa</th>
                                        <th className="px-8 py-4">Gán bác sĩ</th>
                                        <th className="px-8 py-4">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {appointments.filter(a => ['pending', 'confirmed'].includes(a.status)).map(app => (
                                        <tr key={app.id} className="hover:bg-slate-50/50 transition-all">
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center font-semibold text-primary text-sm">
                                                        {app.patient_name[0]}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-slate-800 text-sm">{app.patient_name}</p>
                                                        <p className="text-[10px] text-slate-400 font-semibold tracking-tight">ID: #AP-{app.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="space-y-1">
                                                    <p className="text-xs font-semibold text-slate-600">{formatDate(app.appointment_date)}</p>
                                                    <p className="text-[10px] text-slate-400 font-medium">{app.slot_time}</p>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-md uppercase tracking-wider">{app.department_name}</span>
                                            </td>
                                            <td className="px-8 py-5">
                                                {app.doctor_name ? (
                                                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-md border border-green-100 w-fit">
                                                        <span className="text-[11px] font-bold uppercase tracking-tight">BS. {app.doctor_name}</span>
                                                    </div>
                                                ) : (
                                                    <select
                                                        className="w-48 px-3 py-2.5 rounded-md border border-slate-200 text-xs font-medium outline-none bg-white hover:border-primary transition-all"
                                                        defaultValue=""
                                                        onChange={(e) => {
                                                            if (e.target.value) handleAssign(app.id, e.target.value);
                                                        }}
                                                    >
                                                        <option value="" disabled>Chọn bác sĩ gán...</option>
                                                        {doctors.filter(d => d.department_id === app.department_id).map(d => (
                                                            <option key={d.id} value={d.id}>{d.full_name}</option>
                                                        ))}
                                                    </select>
                                                )}
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="flex justify-end gap-3">
                                                    <button
                                                        onClick={() => handleCancelAppointment(app.id)}
                                                        className="text-red-500 hover:bg-red-50 p-2.5 rounded-md transition-all"
                                                        title="Hủy lịch"
                                                    >
                                                        <Trash2 className="h-5 w-5" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {appointments.filter(a => ['pending', 'confirmed'].includes(a.status)).length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="py-24 text-center text-slate-400 text-sm font-medium italic">Không có lịch hẹn chờ điều phối.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'doctors_mgmt' && (
                    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden min-h-[600px] flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <DoctorMgmtModal inline={true} onRefresh={fetchData} />
                    </div>
                )}

                {activeTab === 'departments_mgmt' && (
                    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden min-h-[600px] flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <DepartmentMgmtModal inline={true} onRefresh={fetchData} />
                    </div>
                )}

                {activeTab === 'medicine' && (
                    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden min-h-[600px] flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <MedicineMgmtModal inline={true} onRefresh={fetchData} />
                    </div>
                )}
            </main>

            {/* Modals */}
            {showMedModal && <MedicineMgmtModal onClose={() => setShowMedModal(false)} onRefresh={fetchData} />}
            {showDocModal && <DoctorMgmtModal onClose={() => setShowDocModal(false)} onRefresh={fetchData} />}
            {showDeptModal && <DepartmentMgmtModal onClose={() => setShowDeptModal(false)} onRefresh={fetchData} />}
        </div >
    );
};

const NavItem = ({ icon, label, active, onClick, count }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center justify-between px-4 py-3.5 rounded-lg font-semibold text-xs transition-all ${active ? 'bg-primary text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
    >
        <div className="flex items-center gap-3">
            <span className={active ? 'text-white' : 'text-slate-400'}>{icon}</span>
            <span>{label}</span>
        </div>
        {count > 0 && (
            <span className={`px-1.5 py-0.5 rounded-md text-[9px] font-semibold ${active ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
                {count}
            </span>
        )}
    </button>
);

const AdminStatCard = ({ label, value, icon, color, trend }) => {
    const colors = {
        blue: 'bg-blue-50 text-blue-600 border-blue-100',
        amber: 'bg-amber-50 text-amber-600 border-amber-100',
        emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100'
    };

    return (
        <div className="bg-white p-6 rounded-lg border border-slate-200 transition-all group overflow-hidden relative">
            <div className="flex items-center gap-4 relative z-10">
                <div className={`w-11 h-11 ${colors[color] || 'bg-slate-50'} border rounded-md flex items-center justify-center group-hover:scale-105 transition-transform`}>
                    {React.cloneElement(icon, { className: 'h-5 w-5' })}
                </div>
                <div>
                    <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-widest mb-0.5">{label}</p>
                    <div className="flex items-baseline gap-2">
                        <h4 className="text-xl font-semibold text-slate-800 tracking-tight">{value}</h4>
                        <span className="text-green-500 text-[10px] font-semibold">{trend}</span>
                    </div>
                </div>
            </div>
            <div className={`absolute -right-2 -bottom-2 opacity-5 ${colors[color]} rounded-full p-6`}>
                {React.cloneElement(icon, { className: 'h-12 w-12' })}
            </div>
        </div>
    );
};

const QuickActionItem = ({ icon, label, onClick }) => (
    <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-3 rounded-md border border-slate-100 hover:border-primary/20 hover:bg-primary/2 transition-all group"
    >
        <div className="flex items-center gap-3 text-xs font-semibold text-slate-600 group-hover:text-primary">
            <div className="p-1.5 rounded-md bg-slate-50 group-hover:bg-primary/10 transition-colors">
                {icon}
            </div>
            <span>{label}</span>
        </div>
        <ChevronRight className="h-3 w-3 text-slate-300 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
    </button>
);

const StaffActionCard = ({ title, desc, icon, count, btnLabel, onClick }) => (
    <div className="bg-white p-6 rounded-lg border border-slate-200 transition-all flex flex-col justify-between">
        <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-md flex items-center justify-center shrink-0">
                {icon}
            </div>
            <div>
                <h3 className="text-base font-semibold text-slate-800 mb-1">{title}</h3>
                <p className="text-slate-400 text-xs font-medium leading-relaxed mb-4">{desc}</p>
            </div>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">{count} bản ghi</span>
            <button
                onClick={onClick}
                className="bg-primary text-white px-4 py-2 rounded-md font-semibold text-xs hover:bg-secondary transition-all"
            >
                {btnLabel}
            </button>
        </div>
    </div>
);

export default AdminDashboard;
