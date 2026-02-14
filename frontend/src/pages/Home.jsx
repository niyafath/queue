import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HiTicket, HiStatusOnline, HiClock, HiUsers, HiArrowRight } from 'react-icons/hi';
import { MdQueuePlayNext } from 'react-icons/md';

const API = 'http://localhost:5000/api';

export default function Home() {
    const [stats, setStats] = useState({ totalToday: 0, completedToday: 0, waitingToday: 0, avgWaitTime: 0 });

    useEffect(() => {
        fetch(`${API}/queue/status`)
            .then(res => res.json())
            .then(data => setStats(data.stats || {}))
            .catch(() => { });
    }, []);

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="gradient-hero relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
                    <div className="absolute bottom-10 right-20 w-96 h-96 bg-accent-400 rounded-full blur-3xl" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
                    <div className="text-center text-white">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur text-sm font-medium mb-6 animate-fade-in-up">
                            <MdQueuePlayNext />
                            <span>Smart Queue Management</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                            Skip the Wait,<br />
                            <span className="text-accent-400">Not the Service</span>
                        </h1>
                        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                            Digital queue management for Akshaya Centre. Get your ticket online,
                            track your position in real-time, and arrive just when it's your turn.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                            <Link
                                to="/take-ticket"
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-primary-700 font-bold text-lg hover:bg-primary-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
                            >
                                <HiTicket className="text-xl" />
                                Get Your Ticket
                                <HiArrowRight />
                            </Link>
                            <Link
                                to="/live-queue"
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/15 backdrop-blur text-white font-bold text-lg hover:bg-white/25 transition-all border border-white/30"
                            >
                                <HiStatusOnline className="text-xl" />
                                View Live Queue
                            </Link>
                        </div>
                    </div>
                </div>
                {/* Wave divider */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 40C360 80 720 0 1080 40C1260 60 1380 60 1440 40V80H0V40Z" fill="#f8fafc" />
                    </svg>
                </div>
            </section>

            {/* Stats Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { icon: HiUsers, label: 'Total Today', value: stats.totalToday || 0, color: 'text-primary-600', bg: 'bg-primary-50' },
                        { icon: HiClock, label: 'Avg Wait Time', value: `${stats.avgWaitTime || 0}m`, color: 'text-warning-500', bg: 'bg-amber-50' },
                        { icon: HiTicket, label: 'Completed', value: stats.completedToday || 0, color: 'text-success-500', bg: 'bg-green-50' },
                        { icon: HiStatusOnline, label: 'In Queue', value: stats.waitingToday || 0, color: 'text-accent-600', bg: 'bg-sky-50' },
                    ].map((stat, i) => (
                        <div
                            key={i}
                            className="gradient-card rounded-xl p-5 shadow-md border border-slate-100 hover:shadow-lg transition-shadow animate-fade-in-up"
                            style={{ animationDelay: `${0.1 * i}s` }}
                        >
                            <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                                <stat.icon className={`text-xl ${stat.color}`} />
                            </div>
                            <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* How It Works */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-800 mb-3">How It Works</h2>
                    <p className="text-slate-500 max-w-lg mx-auto">Three simple steps to skip the physical queue</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            step: '01',
                            title: 'Choose Service',
                            desc: 'Select the government service you need from our list of available services.',
                            color: 'from-primary-500 to-primary-700',
                        },
                        {
                            step: '02',
                            title: 'Get Your Ticket',
                            desc: 'Fill in your details and receive a digital ticket with QR code instantly.',
                            color: 'from-accent-500 to-accent-600',
                        },
                        {
                            step: '03',
                            title: 'Track in Real-Time',
                            desc: 'Monitor your position in the queue and arrive just when it\'s your turn.',
                            color: 'from-success-500 to-green-600',
                        },
                    ].map((item, i) => (
                        <div key={i} className="group text-center animate-fade-in-up" style={{ animationDelay: `${0.15 * i}s` }}>
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:-translate-y-1 transition-transform`}>
                                <span className="text-xl font-bold text-white">{item.step}</span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 mb-2">{item.title}</h3>
                            <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Banner */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <div className="gradient-primary rounded-2xl p-10 md:p-14 text-center text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <h2 className="text-2xl md:text-3xl font-bold mb-4 relative z-10">Ready to Skip the Queue?</h2>
                    <p className="text-white/80 mb-8 max-w-lg mx-auto relative z-10">
                        Get your token now and save valuable time. Our system ensures fair, transparent queue management.
                    </p>
                    <Link
                        to="/take-ticket"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-primary-700 font-bold text-lg hover:bg-primary-50 transition-all shadow-lg hover:-translate-y-0.5 relative z-10"
                    >
                        <HiTicket />
                        Get Your Ticket Now
                        <HiArrowRight />
                    </Link>
                </div>
            </section>
        </div>
    );
}
