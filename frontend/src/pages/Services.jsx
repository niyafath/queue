import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HiClock, HiArrowRight } from 'react-icons/hi';
import {
    FaIdCard, FaFileAlt, FaAward, FaWallet, FaCreditCard, FaMapMarkerAlt
} from 'react-icons/fa';

const API = 'http://localhost:5000/api';

const iconMap = {
    IdCard: FaIdCard,
    FileText: FaFileAlt,
    Award: FaAward,
    Wallet: FaWallet,
    CreditCard: FaCreditCard,
    MapPin: FaMapMarkerAlt,
};

const colorMap = [
    'from-blue-500 to-blue-700',
    'from-emerald-500 to-emerald-700',
    'from-violet-500 to-violet-700',
    'from-amber-500 to-amber-700',
    'from-rose-500 to-rose-700',
    'from-cyan-500 to-cyan-700',
];

export default function Services() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API}/services`)
            .then(res => res.json())
            .then(data => { setServices(data); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    return (
        <div className="min-h-screen">
            {/* Header */}
            <section className="gradient-primary py-16 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 right-20 w-72 h-72 bg-white rounded-full blur-3xl" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
                    <h1 className="text-3xl md:text-4xl font-bold mb-3 animate-fade-in-up">Our Services</h1>
                    <p className="text-white/80 max-w-xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        Government services available at our Akshaya Centre with estimated wait times
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {loading ? (
                    <div className="text-center py-20">
                        <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-slate-500">Loading services...</p>
                    </div>
                ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service, i) => {
                            const Icon = iconMap[service.icon] || FaFileAlt;
                            const gradient = colorMap[i % colorMap.length];
                            return (
                                <div
                                    key={service._id}
                                    className="group gradient-card rounded-2xl shadow-md border border-slate-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
                                    style={{ animationDelay: `${0.08 * i}s` }}
                                >
                                    <div className={`bg-gradient-to-br ${gradient} p-6`}>
                                        <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center mb-3">
                                            <Icon className="text-white text-2xl" />
                                        </div>
                                        <h3 className="text-lg font-bold text-white">{service.name}</h3>
                                    </div>
                                    <div className="p-5">
                                        <p className="text-sm text-slate-500 mb-4 leading-relaxed">{service.description}</p>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-1.5 text-sm">
                                                <HiClock className="text-warning-500" />
                                                <span className="text-slate-600 font-medium">~{service.estimatedWaitMinutes} min wait</span>
                                            </div>
                                            <Link
                                                to={`/take-ticket?service=${service._id}`}
                                                className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-800 transition-colors group-hover:gap-2"
                                            >
                                                Get Ticket <HiArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
}
