import React from 'react';
import { X, FileText, User, Calendar, Stethoscope, Printer } from 'lucide-react';

const PrescriptionModal = ({ prescription, onClose }) => {
    if (!prescription) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
            <div className="bg-white w-full max-w-2xl rounded-lg border border-slate-200 overflow-hidden flex flex-col">
                <div className="p-6 border-b flex justify-between items-center bg-slate-50">
                    <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                        <FileText className="h-6 w-6 text-primary" />
                        Đơn thuốc điện tử
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-all">
                        <X className="h-6 w-6 text-slate-500" />
                    </button>
                </div>

                <div className="p-8 space-y-8 overflow-y-auto">
                    {/* Header Info */}
                    <div className="grid grid-cols-2 gap-6 bg-slate-50 p-6 rounded-lg border border-slate-100">
                        <div className="space-y-1">
                            <p className="text-[10px] font-semibold text-slate-400 uppercase">Ngày kê đơn</p>
                            <div className="flex items-center gap-2 text-slate-700">
                                <Calendar className="h-4 w-4" />
                                <span className="font-semibold">{new Date(prescription.created_at).toLocaleDateString('vi-VN')}</span>
                            </div>
                        </div>
                        <div className="space-y-1">
                            <p className="text-[10px] font-semibold text-slate-400 uppercase">Bác sĩ điều trị</p>
                            <div className="flex items-center gap-2 text-slate-700">
                                <Stethoscope className="h-4 w-4" />
                                <span className="font-semibold">{prescription.doctor_name}</span>
                            </div>
                        </div>
                    </div>

                    {/* Diagnosis */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-3">Chẩn đoán</h3>
                        <p className="text-2xl font-bold text-slate-900">{prescription.diagnosis}</p>
                    </div>

                    {/* Medicines Table */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-4">Chỉ định dùng thuốc</h3>
                        <div className="border border-slate-100 rounded-lg overflow-hidden">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 border-b border-slate-100">
                                    <tr>
                                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Tên thuốc</th>
                                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-center">Số lượng</th>
                                        <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Liều dùng</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {prescription.medicines?.map((med, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50/30 transition-all">
                                            <td className="px-6 py-4">
                                                <p className="font-semibold text-slate-800">{med.medicine_name}</p>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className="inline-block px-3 py-1 bg-slate-100 rounded-md font-semibold text-slate-700">{med.quantity} {med.unit}</span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">{med.dosage}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="p-8 border-t bg-slate-50 flex justify-between items-center">
                    <p className="text-slate-400 text-xs italic">* Vui lòng xuất trình đơn thuốc này khi mua thuốc tại quầy.</p>
                    <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-md font-semibold hover:bg-slate-800 transition-all">
                        <Printer className="h-5 w-5" />
                        In đơn thuốc
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PrescriptionModal;
