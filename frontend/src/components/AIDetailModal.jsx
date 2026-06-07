import React from 'react';
import { X, Activity, Info, ShieldAlert, CheckCircle } from 'lucide-react';

const AIDetailModal = ({ prediction, onClose }) => {
    if (!prediction) return null;

    const getLevelColor = (level) => {
        switch (level) {
            case 'Cao': return 'text-red-600 bg-red-100 border-red-200';
            case 'Trung bình': return 'text-amber-600 bg-amber-100 border-amber-200';
            default: return 'text-green-600 bg-green-100 border-green-200';
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
            <div className="bg-white w-full max-w-2xl rounded-lg border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
                <div className="p-6 border-b flex justify-between items-center bg-slate-50">
                    <div className="flex items-center gap-2">
                        <Activity className="h-5 w-5 text-primary" />
                        <h2 className="text-xl font-bold text-slate-800">Chi tiết Phân tích AI</h2>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-all">
                        <X className="h-6 w-6 text-slate-500" />
                    </button>
                </div>

                <div className="p-8 overflow-y-auto space-y-8">
                    <div className="flex items-start gap-4 p-6 rounded-lg bg-slate-50 border border-slate-100">
                        <ShieldAlert className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Chẩn đoán dự kiến</p>
                            <h3 className="text-2xl font-black text-slate-900">{prediction.disease}</h3>
                            <span className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold border ${getLevelColor(prediction.level)}`}>
                                Mức độ nguy cơ: {prediction.level}
                            </span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-slate-800 font-bold border-l-4 border-primary pl-4">
                            <Info className="h-5 w-5" />
                            <h4>Lời khuyên chuyên gia</h4>
                        </div>
                        <p className="text-slate-600 leading-relaxed font-medium pl-4">
                            {prediction.advice}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-lg bg-blue-50 border border-blue-100">
                            <h5 className="text-xs font-bold text-blue-600 uppercase mb-2">Lưu ý</h5>
                            <p className="text-sm text-blue-800">Kết quả này được xử lý bởi AI dựa trên triệu chứng bạn cung cấp. Luôn tham khảo ý kiến bác sĩ chuyên môn.</p>
                        </div>
                        <div className="p-4 rounded-lg bg-green-50 border border-green-100">
                            <h5 className="text-xs font-bold text-green-600 uppercase mb-2">Next Step</h5>
                            <p className="text-sm text-green-800">Bạn có thể dùng kết quả này để trao đổi kỹ hơn với bác sĩ trong buổi khám.</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t bg-slate-50 flex justify-end">
                    <button
                        onClick={onClose}
                        className="bg-slate-900 text-white px-8 py-3 rounded-lg font-bold hover:bg-slate-800 transition-all"
                    >
                        Đã hiểu
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AIDetailModal;
