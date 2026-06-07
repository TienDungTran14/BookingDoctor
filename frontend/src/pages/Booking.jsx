import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Stethoscope, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import axios from 'axios';

const Booking = () => {
    const [departments, setDepartments] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [selectedDept, setSelectedDept] = useState(null);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [appointmentDate, setAppointmentDate] = useState('');
    const [slot, setSlot] = useState('');
    const [symptoms, setSymptoms] = useState('');
    const [type, setType] = useState('normal');
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        fetchDepartments();
    }, []);

    useEffect(() => {
        if (selectedDept) fetchDoctors(selectedDept.id);
    }, [selectedDept]);

    const fetchDepartments = async () => {
        try {
            const res = await axios.get('/api/departments');
            setDepartments(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchDoctors = async (deptId) => {
        try {
            const res = await axios.get(`/api/doctors/department/${deptId}`);
            setDoctors(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleBooking = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            await axios.post('/api/appointments', {
                department_id: selectedDept.id,
                doctor_id: selectedDoctor?.id,
                symptoms,
                appointment_date: appointmentDate,
                slot_time: slot,
                type
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSuccess(true);
        } catch (err) {
            alert('Đã có lỗi xảy ra. Vui lòng thử lại.');
        } finally {
            setLoading(false);
        }
    };

    const timeSlots = ['08:00', '09:00', '10:00', '11:00', '13:30', '14:30', '15:30', '16:30'];

    if (success) {
        return (
            <div className="max-w-xl mx-auto py-20 px-4 text-center">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 className="h-12 w-12" />
                </div>
                <h1 className="text-3xl font-semibold text-slate-900 mb-4">Đặt lịch thành công!</h1>
                <p className="text-slate-500 mb-10 text-lg font-medium">Lịch hẹn của bạn đã được tiếp nhận. Chúng tôi sẽ thông báo cho bạn ngay khi bác sĩ xác nhận ca khám.</p>
                <button
                    onClick={() => window.location.href = '/patient'}
                    className="bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-secondary transition-all"
                >
                    Trở về Dashboard
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="flex items-center justify-between mb-12">
                <h1 className="text-4xl font-semibold text-slate-900 tracking-tight">Đặt lịch khám</h1>
                <div className="flex items-center space-x-2">
                    {[1, 2, 3].map((s) => (
                        <div key={s} className={`w-10 h-2 rounded-full transition-all ${step >= s ? 'bg-primary' : 'bg-slate-200'}`} />
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-8">
                    {/* Step 1: Dept & Doctor */}
                    {step === 1 && (
                        <div className="space-y-8 animate-in fade-in duration-500">
                            <section>
                                <h2 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-full bg-primary text-white inline-flex items-center justify-center text-sm font-semibold">1</span>
                                    Chọn chuyên khoa
                                </h2>
                                <div className="grid grid-cols-2 gap-4">
                                    {departments.map((dept) => (
                                        <button
                                            key={dept.id}
                                            onClick={() => { setSelectedDept(dept); setSelectedDoctor(null); }}
                                            className={`p-6 rounded-lg border-2 text-left transition-all ${selectedDept?.id === dept.id ? 'border-primary bg-primary/5 ring-4 ring-primary/5' : 'border-slate-100 hover:border-slate-200 bg-white'
                                                }`}
                                        >
                                            <h3 className="font-bold text-slate-900">{dept.name}</h3>
                                            <p className="text-xs text-slate-500 mt-1 line-clamp-1">{dept.description}</p>
                                        </button>
                                    ))}
                                </div>
                            </section>

                            {selectedDept && (
                                <section>
                                    <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                                        <span className="w-8 h-8 rounded-full bg-primary text-white inline-flex items-center justify-center text-sm">2</span>
                                        Chọn bác sĩ (Tùy chọn)
                                    </h2>
                                    <div className="grid grid-cols-1 gap-4">
                                        {doctors.map((doc) => (
                                            <button
                                                key={doc.id}
                                                onClick={() => setSelectedDoctor(doc)}
                                                className={`p-4 rounded-lg border-2 text-left transition-all flex items-center gap-4 ${selectedDoctor?.id === doc.id ? 'border-primary bg-primary/5 ring-4 ring-primary/5' : 'border-slate-100 hover:border-slate-200 bg-white'
                                                    }`}
                                            >
                                                <div className="w-16 h-16 rounded-full bg-slate-200 bg-cover bg-center" style={{ backgroundImage: `url(${doc.image || 'https://via.placeholder.com/150'})` }} />
                                                <div className="grow">
                                                    <h3 className="font-semibold text-slate-900">{doc.full_name}</h3>
                                                    <p className="text-sm text-slate-500 font-medium">{doc.experience} năm kinh nghiệm</p>
                                                </div>
                                                <div className="flex items-center gap-1 text-amber-500">
                                                    <Star className="h-4 w-4 fill-current" />
                                                    <span className="text-sm font-bold">5.0</span>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>
                    )}

                    {/* Step 2: Date & Time */}
                    {step === 2 && (
                        <div className="space-y-8 animate-in fade-in duration-500">
                            <section>
                                <h2 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-full bg-primary text-white inline-flex items-center justify-center text-sm font-semibold">3</span>
                                    Thời gian khám
                                </h2>
                                <div className="bg-white p-8 rounded-lg border border-slate-100 shadow-sm space-y-8">
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-3">Chọn ngày</label>
                                        <input
                                            type="date"
                                            className="w-full p-4 rounded-lg border border-slate-200 outline-none focus:border-primary"
                                            value={appointmentDate}
                                            onChange={(e) => setAppointmentDate(e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-3">Chọn khung giờ</label>
                                        <div className="grid grid-cols-4 gap-3">
                                            {timeSlots.map((t) => (
                                                <button
                                                    key={t}
                                                    onClick={() => setSlot(t)}
                                                    className={`py-3 rounded-lg border-2 font-medium transition-all ${slot === t ? 'bg-primary border-primary text-white shadow-lg' : 'border-slate-100 hover:border-slate-200 text-slate-600'
                                                        }`}
                                                >
                                                    {t}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>
                    )}

                    {/* Step 3: Symptoms & Type */}
                    {step === 3 && (
                        <div className="space-y-8 animate-in fade-in duration-500">
                            <section>
                                <h2 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-full bg-primary text-white inline-flex items-center justify-center text-sm font-semibold">4</span>
                                    Thông tin bổ sung
                                </h2>
                                <div className="bg-white p-8 rounded-lg border border-slate-100 shadow-sm space-y-8">
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-3">Mô tả triệu chứng</label>
                                        <textarea
                                            className="w-full p-4 rounded-lg border border-slate-200 outline-none focus:border-primary min-h-[120px]"
                                            placeholder="Hãy mô tả tình trạng sức khỏe của bạn hiện tại..."
                                            value={symptoms}
                                            onChange={(e) => setSymptoms(e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-3">Loại dịch vụ</label>
                                        <div className="flex gap-4">
                                            {['normal', 'vip'].map((v) => (
                                                <button
                                                    key={v}
                                                    onClick={() => setType(v)}
                                                    className={`flex-1 py-4 rounded-lg border-2 font-bold uppercase tracking-wider transition-all ${type === v ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 text-slate-400'
                                                        }`}
                                                >
                                                    Khám {v}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>
                    )}

                    <div className="flex justify-between pt-8">
                        <button
                            disabled={step === 1}
                            onClick={() => setStep(step - 1)}
                            className="px-8 py-4 rounded-lg font-semibold text-slate-500 disabled:opacity-30"
                        >
                            Quay lại
                        </button>
                        {step < 3 ? (
                            <button
                                disabled={(step === 1 && !selectedDept) || (step === 2 && (!appointmentDate || !slot))}
                                onClick={() => setStep(step + 1)}
                                className="bg-primary text-white px-10 py-4 rounded-lg font-bold hover:bg-secondary transition-all flex items-center gap-2 shadow-lg shadow-primary/20"
                            >
                                Tiếp tục
                                <ChevronRight className="h-5 w-5" />
                            </button>
                        ) : (
                            <button
                                onClick={handleBooking}
                                disabled={loading || !symptoms}
                                className="bg-primary text-white px-10 py-4 rounded-lg font-semibold hover:bg-secondary transition-all flex items-center gap-2 shadow-lg shadow-primary/20"
                            >
                                {loading ? 'Đang xử lý...' : 'Xác nhận đặt lịch'}
                            </button>
                        )}
                    </div>
                </div>

                {/* Sidebar Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-white p-8 rounded-lg border border-slate-100 shadow-sm sticky top-24">
                        <h3 className="text-lg font-semibold text-slate-900 mb-6">Tóm tắt đặt lịch</h3>
                        <div className="space-y-6 font-medium">
                            <div className="flex items-start gap-3">
                                <Stethoscope className="h-5 w-5 text-primary mt-1" />
                                <div>
                                    <p className="text-xs text-slate-400 font-semibold uppercase">Chuyên khoa</p>
                                    <p className="font-semibold text-slate-700">{selectedDept?.name || 'Chưa chọn'}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <User className="h-5 w-5 text-primary mt-1" />
                                <div>
                                    <p className="text-xs text-slate-400 font-semibold uppercase">Bác sĩ</p>
                                    <p className="font-semibold text-slate-700">{selectedDoctor?.full_name || 'Hệ thống tự gán'}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Calendar className="h-5 w-5 text-primary mt-1" />
                                <div>
                                    <p className="text-xs text-slate-400 font-semibold uppercase">Thời gian</p>
                                    <p className="font-semibold text-slate-700 text-sm">
                                        {appointmentDate ? `${appointmentDate} lúc ${slot || '--:--'}` : 'Chưa chọn'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Booking;
