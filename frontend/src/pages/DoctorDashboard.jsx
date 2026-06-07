import React, { useState, useEffect } from 'react';
import {
    Users, Clock, CheckCircle2, ChevronRight, Stethoscope,
    ClipboardList, LogOut, LayoutDashboard, Calendar, Activity,
    User, Search, Filter, Bell, Settings, Mail, Phone, ShieldCheck,
    Award, BookOpen, MapPin, Briefcase, Camera, History, FileText, Save
} from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import ExamineModal from '../components/ExamineModal';
import MedicineMgmtModal from '../components/MedicineMgmtModal';
import PrescriptionModal from '../components/PrescriptionModal';
import { formatDate } from '../utils/format';

const DoctorDashboard = ({ logout }) => {
    const navigate = useNavigate();
    const [appointments, setAppointments] = useState([]);
    const [stats, setStats] = useState({ examinedCount: 0, todayCount: 0 });
    const [loading, setLoading] = useState(true);
    const [selectedApp, setSelectedApp] = useState(null);
    const [activeTab, setActiveTab] = useState('appointments');
    const [profile, setProfile] = useState(null);
    const [profileLoading, setProfileLoading] = useState(false);
    const [history, setHistory] = useState([]);
    const [historyLoading, setHistoryLoading] = useState(false);
    const [selectedPrescription, setSelectedPrescription] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all'); // all, vip, normal
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (activeTab === 'appointments') {
            fetchAppointments();
        } else if (activeTab === 'profile') {
            fetchProfile();
        } else if (activeTab === 'history') {
            fetchHistory();
        }
    }, [activeTab]);

    const fetchAppointments = async () => {
        try {
            const token = localStorage.getItem('token');
            const [appRes, statsRes] = await Promise.all([
                axios.get('/api/appointments/doctor', { headers: { Authorization: `Bearer ${token}` } }),
                axios.get('/api/stats/doctor', { headers: { Authorization: `Bearer ${token}` } })
            ]);
            setAppointments(appRes.data);
            setStats(statsRes.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchProfile = async () => {
        setProfileLoading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/doctors/profile', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProfile(res.data);
        } catch (err) {
            console.error('Error fetching profile:', err);
        } finally {
            setProfileLoading(false);
        }
    };

    const fetchHistory = async () => {
        setHistoryLoading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/doctors/history', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setHistory(res.data);
        } catch (err) {
            console.error('Error fetching history:', err);
        } finally {
            setHistoryLoading(false);
        }
    };

    const viewPrescription = async (appointmentId) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get(`/api/prescriptions/appointment/${appointmentId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSelectedPrescription(res.data);
        } catch (err) {
            alert('Lỗi khi tải đơn thuốc: ' + (err.response?.data?.message || err.message));
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="flex min-h-screen bg-slate-50/50 overflow-hidden font-sans antialiased text-slate-900">
            {/* Sidebar */}
            <aside className="w-72 bg-slate-900 text-white flex flex-col fixed inset-y-0 z-50">
                <div className="p-8 border-b border-white/5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
                            <Activity className="text-white h-6 w-6" />
                        </div>
                        <div>
                            <h2 className="font-semibold text-lg tracking-tight">SMART<span className="text-primary italic">CLINIC</span></h2>
                            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest">Doctor Portal</p>
                        </div>
                    </div>
                </div>

                <nav className="grow p-6 space-y-2">
                    <NavItem
                        icon={<Calendar className="h-5 w-5" />}
                        label="Lịch khám hôm nay"
                        active={activeTab === 'appointments'}
                        onClick={() => setActiveTab('appointments')}
                        count={appointments.length}
                    />
                    <NavItem
                        icon={<History className="h-5 w-5" />}
                        label="Lịch sử khám"
                        active={activeTab === 'history'}
                        onClick={() => setActiveTab('history')}
                    />
                    <NavItem
                        icon={<ClipboardList className="h-5 w-5" />}
                        label="Tra cứu dược phẩm"
                        active={activeTab === 'medicine'}
                        onClick={() => setActiveTab('medicine')}
                    />
                    <NavItem
                        icon={<User className="h-5 w-5" />}
                        label="Hồ sơ cá nhân"
                        active={activeTab === 'profile'}
                        onClick={() => setActiveTab('profile')}
                    />
                </nav>

                <div className="p-6 border-t border-white/5">
                    <div className="flex items-center gap-3 mb-6 px-2">
                        <div className="w-8 h-8 rounded-md bg-primary/20 flex items-center justify-center text-primary font-semibold text-xs">
                            {user.full_name[0]}
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-200">{user.full_name}</p>
                            <p className="text-[9px] text-slate-500 font-medium uppercase tracking-tighter">Bác sĩ chuyên khoa</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 text-slate-400 hover:text-white transition-all font-semibold text-sm w-full group"
                    >
                        <LogOut className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                        Đăng xuất
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="grow ml-72 p-4 overflow-y-auto min-h-screen">
                {activeTab === 'appointments' ? (
                    <>
                        {/* Header */}
                        <header className="flex justify-between items-end mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
                            <div>
                                <div className="flex items-center gap-2 text-primary font-semibold text-[10px] uppercase tracking-[0.3em] mb-2">

                                </div>
                                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Khu vực chuyên môn</h1>
                                <p className="text-slate-400 font-medium mt-2 flex items-center gap-2 text-sm italic">
                                    Chào bác sĩ, hôm nay có <span className="font-semibold text-primary not-italic underline underline-offset-4">{appointments.length}</span> ca đang chờ điều trị.
                                </p>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex items-center bg-white rounded-md px-4 py-2 border border-slate-200 shadow-sm focus-within:border-primary transition-all">
                                    <Search className="h-4 w-4 text-slate-400 mr-2" />
                                    <input
                                        type="text"
                                        placeholder="Tìm bệnh nhân..."
                                        className="bg-transparent text-xs font-semibold outline-none text-slate-700 w-48"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                                <div className="relative">
                                    <select
                                        className="appearance-none bg-white border border-slate-200 rounded-md px-4 py-2 pr-10 text-xs font-semibold text-slate-500 tracking-widest outline-none hover:bg-slate-50 transition-all shadow-sm"
                                        value={filterType}
                                        onChange={(e) => setFilterType(e.target.value)}
                                    >
                                        <option value="all">Tất cả</option>
                                        <option value="normal">Bình thường</option>
                                        <option value="vip">Ưu tiên (VIP)</option>
                                    </select>
                                    <Filter className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
                                </div>
                            </div>
                        </header>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-3 gap-8 mb-12">
                            <DoctorStatCard
                                label="Hôm qua"
                                value={stats.todayCount}
                                icon={<Users className="h-5 w-5" />}
                                color="blue"
                                trend="+12%"
                            />
                            <DoctorStatCard
                                label="Đang chờ khám"
                                value={appointments.length}
                                icon={<Clock className="h-5 w-5" />}
                                color="amber"
                                trend="Cần ưu tiên"
                            />
                            <DoctorStatCard
                                label="Đã hoàn thành"
                                value={stats.examinedCount}
                                icon={<CheckCircle2 className="h-5 w-5" />}
                                color="emerald"
                                trend="Tháng này: +128"
                            />
                        </div>

                        {/* Appointments Table Section */}
                        <div className="bg-white rounded-md border border-slate-200 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="px-8 py-6 border-b border-slate-100 bg-slate-50/30">
                                <h3 className="text-lg font-semibold text-slate-800 tracking-tight">Danh sách bệnh nhân đăng ký</h3>
                            </div>

                            <div className="overflow-x-auto min-h-[400px]">
                                {loading ? (
                                    <div className="flex flex-col items-center justify-center p-32 space-y-4">
                                        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                                        <p className="text-slate-400 font-semibold text-[10px] uppercase tracking-widest animate-pulse">Đang đồng bộ dữ liệu...</p>
                                    </div>
                                ) : appointments.filter(app => {
                                    const matchSearch = app.patient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                        (app.symptoms && app.symptoms.toLowerCase().includes(searchTerm.toLowerCase()));
                                    const matchFilter = filterType === 'all' || app.type === filterType;
                                    return matchSearch && matchFilter;
                                }).length > 0 ? (
                                    <table className="w-full text-left">
                                        {/* ... (table headers remain same) */}
                                        <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-semibold tracking-widest">
                                            <tr>
                                                <th className="px-8 py-4">Bệnh nhân</th>
                                                <th className="px-8 py-4">Nội dung / Triệu chứng</th>
                                                <th className="px-8 py-4 text-center">Thời gian gán</th>
                                                <th className="px-8 py-4">Mức độ</th>
                                                <th className="px-8 py-4 text-right">Thao tác</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {appointments.filter(app => {
                                                const matchSearch = app.patient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                                    (app.symptoms && app.symptoms.toLowerCase().includes(searchTerm.toLowerCase()));
                                                const matchFilter = filterType === 'all' || app.type === filterType;
                                                return matchSearch && matchFilter;
                                            }).map((app) => (
                                                <tr key={app.id} className="hover:bg-slate-50/50 transition-all group">
                                                    <td className="px-8 py-5">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center font-semibold text-primary text-sm group-hover:bg-primary group-hover:text-white transition-all">
                                                                {app.patient_name[0]}
                                                            </div>
                                                            <div>
                                                                <h4 className="font-semibold text-slate-800 text-sm group-hover:text-primary transition-colors">{app.patient_name}</h4>
                                                                <p className="text-[10px] text-slate-400 font-semibold mt-0.5 tracking-tight uppercase">ID: #P-{app.id}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-5">
                                                        <div className="max-w-xs">
                                                            <p className="text-xs font-semibold text-slate-600 truncate">{app.symptoms || 'Khám tổng quát'}</p>
                                                            <p className="text-[10px] text-slate-400 font-medium mt-0.5 truncate italic">Ghi chú: {app.notes || 'Không có ghi chú'}</p>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-5 text-center">
                                                        <div className="inline-flex flex-col">
                                                            <span className="text-[10px] font-semibold text-slate-700 bg-slate-100 px-2 py-1 rounded-md uppercase tracking-tight">{app.slot_time}</span>
                                                            <span className="text-[8px] text-slate-400 font-medium uppercase mt-0.5 tracking-tighter">{formatDate(app.appointment_date)}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-5">
                                                        <span className={`inline-flex items-center px-2 py-1 rounded-md text-[9px] font-semibold uppercase tracking-wider border shadow-sm ${app.type === 'vip'
                                                            ? 'bg-amber-50 text-amber-600 border-amber-100'
                                                            : 'bg-blue-50 text-blue-600 border-blue-100'
                                                            }`}>
                                                            {app.type || 'Standard'}
                                                        </span>
                                                    </td>
                                                    <td className="px-8 py-5 text-right">
                                                        <button
                                                            onClick={() => setSelectedApp(app)}
                                                            className="bg-slate-900 text-white px-4 py-2 rounded-md font-semibold text-[10px] uppercase tracking-widest hover:bg-primary transition-all shadow-md shadow-slate-900/10 flex items-center justify-center gap-2 ml-auto"
                                                        >
                                                            <Stethoscope className="h-3.5 w-3.5" />
                                                            Khám bệnh
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                ) : (
                                    <div className="flex flex-col items-center justify-center p-32 space-y-4">
                                        <div className="w-16 h-16 bg-slate-50 rounded-md flex items-center justify-center shadow-inner text-slate-200">
                                            <Calendar className="h-8 w-8" />
                                        </div>
                                        <div className="text-center">
                                            <h3 className="text-base font-semibold text-slate-800 tracking-tight">Tuyệt vời! Không còn ca chờ</h3>
                                            <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-widest mt-1">Danh sách hiện tại đang trống</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </>
                ) : activeTab === 'medicine' ? (
                    <div className="bg-white rounded-md border border-slate-200 shadow-sm overflow-hidden h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <MedicineMgmtModal inline={true} isReadOnly={true} />
                    </div>
                ) : activeTab === 'profile' ? (
                    <DoctorProfileView
                        profile={profile}
                        loading={profileLoading}
                        onProfileUpdate={(updated) => setProfile(updated)}
                    />
                ) : activeTab === 'history' ? (
                    <DoctorHistoryView
                        history={history}
                        loading={historyLoading}
                        onViewPrescription={viewPrescription}
                    />
                ) : (
                    <div className="flex items-center justify-center h-full text-slate-400 font-medium italic">
                        Tính năng đang được phát triển...
                    </div>
                )}
            </main>

            {/* Modals */}
            {selectedApp && (
                <ExamineModal
                    appointment={selectedApp}
                    onClose={() => setSelectedApp(null)}
                    onComplete={() => {
                        fetchAppointments();
                        setActiveTab('appointments');
                    }}
                />
            )}
            {selectedPrescription && (
                <PrescriptionModal
                    prescription={selectedPrescription}
                    onClose={() => setSelectedPrescription(null)}
                />
            )}
        </div>
    );
};

const NavItem = ({ icon, label, active, onClick, count }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center justify-between px-4 py-3.5 rounded-md font-semibold text-xs transition-all ${active ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-white hover:bg-white/5'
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

const DoctorStatCard = ({ label, value, icon, color, trend }) => {
    const colors = {
        blue: 'bg-blue-50 text-blue-600 border-blue-100 shadow-blue-500/5',
        amber: 'bg-amber-50 text-amber-600 border-amber-100 shadow-amber-500/5',
        emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100 shadow-emerald-500/5'
    };

    return (
        <div className="bg-white p-6 rounded-md border border-slate-200 shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
            <div className={`w-12 h-12 ${colors[color] || 'bg-slate-50'} rounded-md flex items-center justify-center mb-6 border group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                {icon}
            </div>

            <div className="space-y-0.5">
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">{label}</p>
                <div className="flex items-baseline gap-2">
                    <h4 className="text-3xl font-bold text-slate-800 tracking-tighter tabular-nums">{value}</h4>
                    {trend && (
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{trend}</span>
                    )}
                </div>
            </div>
        </div>
    );
};

const DoctorProfileView = ({ profile, loading, onProfileUpdate }) => {
    const [uploading, setUploading] = React.useState(false);
    const [avatarUrl, setAvatarUrl] = React.useState(profile?.image || null);
    const [isEditing, setIsEditing] = React.useState(false);
    const [saving, setSaving] = React.useState(false);
    const [editForm, setEditForm] = React.useState({
        full_name: profile?.full_name || '',
        phone: profile?.phone || '',
        bio: profile?.bio || '',
        experience: profile?.experience || 0
    });
    const fileRef = React.useRef(null);

    React.useEffect(() => {
        setAvatarUrl(profile?.image || null);
        setEditForm({
            full_name: profile?.full_name || '',
            phone: profile?.phone || '',
            bio: profile?.bio || '',
            experience: profile?.experience || 0
        });
    }, [profile]);

    const handleSave = async () => {
        setSaving(true);
        try {
            const token = localStorage.getItem('token');
            await axios.put('/api/doctors/profile', editForm, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setIsEditing(false);
            if (onProfileUpdate) onProfileUpdate({ ...profile, ...editForm });
        } catch (err) {
            alert('Lỗi khi cập nhật hồ sơ: ' + (err.response?.data?.message || err.message));
        } finally {
            setSaving(false);
        }
    };

    const handleAvatarUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setUploading(true);
        const formData = new FormData();
        formData.append('avatar', file);
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('/api/doctors/avatar', formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            setAvatarUrl(res.data.imageUrl);
            if (onProfileUpdate) onProfileUpdate({ ...profile, image: res.data.imageUrl });
        } catch (err) {
            alert('Lỗi khi tải ảnh lên: ' + (err.response?.data?.message || err.message));
        } finally {
            setUploading(false);
        }
    };

    if (loading || !profile) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4 animate-in fade-in duration-500">
                <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                <p className="text-slate-400 font-semibold text-[10px] uppercase tracking-widest animate-pulse">Đang tải hồ sơ...</p>
            </div>
        );
    }

    const stats = [
        { label: 'Năm kinh nghiệm', value: profile.experience ?? '—', icon: <Award className="h-5 w-5" />, color: 'text-primary bg-primary/10' },
        { label: 'Chuyên khoa', value: profile.department_name, icon: <Briefcase className="h-5 w-5" />, color: 'text-violet-600 bg-violet-50' },
        { label: 'Trạng thái', value: 'Đang hoạt động', icon: <ShieldCheck className="h-5 w-5" />, color: 'text-emerald-600 bg-emerald-50' },
    ];

    return (
        <div className="w-full animate-in fade-in duration-500">
            {/* Hidden file input */}
            <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarUpload}
            />

            {/* ── Profile Header ───────────────────────────── */}
            <div className="pt-10 pb-6 flex items-center justify-between border-b border-slate-100">
                <div className="flex items-center gap-6">
                    {/* Clickable Avatar */}
                    <div
                        className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden cursor-pointer group shadow-lg shadow-primary/15"
                        onClick={() => !uploading && fileRef.current?.click()}
                        title="Nhấn để đổi ảnh đại diện"
                    >
                        {avatarUrl ? (
                            <img
                                src={`${axios.defaults.baseURL}${avatarUrl}`}
                                alt="Avatar"
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="w-full h-full bg-primary flex items-center justify-center text-white text-3xl font-bold">
                                {profile.full_name[0]}
                            </div>
                        )}
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200">
                            {uploading ? (
                                <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    <Camera className="h-5 w-5 text-white" />
                                    <span className="text-white text-[9px] font-semibold mt-1 uppercase tracking-wider">Đổi ảnh</span>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Name block */}
                    <div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary uppercase tracking-wider mb-1.5">
                            <ShieldCheck className="h-3 w-3" /> Bác sĩ chuyên khoa · Đã xác minh
                        </span>
                        {isEditing ? (
                            <input
                                className="text-2xl font-bold text-slate-900 tracking-tight leading-tight bg-slate-50 border-b border-primary/30 outline-none w-full"
                                value={editForm.full_name}
                                onChange={e => setEditForm({ ...editForm, full_name: e.target.value })}
                            />
                        ) : (
                            <h1 className="text-2xl font-bold text-slate-900 tracking-tight leading-tight">{profile.full_name}</h1>
                        )}
                        <p className="text-slate-500 text-sm font-medium flex items-center gap-1.5 mt-0.5">
                            <MapPin className="h-3.5 w-3.5 text-primary" />
                            SMARTCLINIC · {profile.department_name}
                        </p>
                    </div>
                </div>

                <div className="flex gap-2">
                    {isEditing ? (
                        <>
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className="px-4 py-2 bg-primary text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-secondary transition-all shadow-md active:scale-95 flex items-center gap-2"
                            >
                                {saving ? <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                                Lưu
                            </button>
                            <button
                                onClick={() => setIsEditing(false)}
                                className="px-4 py-2 bg-slate-100 text-slate-500 rounded-md text-xs font-bold uppercase tracking-widest hover:bg-slate-200 transition-all active:scale-95"
                            >
                                Hủy
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-md text-xs font-bold uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm active:scale-95 flex items-center gap-2"
                        >
                            <Settings className="h-3.5 w-3.5" />
                            Sửa hồ sơ
                        </button>
                    )}
                </div>
            </div>

            {/* ── Stat chips ──────────────────────────────── */}
            <div className=" mb-8">
                <div className="grid grid-cols-3 gap-4">
                    {stats.map((s, i) => (
                        <div key={i} className="bg-white border border-slate-100 rounded-md p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-all group">
                            <div className={`w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${s.color} group-hover:scale-110 transition-transform`}>
                                {s.icon}
                            </div>
                            <div>
                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{s.label}</p>
                                {isEditing && s.label === 'Năm kinh nghiệm' ? (
                                    <input
                                        type="number"
                                        className="font-bold text-slate-800 text-base leading-tight w-full bg-slate-50 border-b border-primary/30 outline-none"
                                        value={editForm.experience}
                                        onChange={e => setEditForm({ ...editForm, experience: parseInt(e.target.value) || 0 })}
                                    />
                                ) : (
                                    <p className="font-bold text-slate-800 text-base leading-tight truncate">{s.value}</p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Main two-column ─────────────────────────── */}
            <div className=" pb-10 grid grid-cols-12 gap-6">
                {/* Left: Bio */}
                <div className="col-span-12 lg:col-span-7 space-y-6">
                    <div className="bg-white rounded-md border border-slate-100 shadow-sm p-7">
                        <h3 className="font-bold text-slate-800 text-sm uppercase tracking-widest flex items-center gap-2 mb-5 pb-4 border-b border-slate-100">
                            <BookOpen className="h-4 w-4 text-primary" />
                            Tiểu sử &amp; Giới thiệu
                        </h3>
                        {isEditing ? (
                            <textarea
                                className="w-full h-32 p-3 bg-slate-50 border border-slate-200 rounded-md text-sm text-slate-600 outline-none focus:border-primary/30 transition-all font-medium"
                                value={editForm.bio}
                                onChange={e => setEditForm({ ...editForm, bio: e.target.value })}
                            />
                        ) : (
                            <p className="text-slate-600 text-sm leading-relaxed font-medium">
                                {profile.bio || 'Chưa có thông tin giới thiệu. Vui lòng cập nhật hồ sơ để hiển thị thông tin này.'}
                            </p>
                        )}
                    </div>

                    {/* Tags / specialties */}
                    <div className="bg-white rounded-md border border-slate-100 shadow-sm p-7">
                        <h3 className="font-bold text-slate-800 text-sm uppercase tracking-widest flex items-center gap-2 mb-5 pb-4 border-b border-slate-100">
                            <Briefcase className="h-4 w-4 text-primary" />
                            Lĩnh vực chuyên môn
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {[profile.department_name, 'Khám tổng quát', 'Tư vấn sức khoẻ', 'Điều trị ngoại trú'].map((tag, i) => (
                                <span key={i} className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs font-semibold text-slate-600 hover:border-primary/40 hover:text-primary transition-all cursor-default">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right: Contact */}
                <div className="col-span-12 lg:col-span-5 space-y-6">
                    <div className="bg-white rounded-md border border-slate-100 shadow-sm p-7">
                        <h3 className="font-bold text-slate-800 text-sm uppercase tracking-widest flex items-center gap-2 mb-5 pb-4 border-b border-slate-100">
                            <Phone className="h-4 w-4 text-primary" />
                            Thông tin liên lạc
                        </h3>
                        <div className="space-y-4">
                            {[
                                { icon: <Mail className="h-4 w-4" />, label: 'Email', value: profile.email },
                                { icon: <Phone className="h-4 w-4" />, label: 'Điện thoại', value: profile.phone },
                                { icon: <MapPin className="h-4 w-4" />, label: 'Bệnh viện', value: 'SMARTCLINIC – TP. HCM' },
                            ].map((row, i) => (
                                <div key={i} className="flex items-center gap-4 p-3 rounded-md hover:bg-slate-50 transition-all group cursor-default">
                                    <div className="w-9 h-9 rounded-md bg-slate-100 group-hover:bg-primary/10 group-hover:text-primary text-slate-400 flex items-center justify-center transition-all">
                                        {row.icon}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{row.label}</p>
                                        {isEditing && row.label === 'Điện thoại' ? (
                                            <input
                                                className="font-semibold text-slate-700 text-sm w-full bg-slate-50 border-b border-primary/30 outline-none"
                                                value={editForm.phone}
                                                onChange={e => setEditForm({ ...editForm, phone: e.target.value })}
                                            />
                                        ) : (
                                            <p className="font-semibold text-slate-700 text-sm truncate">{row.value}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

const DoctorHistoryView = ({ history, loading, onViewPrescription }) => {
    const [search, setSearch] = useState('');

    const filtered = history.filter(h =>
        h.patient_name.toLowerCase().includes(search.toLowerCase()) ||
        (h.diagnosis && h.diagnosis.toLowerCase().includes(search.toLowerCase()))
    );

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
                <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                <p className="text-slate-400 font-semibold text-[10px] uppercase tracking-widest animate-pulse">Đang tải lịch sử...</p>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in duration-700">
            <header className="flex justify-between items-end mb-12">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Lịch sử khám bệnh</h1>
                    <p className="text-slate-400 font-medium mt-2 flex items-center gap-2 text-sm italic">
                        Tổng cộng có <span className="font-semibold text-primary not-italic underline underline-offset-4">{history.length}</span> ca đã được bác sĩ hoàn thành.
                    </p>
                </div>

                <div className="flex gap-4">
                    <div className="flex items-center bg-white rounded-md px-4 py-3 border border-slate-200 shadow-sm focus-within:border-primary transition-all">
                        <Search className="h-4 w-4 text-slate-400 mr-2" />
                        <input
                            type="text"
                            placeholder="Tìm tên bệnh nhân, chẩn đoán..."
                            className="bg-transparent text-sm font-semibold outline-none text-slate-700 w-64"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </header>

            <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/50 border-b border-slate-100">
                            <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Bệnh nhân</th>
                            <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Thời gian</th>
                            <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Chẩn đoán</th>
                            <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] text-right">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {filtered.length > 0 ? (
                            filtered.map((item) => (
                                <tr key={item.appointment_id} className="hover:bg-slate-50/80 transition-all group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                                                {item.patient_name[0]}
                                            </div>
                                            <p className="font-semibold text-slate-700">{item.patient_name}</p>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div>
                                            <p className="font-semibold text-slate-700 text-sm">{formatDate(item.examined_at || item.appointment_date)}</p>
                                            <p className="text-[10px] text-slate-400 font-semibold uppercase">{item.slot_time}</p>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-sm font-medium text-slate-600 line-clamp-1 italic">
                                            "{item.diagnosis || 'Không có chẩn đoán'}"
                                        </p>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <button
                                            onClick={() => onViewPrescription(item.appointment_id)}
                                            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-slate-900 text-white text-[10px] font-semibold uppercase tracking-widest hover:bg-primary transition-all active:scale-95 shadow-lg shadow-slate-900/10"
                                        >
                                            <FileText className="h-3.5 w-3.5" />
                                            Xem đơn thuốc
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="px-8 py-20 text-center">
                                    <div className="flex flex-col items-center gap-3 opacity-20">
                                        <History className="h-12 w-12" />
                                        <p className="text-sm font-bold uppercase tracking-widest">Không tìm thấy lịch sử</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DoctorDashboard;
