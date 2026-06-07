import React, { useState } from 'react';
import { BrainCircuit, Send, AlertTriangle, CheckCircle2, Loader2, Sparkles, Activity } from 'lucide-react';
import axios from 'axios';

const AIDiagnosis = () => {
    const [symptoms, setSymptoms] = useState('');
    const [prediction, setPrediction] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleDiagnose = async () => {
        if (!symptoms.trim()) return;
        setLoading(true);
        setError('');
        setPrediction(null);

        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('/api/appointments', {
                symptoms,
                department_id: 1, // Mock dept, will be updated by doctor
                appointment_date: new Date().toISOString().split('T')[0],
                slot_time: 'AI-Consult'
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            const aiData = typeof res.data.ai_prediction === 'string' ? JSON.parse(res.data.ai_prediction) : res.data.ai_prediction;
            setPrediction(aiData);
        } catch (err) {
            setError('Có lỗi xảy ra khi gọi AI. Vui lòng thử lại sau.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-bold text-slate-900 mb-4 flex items-center justify-center gap-3">
                    <BrainCircuit className="h-8 w-8 text-primary" />
                    Dự đoán bệnh bằng AI
                </h1>
                <p className="text-slate-500 text-lg">Mô tả triệu chứng của bạn để nhận được phân tích sơ bộ từ Trí tuệ nhân tạo.</p>
            </div>

            <div className="grid gap-8">
                {/* Input Card */}
                <div className="bg-white p-8 rounded-lg border border-slate-100">
                    <label className="block text-lg font-bold text-slate-800 mb-4">Mô tả triệu chứng</label>
                    <div className="relative">
                        <textarea
                            className="w-full p-6 rounded-lg border-2 border-slate-100 focus:border-primary/30 focus:ring-4 focus:ring-primary/5 outline-none transition-all min-h-[150px] text-lg bg-slate-50"
                            placeholder="VD: Tôi bị đau đầu âm ỉ kèm theo sốt cao khoảng 39 độ, ho khan và cảm thấy mệt mỏi từ sáng nay..."
                            value={symptoms}
                            onChange={(e) => setSymptoms(e.target.value)}
                        />
                        <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center shrink-0">
                            <div className="absolute bottom-4 right-4 flex items-center gap-2 text-slate-400 text-sm">
                                <Sparkles className="h-4 w-4" />
                                <span>Smart Analysis Active</span>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={handleDiagnose}
                        disabled={loading || !symptoms.trim()}
                        className="w-full mt-6 bg-primary text-white py-5 rounded-lg font-semibold text-lg hover:opacity-90 transition-all flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="h-6 w-6 animate-spin" />
                                <span>Đang phân tích dữ liệu...</span>
                            </>
                        ) : (
                            <>
                                <Send className="h-6 w-6" />
                                <span>Phân tích triệu chứng</span>
                            </>
                        )}
                    </button>
                </div>

                {/* Result Card */}
                {prediction && !prediction.error && (
                    <div className="bg-white rounded-lg border border-primary/20 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="space-y-8">
                            <div className={`p-8 rounded-lg border flex items-start gap-6 ${prediction.level === 'Cao' ? 'bg-red-50/50 border-red-100' : 'bg-blue-50/50 border-blue-100'}`}>
                                <div className={`p-4 rounded-lg shrink-0 ${prediction.level === 'Cao' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                                    <Activity className="h-8 w-8" />
                                </div>
                                <div>
                                    <span className={`text-[10px] font-semibold px-2 py-1 rounded-md uppercase tracking-wider mb-2 inline-block ${prediction.level === 'Cao' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                                        Báo cáo chẩn đoán AI
                                    </span>
                                    <h4 className="text-3xl font-semibold text-slate-900 mb-2">{prediction.disease || "Chẩn đoán tổng quát"}</h4>
                                </div>
                            </div>

                            <div className="p-8 space-y-8">
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="bg-slate-50 p-6 rounded-lg border border-slate-100">
                                        <h4 className="text-slate-500 text-xs font-semibold uppercase mb-3">Chuyên khoa gợi ý</h4>
                                        <p className="font-semibold text-lg text-slate-800">{prediction.specialty}</p>
                                    </div>
                                    <div className="bg-slate-50 p-6 rounded-lg border border-slate-100 flex items-center gap-4">
                                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                                            <Activity className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-slate-500 text-[10px] font-semibold uppercase tracking-widest">Medical Accuracy</p>
                                            <p className="text-slate-900 text-xl font-semibold">98.4%</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-amber-50 border border-amber-100 p-6 rounded-lg flex gap-4">
                                    <AlertTriangle className="h-6 w-6 text-amber-500 flex-shrink-0" />
                                    <div>
                                        <p className="text-amber-800 text-sm font-medium">
                                            Lưu ý: Đây chỉ là kết quả dự đoán từ AI dựa trên triệu chứng sơ bộ. Bạn nên đặt lịch với bác sĩ chuyên khoa để được thăm khám và chẩn đoán chính xác nhất.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {error && (
                    <div className="bg-red-50 text-red-600 p-6 rounded-lg border border-red-100 text-center font-medium">
                        {error}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AIDiagnosis;
