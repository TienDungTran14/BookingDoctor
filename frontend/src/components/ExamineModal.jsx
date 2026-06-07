import React, { useState, useEffect } from 'react';
import { formatDate } from '../utils/format';
import { X, Search, Plus, Trash2, Activity, FlaskConical, Stethoscope, Clock, Check, User, AlertCircle, ChevronLeft, CheckCircle2, XCircle } from 'lucide-react';
import axios from 'axios';

const ExamineModal = ({ appointment, onClose, onComplete }) => {
    const [diagnosis, setDiagnosis] = useState('');
    const [medicines, setMedicines] = useState([]);
    const [availableMedicines, setAvailableMedicines] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState(null); // { type: 'success'|'error', msg: string }

    const showToast = (type, msg) => {
        setToast({ type, msg });
        setTimeout(() => setToast(null), 3500);
    };

    useEffect(() => {
        fetchMedicines();
        const pred = appointment.ai_prediction
            ? (typeof appointment.ai_prediction === 'string'
                ? JSON.parse(appointment.ai_prediction)
                : appointment.ai_prediction)
            : null;
        setDiagnosis(pred?.disease || '');
    }, []);

    const fetchMedicines = async () => {
        try {
            const res = await axios.get('/api/medicines');
            setAvailableMedicines(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const addMedicine = (med) => {
        if (!medicines.find(m => m.id === med.id)) {
            setMedicines([...medicines, { ...med, medicine_id: med.id, dosage: '', quantity: 1 }]);
        }
        setSearch('');
    };

    const removeMedicine = (id) => {
        setMedicines(medicines.filter(m => m.id !== id));
    };

    const updateMed = (id, field, value) => {
        setMedicines(medicines.map(m => m.id === id ? { ...m, [field]: value } : m));
    };

    const handleSubmit = async () => {
        if (!diagnosis) return showToast('error', 'Vui lòng nhập kết luận bệnh trước khi hoàn tất.');
        if (medicines.length === 0) return showToast('error', 'Vui lòng thêm ít nhất 1 loại thuốc.');
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            await axios.post('/api/prescriptions', {
                appointment_id: appointment.id,
                patient_id: appointment.patient_id,
                diagnosis,
                medicines
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            showToast('success', 'Đơn thuốc đã được lưu thành công!');
            setTimeout(() => onComplete(), 1500);
        } catch (err) {
            showToast('error', 'Lỗi: ' + (err.response?.data?.message || 'Không thể lưu đơn thuốc.'));
        } finally {
            setLoading(false);
        }
    };

    const filteredMeds = availableMedicines.filter(
        m => m.name.toLowerCase().includes(search.toLowerCase()) && !medicines.find(sel => sel.id === m.id)
    );

    return (
        <div className="fixed inset-0 z-50 bg-slate-50 flex flex-col animate-in fade-in duration-300">

            {/* ── Toast ───────────────────────────────────── */}
            {toast && (
                <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-[999] flex items-center gap-3 px-5 py-3.5 rounded-lg shadow-md font-semibold text-sm animate-in slide-in-from-top-4 duration-300 ${toast.type === 'success'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-red-600 text-white'
                    }`}>
                    {toast.type === 'success'
                        ? <CheckCircle2 className="h-5 w-5 shrink-0" />
                        : <XCircle className="h-5 w-5 shrink-0" />}
                    {toast.msg}
                </div>
            )}

            {/* ── Top Bar ─────────────────────────────────── */}
            <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between shrink-0 shadow-sm">
                <div className="flex items-center gap-4">
                    <button
                        onClick={onClose}
                        className="flex items-center gap-2 text-slate-400 hover:text-slate-700 font-semibold text-sm transition-all group"
                    >
                        <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                        Quay lại
                    </button>
                    <div className="w-px h-5 bg-slate-200" />
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-md flex items-center justify-center">
                            <Stethoscope className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                            <h1 className="font-semibold text-slate-800 text-sm leading-none">Khu vực khám bệnh</h1>
                            <p className="text-slate-400 text-[10px] font-medium mt-0.5">
                                Bệnh nhân: <span className="text-slate-600 font-semibold">{appointment.patient_name}</span>
                            </p>
                        </div>
                    </div>
                    <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-700 text-[9px] font-bold uppercase tracking-widest rounded-full border border-emerald-200 animate-pulse">
                        Live
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-slate-500 font-semibold text-sm hover:bg-slate-100 rounded-md transition-all"
                    >
                        Hủy
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="flex items-center gap-2 bg-slate-900 hover:bg-primary text-white px-5 py-2.5 rounded-md font-semibold text-sm transition-all shadow-sm disabled:opacity-50"
                    >
                        <Check className="h-4 w-4" />
                        {loading ? 'Đang lưu...' : 'Hoàn tất & Gửi đơn'}
                    </button>
                </div>
            </header>

            {/* ── Main Body ───────────────────────────────── */}
            <div className="flex grow overflow-hidden">

                {/* Left Panel: Patient Info + Diagnosis */}
                <aside className="w-80 shrink-0 border-r border-slate-200 bg-white flex flex-col overflow-y-auto">
                    {/* Patient card */}
                    <div className="p-6 border-b border-slate-100">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Thông tin ca khám</p>
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center font-bold text-primary text-lg">
                                {appointment.patient_name[0]}
                            </div>
                            <div>
                                <p className="font-semibold text-slate-800 text-sm">{appointment.patient_name}</p>
                                <p className="text-[10px] text-slate-400 font-semibold uppercase">#P-{appointment.id}</p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <InfoRow
                                icon={<Activity className="h-3.5 w-3.5 text-primary" />}
                                label="Triệu chứng"
                                value={appointment.symptoms || 'Không có triệu chứng'}
                            />
                            <InfoRow
                                icon={<Clock className="h-3.5 w-3.5 text-blue-500" />}
                                label="Ca khám"
                                value={`${appointment.slot_time} · ${formatDate(appointment.appointment_date)}`}
                            />
                            {appointment.type && (
                                <InfoRow
                                    icon={<User className="h-3.5 w-3.5 text-slate-400" />}
                                    label="Loại"
                                    value={appointment.type === 'vip' ? 'VIP' : 'Standard'}
                                />
                            )}
                        </div>
                    </div>

                    {/* Diagnosis section */}
                    <div className="p-6 grow flex flex-col">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                            Kết luận bệnh
                        </p>
                        <textarea
                            className="grow w-full p-4 rounded-md border border-slate-200 focus:border-primary outline-none transition-all text-sm font-medium text-slate-800 bg-slate-50 focus:bg-white resize-none min-h-[180px]"
                            placeholder="Nhập kết luận & chẩn đoán bệnh..."
                            value={diagnosis}
                            onChange={e => setDiagnosis(e.target.value)}
                        />
                        {!diagnosis && (
                            <p className="flex items-center gap-1.5 text-amber-500 text-[10px] font-semibold mt-2">
                                <AlertCircle className="h-3 w-3" />
                                Bắt buộc điền trước khi hoàn tất
                            </p>
                        )}
                    </div>
                </aside>

                {/* Right Panel: Prescription */}
                <main className="grow p-8 overflow-y-auto">
                    <div className="max-w-2xl mx-auto space-y-6">

                        {/* Section header */}
                        <div className="flex items-center gap-2">
                            <FlaskConical className="h-4 w-4 text-slate-400" />
                            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Kê đơn thuốc
                            </h2>
                            {medicines.length > 0 && (
                                <span className="ml-auto px-2 py-0.5 bg-primary text-white text-[9px] font-semibold rounded-full">
                                    {medicines.length} thuốc
                                </span>
                            )}
                        </div>

                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input
                                className="w-full pl-11 pr-4 py-3.5 rounded-md border border-slate-200 bg-white focus:border-primary outline-none text-sm font-medium text-slate-700 transition-all shadow-sm"
                                placeholder="Tìm tên thuốc..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                            {search && filteredMeds.length > 0 && (
                                <div className="absolute top-full left-0 w-full bg-white border border-slate-200 rounded-md shadow-md mt-1.5 z-10 overflow-hidden">
                                    {filteredMeds.slice(0, 6).map(m => (
                                        <button
                                            key={m.id}
                                            onClick={() => addMedicine(m)}
                                            className="w-full text-left px-4 py-3 hover:bg-slate-50 flex justify-between items-center border-b border-slate-50 last:border-0 transition-colors"
                                        >
                                            <span className="font-semibold text-slate-800 text-sm">{m.name}</span>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] font-semibold text-slate-400">{m.unit}</span>
                                                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${m.stock_quantity < 10 ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-500'}`}>
                                                    Tồn: {m.stock_quantity}
                                                </span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                            {search && filteredMeds.length === 0 && (
                                <div className="absolute top-full left-0 w-full bg-white border border-slate-200 rounded-md shadow-md mt-1.5 z-10 px-4 py-3 text-sm text-slate-400 font-medium">
                                    Không tìm thấy thuốc
                                </div>
                            )}
                        </div>

                        {/* Medicine list */}
                        <div className="space-y-3">
                            {medicines.map((med, idx) => (
                                <div
                                    key={med.id}
                                    className="bg-white border border-slate-200 rounded-md p-5 flex items-start gap-4 shadow-sm animate-in slide-in-from-top-2 duration-300"
                                >
                                    {/* number */}
                                    <div className="w-7 h-7 shrink-0 rounded-md bg-primary/10 text-primary text-xs font-bold flex items-center justify-center mt-0.5">
                                        {idx + 1}
                                    </div>
                                    <div className="grow min-w-0 space-y-3">
                                        <p className="font-semibold text-slate-800 text-sm">{med.name}
                                            <span className="ml-2 text-[10px] font-semibold text-slate-400">{med.unit}</span>
                                        </p>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Liều dùng</label>
                                                <input
                                                    className="w-full px-3 py-2 rounded-md border border-slate-200 bg-slate-50 focus:bg-white focus:border-primary outline-none text-sm font-medium transition-all"
                                                    placeholder="VD: 2 viên/ngày, sau ăn"
                                                    value={med.dosage}
                                                    onChange={e => updateMed(med.id, 'dosage', e.target.value)}
                                                />
                                            </div>
                                            <div>
                                                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Số lượng</label>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    className="w-full px-3 py-2 rounded-md border border-slate-200 bg-slate-50 focus:bg-white focus:border-primary outline-none text-sm font-medium transition-all text-center"
                                                    value={med.quantity}
                                                    onChange={e => updateMed(med.id, 'quantity', parseInt(e.target.value) || 1)}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => removeMedicine(med.id)}
                                        className="p-2 rounded-md text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}

                            {medicines.length === 0 && (
                                <div className="border-2 border-dashed border-slate-200 rounded-md py-16 flex flex-col items-center justify-center text-slate-400 bg-white/50">
                                    <Plus className="h-8 w-8 mb-3 opacity-20" />
                                    <p className="text-xs font-semibold uppercase tracking-widest">Tìm và thêm thuốc phía trên</p>
                                </div>
                            )}
                        </div>

                        {/* Summary bar */}
                        {medicines.length > 0 && (
                            <div className="bg-white border border-slate-200 rounded-md p-4 flex items-center justify-between animate-in slide-in-from-bottom-2 duration-300">
                                <span className="text-sm text-slate-500 font-medium">
                                    Đơn thuốc gồm <span className="font-semibold text-slate-800">{medicines.length}</span> loại
                                </span>
                                <button
                                    onClick={handleSubmit}
                                    disabled={loading || !diagnosis}
                                    className="flex items-center gap-2 bg-slate-900 hover:bg-primary text-white px-5 py-2.5 rounded-md font-semibold text-sm transition-all shadow-md disabled:opacity-50"
                                >
                                    <Check className="h-4 w-4" />
                                    {loading ? 'Đang lưu...' : 'Hoàn tất & Gửi đơn'}
                                </button>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

const InfoRow = ({ icon, label, value }) => (
    <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-md">
        <div className="mt-0.5 shrink-0">{icon}</div>
        <div>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">{label}</p>
            <p className="text-slate-700 text-sm font-semibold leading-snug">{value}</p>
        </div>
    </div>
);

export default ExamineModal;
