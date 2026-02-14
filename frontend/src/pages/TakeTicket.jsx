import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HiTicket, HiUser, HiPhone, HiCalendar } from 'react-icons/hi';
import TicketModal from '../components/TicketModal';

const API = 'http://localhost:5000/api';

export default function TakeTicket() {
    const [searchParams] = useSearchParams();
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        customerName: '',
        mobile: '',
        serviceType: searchParams.get('service') || '',
        preferredDate: '',
    });
    const [errors, setErrors] = useState({});
    const [ticketResult, setTicketResult] = useState(null);

    useEffect(() => {
        fetch(`${API}/services`)
            .then(res => res.json())
            .then(data => {
                setServices(data);
                if (!form.serviceType && data.length > 0) {
                    setForm(f => ({ ...f, serviceType: data[0]._id }));
                }
            })
            .catch(() => { });
    }, []);

    const validate = () => {
        const errs = {};
        if (!form.customerName.trim()) errs.customerName = 'Name is required';
        if (!form.mobile.trim()) errs.mobile = 'Mobile number is required';
        else if (!/^\d{10}$/.test(form.mobile.trim())) errs.mobile = 'Enter a valid 10-digit mobile number';
        if (!form.serviceType) errs.serviceType = 'Please select a service';
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setLoading(true);
        try {
            const res = await fetch(`${API}/tickets`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (res.ok) {
                setTicketResult(data);
                setForm({ customerName: '', mobile: '', serviceType: form.serviceType, preferredDate: '' });
                setErrors({});
            } else {
                setErrors({ submit: data.message || 'Failed to create ticket' });
            }
        } catch {
            setErrors({ submit: 'Network error. Please try again.' });
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen">
            {/* Header */}
            <section className="gradient-primary py-16 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute bottom-10 left-20 w-72 h-72 bg-white rounded-full blur-3xl" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
                    <h1 className="text-3xl md:text-4xl font-bold mb-3 animate-fade-in-up">Get Your Ticket</h1>
                    <p className="text-white/80 max-w-xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        Fill in your details to receive a digital queue ticket instantly
                    </p>
                </div>
            </section>

            {/* Form */}
            <section className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-6 relative z-10">
                <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 animate-fade-in-up">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-11 h-11 rounded-xl gradient-primary flex items-center justify-center shadow-md">
                            <HiTicket className="text-white text-xl" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-800">Ticket Registration</h2>
                            <p className="text-xs text-slate-500">All fields marked with * are required</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Name */}
                        <div>
                            <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                                <HiUser className="text-slate-400" />
                                Full Name <span className="text-danger-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={form.customerName}
                                onChange={e => setForm({ ...form, customerName: e.target.value })}
                                placeholder="Enter your full name"
                                className={`w-full px-4 py-3 rounded-xl border ${errors.customerName ? 'border-danger-500 bg-red-50' : 'border-slate-200'} focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm`}
                            />
                            {errors.customerName && <p className="text-xs text-danger-500 mt-1">{errors.customerName}</p>}
                        </div>

                        {/* Mobile */}
                        <div>
                            <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                                <HiPhone className="text-slate-400" />
                                Mobile Number <span className="text-danger-500">*</span>
                            </label>
                            <input
                                type="tel"
                                value={form.mobile}
                                onChange={e => setForm({ ...form, mobile: e.target.value })}
                                placeholder="Enter 10-digit mobile number"
                                maxLength={10}
                                className={`w-full px-4 py-3 rounded-xl border ${errors.mobile ? 'border-danger-500 bg-red-50' : 'border-slate-200'} focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm`}
                            />
                            {errors.mobile && <p className="text-xs text-danger-500 mt-1">{errors.mobile}</p>}
                        </div>

                        {/* Service */}
                        <div>
                            <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                                Service Type <span className="text-danger-500">*</span>
                            </label>
                            <select
                                value={form.serviceType}
                                onChange={e => setForm({ ...form, serviceType: e.target.value })}
                                className={`w-full px-4 py-3 rounded-xl border ${errors.serviceType ? 'border-danger-500 bg-red-50' : 'border-slate-200'} focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm bg-white`}
                            >
                                <option value="">Select a service</option>
                                {services.map(s => (
                                    <option key={s._id} value={s._id}>{s.name}</option>
                                ))}
                            </select>
                            {errors.serviceType && <p className="text-xs text-danger-500 mt-1">{errors.serviceType}</p>}
                        </div>

                        {/* Preferred Date */}
                        <div>
                            <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1.5">
                                <HiCalendar className="text-slate-400" />
                                Preferred Date/Time <span className="text-slate-400 text-xs font-normal">(Optional)</span>
                            </label>
                            <input
                                type="datetime-local"
                                value={form.preferredDate}
                                onChange={e => setForm({ ...form, preferredDate: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm"
                            />
                        </div>

                        {errors.submit && (
                            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-danger-500">
                                {errors.submit}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 rounded-xl font-bold text-white gradient-primary hover:opacity-90 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-base"
                        >
                            {loading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                <>
                                    <HiTicket className="text-lg" />
                                    Get My Ticket
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </section>

            {/* Ticket Modal */}
            {ticketResult && (
                <TicketModal
                    ticket={ticketResult.ticket}
                    estimatedWait={ticketResult.estimatedWait}
                    position={ticketResult.position}
                    onClose={() => setTicketResult(null)}
                />
            )}
        </div>
    );
}
