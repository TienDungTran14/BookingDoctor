import React, { useState } from 'react';
import { X, Save, Plus, Trash2, Search } from 'lucide-react';
import axios from 'axios';

const MedicineMgmtModal = ({ onClose, onRefresh, isReadOnly = false, inline = false }) => {
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(null);
    const [search, setSearch] = useState('');
    const [formData, setFormData] = useState({ name: '', unit: '', price: 0, stock_quantity: 0 });

    React.useEffect(() => {
        fetchMedicines();
    }, []);

    const fetchMedicines = async () => {
        try {
            const res = await axios.get('/api/medicines');
            setMedicines(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (e) => {
        if (isReadOnly) return;
        e.preventDefault();
        const token = localStorage.getItem('token');
        try {
            if (editing) {
                await axios.put(`/api/medicines/${editing}`, formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            } else {
                await axios.post('/api/medicines', formData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }
            setEditing(null);
            setFormData({ name: '', unit: '', price: 0, stock_quantity: 0 });
            fetchMedicines();
            if (onRefresh) onRefresh();
        } catch (err) {
            alert('Lỗi khi lưu thuốc');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa loại thuốc này?')) return;
        const token = localStorage.getItem('token');
        try {
            await axios.delete(`/api/medicines/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchMedicines();
            if (onRefresh) onRefresh();
        } catch (err) {
            alert('Lỗi khi xóa thuốc: ' + (err.response?.data?.message || err.message));
        }
    };

    const renderTable = () => (
        <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-slate-50 text-slate-500 uppercase text-[10px] font-semibold tracking-widest z-10 border-b border-slate-200">
                <tr>
                    <th className="px-8 py-4">Tên thuốc</th>
                    <th className="px-8 py-4 text-center">ĐVT</th>
                    <th className="px-8 py-4 text-center">Tồn</th>
                    {!isReadOnly && <th className="px-8 py-4 text-right">Thao tác</th>}
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
                {loading ? (
                    <tr><td colSpan="4" className="text-center py-12 text-slate-400">Đang tải...</td></tr>
                ) : medicines.filter(m => m.name.toLowerCase().includes(search.toLowerCase())).length > 0 ? (
                    medicines.filter(m => m.name.toLowerCase().includes(search.toLowerCase())).map(m => (
                        <tr key={m.id} className="hover:bg-slate-50/50 transition-all group">
                            <td className="px-8 py-5">
                                <p className="font-semibold text-slate-800 text-sm whitespace-nowrap uppercase tracking-tight">{m.name}</p>
                            </td>
                            <td className="px-8 py-5 text-center">
                                <span className="text-xs font-medium text-slate-500">{m.unit}</span>
                            </td>
                            <td className="px-8 py-5 text-center">
                                <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold ${m.stock_quantity < 10 ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
                                    {m.stock_quantity}
                                </span>
                            </td>
                            {!isReadOnly && (
                                <td className="px-8 py-5 text-right">
                                    <div className="flex justify-end gap-3 transition-opacity">
                                        <button
                                            onClick={() => { setEditing(m.id); setFormData(m); }}
                                            className="text-primary font-bold text-[11px] uppercase tracking-widest hover:underline"
                                        >
                                            Sửa
                                        </button>
                                        <button
                                            onClick={() => handleDelete(m.id)}
                                            className="text-red-500 font-bold text-[11px] uppercase tracking-widest hover:underline"
                                        >
                                            Xóa
                                        </button>
                                    </div>
                                </td>
                            )}
                        </tr>
                    ))
                ) : (
                    <tr><td colSpan="4" className="text-center py-12 text-slate-400 italic text-sm">Chưa có thuốc nào trong danh mục.</td></tr>
                )}
            </tbody>
        </table>
    );

    if (inline) {
        return (
            <div className="flex flex-col h-full bg-white">
                <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                    <div className="flex items-center gap-6">
                        <h2 className="text-lg font-semibold text-slate-800">{isReadOnly ? 'Danh mục dược phẩm' : 'Quản lý danh mục thuốc'}</h2>
                        <div className="flex items-center bg-white rounded-md px-4 py-2 border border-slate-200 shadow-sm focus-within:border-primary transition-all">
                            <Search className="h-4 w-4 text-slate-400 mr-2" />
                            <input
                                type="text"
                                placeholder="Tìm tên thuốc..."
                                className="bg-transparent text-xs font-semibold outline-none text-slate-700 w-48"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
                <div className="grow overflow-hidden flex">
                    {/* List */}
                    <div className={`grow ${!isReadOnly ? 'border-r' : ''} overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200`}>
                        {renderTable()}
                    </div>

                    {/* Form */}
                    {!isReadOnly && (
                        <div className="w-[380px] shrink-0 p-8 bg-slate-50/30 overflow-y-auto">
                            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2 text-[15px]">
                                <Plus className="h-5 w-5 text-primary" />
                                {editing ? 'Cập nhật thuốc' : 'Thêm thuốc mới'}
                            </h3>
                            <form onSubmit={handleSave} className="space-y-4">
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Tên thuốc</label>
                                    <input
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm transition-colors bg-white shadow-sm"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">ĐVT</label>
                                        <input
                                            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm transition-colors bg-white shadow-sm"
                                            value={formData.unit}
                                            onChange={e => setFormData({ ...formData, unit: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Giá nhập</label>
                                        <input
                                            type="number"
                                            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm transition-colors bg-white shadow-sm"
                                            value={formData.price}
                                            onChange={e => setFormData({ ...formData, price: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Số lượng tồn kho</label>
                                    <input
                                        type="number"
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm transition-colors bg-white shadow-sm"
                                        value={formData.stock_quantity}
                                        onChange={e => setFormData({ ...formData, stock_quantity: e.target.value })}
                                        required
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
                                        onClick={() => { setEditing(null); setFormData({ name: '', unit: '', price: 0, stock_quantity: 0 }); }}
                                        className="w-full py-2 text-xs font-semibold text-slate-400 hover:text-slate-600"
                                    >
                                        Hủy chỉnh sửa
                                    </button>
                                )}
                            </form>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
            <div className={`bg-white w-full rounded-lg border border-slate-200 overflow-hidden flex flex-col h-[85vh] ${isReadOnly ? 'max-w-3xl' : 'max-w-5xl'}`}>
                <div className="px-8 py-6 border-b flex justify-between items-center bg-slate-50">
                    <div className="flex items-center gap-6">
                        <h2 className="text-xl font-semibold text-slate-800">{isReadOnly ? 'Danh mục thuốc' : 'Quản lý danh mục thuốc'}</h2>
                        <div className="flex items-center bg-white rounded-md px-4 py-2 border border-slate-200 shadow-sm focus-within:border-primary transition-all">
                            <Search className="h-4 w-4 text-slate-400 mr-2" />
                            <input
                                type="text"
                                placeholder="Tìm tên thuốc..."
                                className="bg-transparent text-xs font-semibold outline-none text-slate-700 w-48"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-all">
                        <X className="h-6 w-6 text-slate-500" />
                    </button>
                </div>

                <div className="grow overflow-hidden flex">
                    <div className={`${isReadOnly ? 'w-full' : 'w-2/3 border-r'} overflow-y-auto`}>
                        {renderTable()}
                    </div>

                    {!isReadOnly && (
                        <div className="w-1/3 p-8 bg-slate-50/50 overflow-y-auto">
                            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2 text-[15px]">
                                <Plus className="h-5 w-5 text-primary" />
                                {editing ? 'Cập nhật thuốc' : 'Thêm thuốc mới'}
                            </h3>
                            <form onSubmit={handleSave} className="space-y-4">
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Tên thuốc</label>
                                    <input
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm transition-colors bg-white shadow-sm"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">ĐVT</label>
                                        <input
                                            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm transition-colors bg-white shadow-sm"
                                            value={formData.unit}
                                            onChange={e => setFormData({ ...formData, unit: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Giá nhập</label>
                                        <input
                                            type="number"
                                            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm transition-colors bg-white shadow-sm"
                                            value={formData.price}
                                            onChange={e => setFormData({ ...formData, price: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Số lượng tồn kho</label>
                                    <input
                                        type="number"
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-primary font-medium text-sm transition-colors bg-white shadow-sm"
                                        value={formData.stock_quantity}
                                        onChange={e => setFormData({ ...formData, stock_quantity: e.target.value })}
                                        required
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
                                        onClick={() => { setEditing(null); setFormData({ name: '', unit: '', price: 0, stock_quantity: 0 }); }}
                                        className="w-full py-2 text-xs font-semibold text-slate-400 hover:text-slate-600"
                                    >
                                        Hủy chỉnh sửa
                                    </button>
                                )}
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div >
    );
};

export default MedicineMgmtModal;
