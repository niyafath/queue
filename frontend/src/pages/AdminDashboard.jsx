import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    HiTicket, HiClock, HiUsers, HiCheckCircle, HiLogout, HiRefresh,
    HiPlay, HiCheck, HiChartBar, HiFilter
} from 'react-icons/hi';
import socket from '../socket';

const API = 'http://localhost:5000/api';

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [tickets, setTickets] = useState([]);
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState('tickets');
    const [statusFilter, setStatusFilter] = useState('');
    const [actionLoading, setActionLoading] = useState(null);

    const token = localStorage.getItem('adminToken');
    const adminUser = localStorage.getItem('adminUser');

    useEffect(() => {
        if (!token) {
            navigate('/admin');
            return;
        }
        fetchTickets();
        fetchAnalytics();

        socket.on('ticketCreated', () => { fetchTickets(); fetchAnalytics(); });
        socket.on('ticketUpdated', () => { fetchTickets(); fetchAnalytics(); });

        return () => {
            socket.off('ticketCreated');
            socket.off('ticketUpdated');
        };
    }, []);

    const fetchTickets = async () => {
        try {
            const url = statusFilter
                ? `${API}/tickets?status=${statusFilter}`
                : `${API}/tickets`;
            const res = await fetch(url);
            const data = await res.json();
            setTickets(data);
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    const fetchAnalytics = async () => {
        try {
            const res = await fetch(`${API}/admin/analytics`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            setAnalytics(data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, [statusFilter]);

    const handleServe = async (id) => {
        setActionLoading(id);
        try {
            await fetch(`${API}/admin/tickets/${id}/serve`, {
                method: 'PUT',
                headers: { Authorization: `Bearer ${token}` },
            });
            fetchTickets();
            fetchAnalytics();
        } catch (err) {
            console.error(err);
        }
        setActionLoading(null);
    };

    const handleComplete = async (id) => {
        setActionLoading(id);
        try {
            await fetch(`${API}/admin/tickets/${id}/complete`, {
                method: 'PUT',
                headers: { Authorization: `Bearer ${token}` },
            });
            fetchTickets();
            fetchAnalytics();
        } catch (err) {
            console.error(err);
        }
        setActionLoading(null);
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        navigate('/admin');
    };

    const statusBadge = (status) => {
        const map = {
            waiting: 'bg-amber-50 text-amber-700 border-amber-200',
            serving: 'bg-blue-50 text-blue-700 border-blue-200',
            completed: 'bg-green-50 text-green-700 border-green-200',
        };
        return map[status] || '';
    };

    // Simple bar chart using divs
    const maxVal = analytics ? Math.max(...analytics.dailyStats.map(d => d.count), 1) : 1;

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Top Bar */}
            <div className="bg-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-lg font-bold">Admin Dashboard</h1>
                        <p className="text-xs text-slate-400">Welcome, {adminUser}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => { fetchTickets(); fetchAnalytics(); }}
                            className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
                            title="Refresh"
                        >
                            <HiRefresh />
                        </button>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-sm font-medium transition-colors"
                        >
                            <HiLogout /> Logout
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { icon: HiUsers, label: 'Total Today', value: analytics?.totalToday || 0, color: 'text-primary-600', bg: 'bg-primary-50' },
                        { icon: HiClock, label: 'Avg Wait', value: `${analytics?.avgWaitTime || 0}m`, color: 'text-warning-500', bg: 'bg-amber-50' },
                        { icon: HiCheckCircle, label: 'Completed', value: analytics?.serviceStats?.reduce((a, s) => a + s.completed, 0) || 0, color: 'text-success-500', bg: 'bg-green-50' },
                        { icon: HiTicket, label: 'Waiting', value: analytics?.serviceStats?.reduce((a, s) => a + s.waiting, 0) || 0, color: 'text-danger-500', bg: 'bg-red-50' },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
                            <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                                <stat.icon className={`text-xl ${stat.color}`} />
                            </div>
                            <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                            <p className="text-xs text-slate-500">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Tabs */}
                <div className="flex gap-1 mb-6 bg-slate-100 p-1 rounded-xl w-fit">
                    <button
                        onClick={() => setTab('tickets')}
                        className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${tab === 'tickets' ? 'bg-white shadow text-primary-700' : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        <span className="flex items-center gap-1.5"><HiTicket /> Tickets</span>
                    </button>
                    <button
                        onClick={() => setTab('analytics')}
                        className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${tab === 'analytics' ? 'bg-white shadow text-primary-700' : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        <span className="flex items-center gap-1.5"><HiChartBar /> Analytics</span>
                    </button>
                </div>

                {tab === 'tickets' && (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        {/* Filter Bar */}
                        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3">
                            <HiFilter className="text-slate-400" />
                            <select
                                value={statusFilter}
                                onChange={e => setStatusFilter(e.target.value)}
                                className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm focus:border-primary-400 outline-none bg-white"
                            >
                                <option value="">All Status</option>
                                <option value="waiting">Waiting</option>
                                <option value="serving">Serving</option>
                                <option value="completed">Completed</option>
                            </select>
                            <span className="text-xs text-slate-400 ml-auto">{tickets.length} tickets</span>
                        </div>

                        {loading ? (
                            <div className="text-center py-16">
                                <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto" />
                            </div>
                        ) : tickets.length === 0 ? (
                            <div className="text-center py-16 text-slate-400">
                                <HiTicket className="text-4xl mx-auto mb-2" />
                                <p>No tickets found</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-slate-50">
                                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">#</th>
                                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Customer</th>
                                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Service</th>
                                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Status</th>
                                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Time</th>
                                            <th className="px-6 py-3 text-center text-xs font-semibold text-slate-500 uppercase">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {tickets.map(ticket => (
                                            <tr key={ticket._id} className="hover:bg-slate-50/50 transition-colors">
                                                <td className="px-6 py-3.5">
                                                    <span className="font-bold text-primary-700 text-sm">
                                                        #{String(ticket.ticketNumber).padStart(3, '0')}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-3.5">
                                                    <p className="text-sm font-medium text-slate-800">{ticket.customerName}</p>
                                                    <p className="text-xs text-slate-400">{ticket.mobile}</p>
                                                </td>
                                                <td className="px-6 py-3.5">
                                                    <span className="text-sm text-slate-600">{ticket.serviceName}</span>
                                                </td>
                                                <td className="px-6 py-3.5">
                                                    <span className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-semibold border ${statusBadge(ticket.status)}`}>
                                                        {ticket.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-3.5 text-xs text-slate-500">
                                                    {new Date(ticket.createdAt).toLocaleTimeString()}
                                                </td>
                                                <td className="px-6 py-3.5 text-center">
                                                    <div className="flex items-center justify-center gap-2">
                                                        {ticket.status === 'waiting' && (
                                                            <button
                                                                onClick={() => handleServe(ticket._id)}
                                                                disabled={actionLoading === ticket._id}
                                                                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
                                                            >
                                                                <HiPlay className="text-sm" /> Serve
                                                            </button>
                                                        )}
                                                        {ticket.status === 'serving' && (
                                                            <button
                                                                onClick={() => handleComplete(ticket._id)}
                                                                disabled={actionLoading === ticket._id}
                                                                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-600 text-white text-xs font-medium hover:bg-green-700 disabled:opacity-50 transition-colors"
                                                            >
                                                                <HiCheck className="text-sm" /> Complete
                                                            </button>
                                                        )}
                                                        {ticket.status === 'completed' && (
                                                            <span className="text-xs text-slate-400">Done</span>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {tab === 'analytics' && analytics && (
                    <div className="space-y-8">
                        {/* Daily Chart */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                            <h3 className="text-lg font-bold text-slate-800 mb-6">Tickets — Last 7 Days</h3>
                            <div className="flex items-end gap-3 h-48">
                                {analytics.dailyStats.map((day, i) => (
                                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                        <span className="text-xs font-bold text-slate-700">{day.count}</span>
                                        <div
                                            className="w-full rounded-t-lg gradient-primary transition-all duration-500"
                                            style={{ height: `${(day.count / maxVal) * 100}%`, minHeight: day.count > 0 ? '8px' : '2px' }}
                                        />
                                        <span className="text-[10px] text-slate-400">
                                            {new Date(day.date).toLocaleDateString('en', { weekday: 'short' })}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Service Breakdown */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                            <h3 className="text-lg font-bold text-slate-800 mb-6">Service Breakdown (Today)</h3>
                            <div className="space-y-4">
                                {analytics.serviceStats.map((s, i) => (
                                    <div key={i}>
                                        <div className="flex items-center justify-between mb-1.5">
                                            <span className="text-sm font-medium text-slate-700">{s.name}</span>
                                            <span className="text-xs text-slate-500">{s.completed}/{s.total} completed</span>
                                        </div>
                                        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                className="h-full rounded-full gradient-primary transition-all duration-700"
                                                style={{ width: s.total > 0 ? `${(s.completed / s.total) * 100}%` : '0%' }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
