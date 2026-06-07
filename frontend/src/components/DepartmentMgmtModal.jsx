import React, { useState, useEffect } from 'react';
import { X, Save, Plus, Trash2, Layout } from 'lucide-react';
import axios from 'axios';

const DepartmentMgmtModal = ({ onClose, onRefresh, inline = false }) => {
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: ''
    });

    useEffect(() => {
        fetchDepartments();
    }, []);

    const fetchDepartments = async () => {
        try {
            const res = await axios.get('/api/departments');
            setDepartments(res.data);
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
                await axios.put(`/api/departments/${editing}`, formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            } else {
                await axios.post('/api/departments', formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }
            setEditing(null);
            setFormData({ name: '', description: '' });
            fetchDepartments();
            if (onRefresh) onRefresh();
        } catch (err) {
            alert('Lỗi khi lưu thông tin chuyên khoa');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa chuyên khoa này?')) return;
        const token = localStorage.getItem('token');
        try {
            await axios.delete(`/api/departments/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchDepartments();
            if (onRefresh) onRefresh();
        } catch (err) {
            alert('Không thể xóa chuyên khoa đang có bác sĩ hoặc lịch hẹn.');
        }
    };

    const renderTable = () => (
        <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-slate-50 text-slate-500 uppercase text-[10px] font-semibold tracking-widest z-10 border-b border-slate-200">
                <tr>
                    <th className="px-8 py-4">Chuyên khoa</th>
                    <th className="px-8 py-4">Mô tả</th>
                    <th className="px-8 py-4 text-right">Thao tác</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
                {loading ? (
                    <tr><td colSpan="3" className="text-center py-12 text-slate-400">Đang tải...</td></tr>
                ) : departments.length > 0 ? (
                    departments.map(dep => (
                        <tr key={dep.id} className="hover:bg-slate-50/50 transition-all group">
                            <td className="px-8 py-5">
                                <p className="font-semibold text-slate-800 text-sm whitespace-nowrap">{dep.name}</p>
                            </td>
                            <td className="px-8 py-5">
                                <p className="text-xs font-medium text-slate-500 line-clamp-2 max-w-md">{dep.description || 'Chưa có mô tả'}</p>
                            </td>
                            <td className="px-8 py-5 text-right">
                                <div className="flex justify-end gap-3 transition-opacity">
                                    <button
                                        onClick={() => { setEditing(dep.id); setFormData({ name: dep.name, description: dep.description }); }}
                                        className="text-primary font-bold text-[11px] uppercase tracking-widest hover:underline"
                                    >
                                        Sửa
                                    </button>
                                    <button
                                        onClick={() => handleDelete(dep.id)}
                                        className="text-red-500 font-bold text-[11px] uppercase tracking-widest hover:underline"
                                    >
                                        Xóa
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr><td colSpan="3" className="text-center py-12 text-slate-400 italic text-sm">Chưa có chuyên khoa nào.</td></tr>
                )}
            </tbody>
        </table>
    );

    if (inline) {
        return (
            <div className="flex flex-col h-full bg-white">
                <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                    <h2 className="text-lg font-semibold text-slate-800">Cơ cấu chuyên khoa</h2>
                </div>
                <div className="grow overflow-hidden flex">
                    {/* List */}
                    <div className="grow border-r overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200">
                        {renderTable()}
                    </div>

                    {/* Form */}
                    <div className="w-[380px] shrink-0 p-8 bg-slate-50/30 overflow-y-auto">
                        <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2 text-[15px]">
                            <Plus className="h-5 w-5 text-primary" />
                            {editing ? 'Cập nhật chuyên khoa' : 'Thêm chuyên khoa mới'}
                        </h3>
                        <form onSubmit={handleSave} className="space-y-4">
                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Tên chuyên khoa</label>
                                <input
                                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm transition-colors bg-white shadow-sm"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    required
                                    placeholder="VD: Khoa Nội, Khoa Nhi..."
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Mô tả</label>
                                <textarea
                                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary min-h-[120px] font-medium text-sm transition-colors bg-white shadow-sm"
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Thông tin chi tiết về chuyên khoa..."
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-primary text-white py-3.5 mt-2 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-secondary transition-colors"
                            >
                                <Save className="h-4 w-4" />
                                {editing ? 'Cập nhật' : 'Thêm mới'}
                            </button>
                            {editing && (
                                <button
                                    type="button"
                                    onClick={() => { setEditing(null); setFormData({ name: '', description: '' }); }}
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
            <div className="bg-white w-full max-w-5xl rounded-lg border border-slate-200 overflow-hidden flex flex-col h-[85vh]">
                <div className="px-8 py-6 border-b flex justify-between items-center bg-slate-50">
                    <h2 className="text-xl font-semibold text-slate-800">Quản lý Chuyên khoa</h2>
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
                            <Plus className="h-5 w-5 text-primary" />
                            {editing ? 'Cập nhật chuyên khoa' : 'Thêm chuyên khoa mới'}
                        </h3>
                        <form onSubmit={handleSave} className="space-y-4">
                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Tên chuyên khoa</label>
                                <input
                                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm transition-colors bg-white shadow-sm"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    required
                                    placeholder="VD: Nội tổng quát"
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Mô tả</label>
                                <textarea
                                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary min-h-[140px] font-medium text-sm transition-colors bg-white shadow-sm"
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Mô tả chức năng nhiệm vụ khoa phòng..."
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-primary text-white py-3.5 mt-2 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-secondary transition-colors"
                            >
                                <Save className="h-5 w-5" />
                                {editing ? 'Cập nhật' : 'Thêm mới'}
                            </button>
                            {editing && (
                                <button
                                    type="button"
                                    onClick={() => { setEditing(null); setFormData({ name: '', description: '' }); }}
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

export default DepartmentMgmtModal;
