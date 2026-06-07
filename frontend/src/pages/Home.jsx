import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ArrowRight, Star } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col bg-slate-50/30">
            {/* Hero Section */}
            <section className="relative pt-12 pb-20 lg:pt-12 lg:pb-20 overflow-hidden">
                {/* Background Accents */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden z-0">
                    <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-[20%] left-[-5%] w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl"></div>
                </div>

                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2 text-center lg:text-left">
                            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-md border border-slate-100 text-primary px-4 py-2 rounded-md mb-8 font-medium text-sm shadow-sm animate-bounce-slow">
                                <Zap className="h-4 w-4 fill-primary" />
                                <span>Health-Tech Innovation 2026</span>
                            </div>
                            <h1 className="text-4xl lg:text-6xl font-medium text-slate-900 leading-[1.1] mb-8 tracking-tight">
                                Hệ sinh thái Y tế <br />
                                <span className="text-primary">Số hóa Toàn diện</span>
                            </h1>
                            <p className="text-lg lg:text-xl text-slate-600 mb-12 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                                Trải nghiệm dịch vụ chăm sóc sức khỏe chuẩn 5 sao với trợ lý AI thông minh, đội ngũ bác sĩ đầu ngành và quy trình không giấy tờ.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                                <Link
                                    to="/patient/booking"
                                    className="bg-primary text-white px-8 py-4 rounded-lg font-medium text-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-3 group"
                                >
                                    <span>Đặt lịch ngay</span>
                                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link
                                    to="/patient/ai-diagnosis"
                                    className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-10 py-5 rounded-lg font-medium text-lg hover:border-primary/20 hover:bg-slate-50 transition-all flex items-center justify-center gap-3 active:scale-95"
                                >
                                    <span>Tư vấn AI</span>
                                </Link>
                            </div>

                            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                                <div className="flex flex-col items-center lg:items-start">
                                    <span className="text-xl font-semibold text-slate-900">50k+</span>
                                    <span className="text-[10px] font-medium uppercase tracking-widest text-slate-500">Bệnh nhân</span>
                                </div>
                                <div className="w-px h-8 bg-slate-200"></div>
                                <div className="flex flex-col items-center lg:items-start">
                                    <span className="text-xl font-semibold text-slate-900">200+</span>
                                    <span className="text-[10px] font-medium uppercase tracking-widest text-slate-500">Bác sĩ chuyên khoa</span>
                                </div>
                                <div className="w-px h-8 bg-slate-200"></div>
                                <div className="flex flex-col items-center lg:items-start">
                                    <span className="text-xl font-semibold text-slate-900">4.9/5</span>
                                    <div className="flex items-center gap-0.5">
                                        {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-2 w-2 fill-amber-400 text-amber-400" />)}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:w-1/2 relative">
                            <div className="text-white border border-slate-100 rounded-lg relative overflow-hidden">
                                <img
                                    src="/premium_medical_hero.png"
                                    alt="Medical Hero"
                                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 to-transparent"></div>
                            </div>

                            {/* Decorative Elements */}
                            <div className="absolute -top-10 -right-10 h-32 w-32 bg-secondary/10 rounded-full blur-3xl"></div>
                            <div className="absolute -bottom-10 -left-10 h-40 w-40 bg-primary/10 rounded-full blur-3xl"></div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-32 relative bg-white rounded-lg mx-4 border border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
                        <div className="max-w-2xl">
                            <h2 className="text-sm font-medium text-primary uppercase tracking-[0.3em] mb-4">Core Values</h2>
                            <h3 className="text-3xl lg:text-4xl font-medium text-slate-900 tracking-tight leading-tight">
                                Tại sao chọn <br /> Smart Clinic?
                            </h3>
                        </div>
                        <p className="text-lg text-slate-500 max-w-md font-medium leading-relaxed">
                            Chúng tôi tái định nghĩa trải nghiệm y tế truyền thống bằng sự kết hợp giữa kiến thức chuyên môn và AI đỉnh cao.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10">
                        <FeatureCard
                            title="Tư vấn Sơ bộ AI"
                            desc="Công cụ chẩn đoán sử dụng mô hình Gemini 1.5, giúp bạn định hướng sức khỏe ngay tại nhà."
                        />
                        <FeatureCard
                            title="Chăm sóc Tận tâm"
                            desc="Đội ngũ bác sĩ không chỉ giỏi chuyên môn mà còn thấu hiểu tâm lý từng bệnh nhân."
                        />
                        <FeatureCard
                            title="Hồ sơ Bảo mật"
                            desc="Toàn bộ lịch sử khám bệnh và đơn thuốc được lưu trữ an toàn trên nền tảng Cloud."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ title, desc }) => (
    <div className="group bg-slate-50 p-10 rounded-lg border border-slate-100 hover:bg-white hover:border-primary/30 transition-all duration-500 cursor-default">
        <h4 className="text-2xl font-semibold text-slate-900 mb-4 tracking-tight">{title}</h4>
        <p className="text-slate-500 leading-relaxed font-medium">{desc}</p>
        <div className="mt-8 flex items-center gap-4 text-primary font-semibold text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500">
            Tìm hiểu thêm <ArrowRight className="h-4 w-4" />
        </div>
    </div>
);

export default Home;
