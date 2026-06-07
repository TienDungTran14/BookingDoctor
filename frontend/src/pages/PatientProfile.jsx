import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Camera, Shield, Save } from 'lucide-react';

const PatientProfile = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const [formData, setFormData] = useState({
        full_name: user.full_name || '',
        email: user.email || '',
        phone: '090 123 4567', // Static for now
        address: '123 Đường ABC, Quận 1, TP.HCM',
        dob: '1995-05-15'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        // Logic to save profile...
        alert('Đã cập nhật thông tin cá nhân thành công!');
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="mb-10 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Hồ sơ cá nhân</h1>
                    <p className="text-slate-500">Quản lý thông tin tài khoản và bệnh án điện tử của bạn.</p>
                </div>
                <div className="flex -space-x-2">
                    <div className="h-10 w-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center">
                        <Shield className="h-5 w-5 text-primary" />
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 items-stretch">
                {/* Profile Card */}
                <div className="md:col-span-1">
                    <div className="bg-white p-8 rounded-lg border border-slate-200 text-center relative overflow-hidden h-full flex flex-col justify-center">
                        {/* <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-br from-primary/20 to-secondary/20"></div> */}
                        <div className="relative mt-8">
                            <div className="h-24 w-24 rounded-full bg-slate-900 mx-auto flex items-center justify-center text-white text-3xl font-bold border border-slate-700 relative group">
                                {formData.full_name.charAt(0)}
                                <button className="absolute -bottom-2 -right-2 p-2 bg-primary text-white rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Camera className="h-4 w-4" />
                                </button>
                            </div>
                            <h2 className="mt-6 text-xl font-bold text-slate-900">{formData.full_name}</h2>
                            <p className="text-sm font-bold text-primary uppercase tracking-widest mt-1">Bệnh nhân</p>
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-50 space-y-4">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-400">ID Bệnh nhân</span>
                                <span className="font-mono font-bold text-slate-700">#BN-00{user.id}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-400">Thành viên từ</span>
                                <span className="font-bold text-slate-700">Th4 2026</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form Section */}
                <div className="md:col-span-2">
                    <div className="bg-white rounded-lg border border-slate-100 shadow-sm p-8 space-y-8 h-full">
                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Họ và tên</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                                    <input
                                        type="text"
                                        name="full_name"
                                        className="w-full pl-12 pr-4 py-3.5 rounded-lg bg-slate-50 border border-transparent focus:border-primary focus:bg-white outline-none transition-all font-medium"
                                        value={formData.full_name}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Địa chỉ Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                                    <input
                                        type="email"
                                        name="email"
                                        className="w-full pl-12 pr-4 py-3.5 rounded-lg bg-slate-50 border border-transparent focus:border-primary focus:bg-white outline-none transition-all font-medium disabled:opacity-50"
                                        value={formData.email}
                                        disabled
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Số điện thoại</label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                                    <input
                                        type="tel"
                                        name="phone"
                                        className="w-full pl-12 pr-4 py-3.5 rounded-lg bg-slate-50 border border-transparent focus:border-primary focus:bg-white outline-none transition-all font-medium"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Ngày sinh</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                                    <input
                                        type="date"
                                        name="dob"
                                        className="w-full pl-12 pr-4 py-3.5 rounded-lg bg-slate-50 border border-transparent focus:border-primary focus:bg-white outline-none transition-all font-medium"
                                        value={formData.dob}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Địa chỉ thường trú</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                                <input
                                    type="text"
                                    name="address"
                                    className="w-full pl-12 pr-4 py-3.5 rounded-lg bg-slate-50 border border-transparent focus:border-primary focus:bg-white outline-none transition-all font-medium"
                                    value={formData.address}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-50">
                            <button
                                onClick={handleSave}
                                className="w-full sm:w-auto bg-primary text-white px-10 py-4 rounded-lg font-bold hover:bg-secondary transition-all flex items-center justify-center gap-2"
                            >
                                <Save className="h-5 w-5" />
                                Lưu thay đổi
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientProfile;
