import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Activity, FileText, ChevronRight, AlertCircle, Eye } from 'lucide-react';
import { formatDate } from '../utils/format';
import axios from 'axios';
import PrescriptionModal from '../components/PrescriptionModal';
import AIDetailModal from '../components/AIDetailModal';

const PatientDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPrescription, setSelectedPrescription] = useState(null);
    const [selectedAIResult, setSelectedAIResult] = useState(null);
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/appointments/my', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setAppointments(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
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
            alert('Chưa có đơn thuốc cho ca khám này.');
        }
    };

    const completedAppointments = appointments.filter(a => a.status === 'completed');
    const lastExamDate = completedAppointments.length > 0
        ? formatDate(completedAppointments[0].appointment_date)
        : 'Chưa có';
    const totalPrescriptions = completedAppointments.length;

    return (
        <div className="max-w-[1400px] mx-auto px-4 pt-8 pb-16">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-slate-900">Xin chào, {user.full_name}</h1>
                    <p className="text-slate-500 mt-1 font-medium">Chào mừng bạn quay lại hệ thống quản lý sức khỏe.</p>
                </div>
                <div className="flex gap-3">
                    <Link
                        to="/patient/profile"
                        className="bg-white text-slate-700 px-6 py-3 rounded-lg font-medium border border-slate-200 hover:bg-slate-50 transition-all shadow-sm flex items-center"
                    >
                        Hồ sơ cá nhân
                    </Link>
                    <Link
                        to="/patient/booking"
                        className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-secondary transition-all text-center flex items-center"
                    >
                        Đặt lịch khám mới
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                {/* Statistics or Quick Actions */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-primary p-8 rounded-lg text-white relative overflow-hidden group">
                        <h3 className="text-lg font-medium mb-4 text-white/90">Sức khỏe của bạn</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                                <span className="text-white/80 font-medium">Lần khám gần nhất</span>
                                <span className="font-semibold">{lastExamDate}</span>
                            </div>
                            <div className="flex items-center justify-between bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                                <span className="text-white/80 font-medium">Đơn thuốc hiện tại</span>
                                <span className="font-semibold">{totalPrescriptions.toString().padStart(2, '0')} đơn</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-lg border border-slate-100 shadow-sm">
                        <h3 className="text-lg font-semibold text-slate-900 mb-6">Kết quả AI gần đây</h3>
                        {appointments.filter(a => a.ai_prediction).slice(0, 1).map((app, idx) => {
                            let pred = null;
                            try {
                                pred = typeof app.ai_prediction === 'string' ? JSON.parse(app.ai_prediction) : app.ai_prediction;
                            } catch (e) {
                                console.error("AI parsing error", e);
                            }

                            if (!pred) return null;

                            return (
                                <div key={idx} className="bg-slate-50 p-6 rounded-lg border border-slate-100">
                                    <div className="flex items-center gap-2 text-primary mb-2">
                                        <Activity className="h-4 w-4" />
                                        <span className="text-xs font-semibold uppercase tracking-wider">AI Analysis</span>
                                    </div>
                                    <h4 className="font-semibold text-slate-800 text-lg mb-1">{pred.disease || "Chẩn đoán tổng quát"}</h4>
                                    <p className="text-sm text-slate-500 mb-4 line-clamp-2">{pred.advice || "Bạn nên theo dõi thêm các triệu chứng."}</p>
                                    <div className="flex items-center justify-between border-t border-slate-200/50 pt-4">
                                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded uppercase ${pred.level === 'Cao' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                            Mức độ: {pred.level || 'Thấp'}
                                        </span>
                                        <button
                                            onClick={() => setSelectedAIResult(pred)}
                                            className="text-primary font-semibold text-sm flex items-center gap-1 hover:underline"
                                        >
                                            Xem chi tiết <ChevronRight className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                        {appointments.filter(a => a.ai_prediction).length === 0 && (
                            <p className="text-slate-400 text-sm text-center py-4 italic">Chưa có phân tích nào.</p>
                        )}
                    </div>
                </div>

                {/* Appointments List */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-lg border border-slate-100 shadow-sm overflow-hidden h-full">
                        <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                            <h3 className="text-xl font-semibold text-slate-900">Lịch sử khám bệnh</h3>
                            <span className="text-sm text-slate-400 font-medium">{appointments.length} lần khám</span>
                        </div>

                        <div className="divide-y divide-slate-50">
                            {loading ? (
                                <div className="p-10 text-center text-slate-400">Đang tải dữ liệu...</div>
                            ) : appointments.length > 0 ? (
                                appointments.map((app) => (
                                    <div key={app.id} className="p-8 hover:bg-slate-50/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
                                        <div className="flex items-start gap-6">
                                            <div className={`p-4 rounded-lg ${app.status === 'completed' ? 'bg-green-50 text-green-600' :
                                                app.status === 'confirmed' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'
                                                }`}>
                                                <Calendar className="h-6 w-6" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-slate-800 text-lg">{app.department_name}</h4>
                                                <div className="flex items-center gap-4 mt-2">
                                                    <span className="flex items-center gap-1 text-sm text-slate-500">
                                                        <Clock className="h-4 w-4" /> {formatDate(app.appointment_date)} | {app.slot_time}
                                                    </span>
                                                    <span className="flex items-center gap-1 text-sm text-slate-500">
                                                        <Activity className="h-4 w-4" /> {app.doctor_name || 'Đang chờ gán bác sĩ'}
                                                    </span>
                                                </div>
                                                {app.status === 'completed' && (
                                                    <div className="mt-4 flex gap-2">
                                                        <button
                                                            onClick={() => viewPrescription(app.id)}
                                                            className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-lg text-xs font-semibold text-primary hover:bg-primary/20 transition-all shadow-sm"
                                                        >
                                                            <Eye className="h-3 w-3" /> Xem đơn thuốc điện tử
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <span className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-tighter ${app.status === 'completed' ? 'bg-green-100 text-green-700' :
                                                app.status === 'confirmed' ? 'bg-blue-100 text-blue-700' :
                                                    app.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {app.status}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-20 text-center text-slate-400 italic">
                                    Bạn chưa có lịch hẹn nào. Hãy đặt lịch khám đầu tiên của bạn!
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {selectedPrescription && (
                <PrescriptionModal
                    prescription={selectedPrescription}
                    onClose={() => setSelectedPrescription(null)}
                />
            )}

            {selectedAIResult && (
                <AIDetailModal
                    prediction={selectedAIResult}
                    onClose={() => setSelectedAIResult(null)}
                />
            )}
        </div>
    );
};

export default PatientDashboard;
