import React, { useState, useEffect } from 'react';
import { X, Save, Plus, Trash2, UserPlus, Mail, Phone, Briefcase, Activity } from 'lucide-react';
import axios from 'axios';

const DoctorMgmtModal = ({ onClose, onRefresh, inline = false }) => {
    const [doctors, setDoctors] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(null);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        full_name: '',
        phone: '',
        department_id: '',
        bio: '',
        experience: 0
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [docRes, deptRes] = await Promise.all([
                axios.get('/api/doctors?all=true'),
                axios.get('/api/departments')
            ]);
            setDoctors(docRes.data);
            setDepartments(deptRes.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        try {
            if (editing) {
                await axios.put(`/api/doctors/${editing}`, formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            } else {
                await axios.post('/api/auth/register-doctor', formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }
            resetForm();
            fetchData();
            if (onRefresh) onRefresh();
        } catch (err) {
            alert('Lỗi khi lưu thông tin bác sĩ: ' + (err.response?.data?.message || err.message));
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa bác sĩ này? Dữ liệu người dùng liên quan cũng sẽ bị xóa.')) return;
        const token = localStorage.getItem('token');
        try {
            await axios.delete(`/api/doctors/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchData();
            if (onRefresh) onRefresh();
        } catch (err) {
            alert('Không thể xóa bác sĩ: ' + (err.response?.data?.message || err.message));
        }
    };

    const resetForm = () => {
        setEditing(null);
        setFormData({
            email: '',
            password: '',
            full_name: '',
            phone: '',
            department_id: '',
            bio: '',
            experience: 0
        });
    };

    const renderTable = () => (
        <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-slate-50 text-slate-500 uppercase text-[10px] font-semibold tracking-widest z-10 border-b border-slate-200">
                <tr>
                    <th className="px-8 py-4">Bác sĩ</th>
                    <th className="px-8 py-4">Liên hệ</th>
                    <th className="px-8 py-4">Chuyên khoa</th>
                    <th className="px-8 py-4 text-right">Thao tác</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
                {loading ? (
                    <tr><td colSpan="4" className="text-center py-12 text-slate-400">Đang tải...</td></tr>
                ) : doctors.length > 0 ? (
                    doctors.map(doc => (
                        <tr key={doc.id} className="hover:bg-slate-50/50 transition-all group">
                            <td className="px-8 py-5">
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center font-bold text-primary text-xs shrink-0">
                                        {doc.full_name?.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800 text-sm whitespace-nowrap">{doc.full_name}</p>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Exp: {doc.experience} năm</p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-8 py-5">
                                <div className="space-y-0.5">
                                    <p className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
                                        <Mail className="h-3 w-3 text-slate-300" />
                                        {doc.email}
                                    </p>
                                    {doc.phone && (
                                        <p className="text-[10px] text-slate-400 font-medium flex items-center gap-1.5">
                                            <Phone className="h-3 w-3 text-slate-300" />
                                            {doc.phone}
                                        </p>
                                    )}
                                </div>
                            </td>
                            <td className="px-8 py-5">
                                <span className="px-2 py-1 bg-slate-100 text-slate-500 rounded-md text-[10px] font-bold uppercase tracking-wider">
                                    {doc.department_name}
                                </span>
                            </td>
                            <td className="px-8 py-5 text-right">
                                <div className="flex justify-end gap-3 transition-opacity">
                                    <button
                                        onClick={() => { setEditing(doc.id); setFormData({ ...doc, password: '' }); }}
                                        className="text-primary font-bold text-[11px] uppercase tracking-widest hover:underline"
                                    >
                                        Sửa
                                    </button>
                                    <button
                                        onClick={() => handleDelete(doc.id)}
                                        className="text-red-500 font-bold text-[11px] uppercase tracking-widest hover:underline"
                                    >
                                        Xóa
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr><td colSpan="4" className="text-center py-12 text-slate-400 italic text-sm">Chưa có bác sĩ nào.</td></tr>
                )}
            </tbody>
        </table>
    );

    if (inline) {
        return (
            <div className="flex flex-col h-full bg-white">
                <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                    <h2 className="text-lg font-semibold text-slate-800">Quản lý đội ngũ Bác sĩ</h2>
                </div>
                <div className="grow overflow-hidden flex">
                    <div className="grow border-r overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200">
                        {renderTable()}
                    </div>

                    <div className="w-[380px] shrink-0 p-8 bg-slate-50/30 overflow-y-auto">
                        <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2 text-[15px]">
                            <UserPlus className="h-5 w-5 text-primary" />
                            {editing ? 'Cập nhật bác sĩ' : 'Đăng ký bác sĩ mới'}
                        </h3>
                        <form onSubmit={handleSave} className="space-y-4">
                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Họ và tên</label>
                                <input
                                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm bg-white shadow-sm"
                                    value={formData.full_name}
                                    onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Số điện thoại</label>
                                    <input
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm bg-white shadow-sm"
                                        value={formData.phone}
                                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Chuyên khoa</label>
                                    <select
                                        className="w-full px-3 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm bg-white shadow-sm"
                                        value={formData.department_id}
                                        onChange={e => setFormData({ ...formData, department_id: e.target.value })}
                                        required
                                    >
                                        <option value="">Chọn khoa...</option>
                                        {departments.map(dept => (
                                            <option key={dept.id} value={dept.id}>{dept.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Email</label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm bg-white shadow-sm disabled:opacity-50"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    disabled={!!editing}
                                    required
                                />
                            </div>
                            {!editing && (
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Mật khẩu</label>
                                    <input
                                        type="password"
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm bg-white shadow-sm"
                                        value={formData.password}
                                        onChange={e => setFormData({ ...formData, password: e.target.value })}
                                        required
                                    />
                                </div>
                            )}
                            <div className="grid grid-cols-1 gap-4">
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Kinh nghiệm (năm)</label>
                                    <input
                                        type="number"
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm bg-white shadow-sm"
                                        value={formData.experience}
                                        onChange={e => setFormData({ ...formData, experience: e.target.value })}
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-primary text-white py-3.5 mt-2 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-secondary transition-all"
                            >
                                <Save className="h-4 w-4" />
                                {editing ? 'Cập nhật' : 'Thêm bác sĩ'}
                            </button>
                            {editing && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="w-full py-2 text-xs font-semibold text-slate-400 hover:text-slate-600"
                                >
                                    Hủy chỉnh sửa
                                </button>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
            <div className="bg-white w-full max-w-6xl rounded-lg border border-slate-200 overflow-hidden flex flex-col h-[90vh]">
                <div className="px-8 py-6 border-b flex justify-between items-center bg-slate-50">
                    <h2 className="text-xl font-semibold text-slate-800">Quản lý đội ngũ Bác sĩ</h2>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-all">
                        <X className="h-6 w-6 text-slate-500" />
                    </button>
                </div>

                <div className="grow overflow-hidden flex">
                    <div className="grow border-r overflow-y-auto">
                        {renderTable()}
                    </div>

                    <div className="w-1/3 p-8 bg-slate-50/50 overflow-y-auto">
                        <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2 text-[15px]">
                            <UserPlus className="h-5 w-5 text-primary" />
                            {editing ? 'Cập nhật bác sĩ' : 'Đăng ký bác sĩ mới'}
                        </h3>
                        <form onSubmit={handleSave} className="space-y-4">
                            {/* Same form as above */}
                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Họ và tên</label>
                                <input
                                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm bg-white shadow-sm"
                                    value={formData.full_name}
                                    onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Số điện thoại</label>
                                    <input
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm bg-white shadow-sm"
                                        value={formData.phone}
                                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Chuyên khoa</label>
                                    <select
                                        className="w-full px-3 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm bg-white shadow-sm"
                                        value={formData.department_id}
                                        onChange={e => setFormData({ ...formData, department_id: e.target.value })}
                                        required
                                    >
                                        <option value="">Chọn khoa...</option>
                                        {departments.map(dept => (
                                            <option key={dept.id} value={dept.id}>{dept.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Email</label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm bg-white shadow-sm disabled:opacity-50"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    disabled={!!editing}
                                    required
                                />
                            </div>
                            {!editing && (
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Mật khẩu</label>
                                    <input
                                        type="password"
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm bg-white shadow-sm"
                                        value={formData.password}
                                        onChange={e => setFormData({ ...formData, password: e.target.value })}
                                        required
                                    />
                                </div>
                            )}
                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Kinh nghiệm (năm)</label>
                                <input
                                    type="number"
                                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm bg-white shadow-sm"
                                    value={formData.experience}
                                    onChange={e => setFormData({ ...formData, experience: e.target.value })}
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-primary text-white py-3.5 mt-2 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-secondary transition-all"
                            >
                                <Save className="h-5 w-5" />
                                {editing ? 'Cập nhật' : 'Thêm mới'}
                            </button>
                            {editing && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="w-full py-2 text-xs font-semibold text-slate-400 hover:text-slate-600"
                                >
                                    Hủy chỉnh sửa
                                </button>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorMgmtModal;
