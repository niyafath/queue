import { useState, useEffect } from 'react';
import { HiStatusOnline, HiClock, HiFilter, HiRefresh } from 'react-icons/hi';
import socket from '../socket';

const API = 'http://localhost:5000/api';

export default function LiveQueue() {
    const [queueData, setQueueData] = useState({ queues: [], stats: {} });
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [lastUpdate, setLastUpdate] = useState(new Date());

    const fetchQueue = async () => {
        try {
            const res = await fetch(`${API}/queue/status`);
            const data = await res.json();
            setQueueData(data);
            setLastUpdate(new Date());
        } catch (err) {
            console.error('Failed to fetch queue:', err);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchQueue();
        const interval = setInterval(fetchQueue, 15000);

        socket.on('ticketCreated', fetchQueue);
        socket.on('ticketUpdated', fetchQueue);

        return () => {
            clearInterval(interval);
            socket.off('ticketCreated', fetchQueue);
            socket.off('ticketUpdated', fetchQueue);
        };
    }, []);

    const filteredQueues = filter === 'all'
        ? queueData.queues
        : queueData.queues?.filter(q => q.service._id === filter);

    return (
        <div className="min-h-screen">
            {/* Header */}
            <section className="gradient-primary py-16 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-1/2 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20 text-green-300 text-sm font-medium mb-4">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        Live Updates
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold mb-3 animate-fade-in-up">Live Queue Status</h1>
                    <p className="text-white/80 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        Real-time view of all service queues
                    </p>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                {/* Controls */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-3">
                        <HiFilter className="text-slate-400" />
                        <select
                            value={filter}
                            onChange={e => setFilter(e.target.value)}
                            className="px-4 py-2 rounded-xl border border-slate-200 text-sm focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none bg-white"
                        >
                            <option value="all">All Services</option>
                            {queueData.queues?.map(q => (
                                <option key={q.service._id} value={q.service._id}>{q.service.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-400">
                            Last updated: {lastUpdate.toLocaleTimeString()}
                        </span>
                        <button
                            onClick={fetchQueue}
                            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
                            title="Refresh"
                        >
                            <HiRefresh className="text-lg" />
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-20">
                        <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-slate-500">Loading queue status...</p>
                    </div>
                ) : (
                    <>
                        {/* Queue Board */}
                        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden mb-8">
                            {/* Desktop Table */}
                            <div className="hidden md:block overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-slate-50 border-b border-slate-100">
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Service</th>
                                            <th className="px-6 py-4 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Now Serving</th>
                                            <th className="px-6 py-4 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Next</th>
                                            <th className="px-6 py-4 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Waiting</th>
                                            <th className="px-6 py-4 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Est. Wait</th>
                                            <th className="px-6 py-4 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Completed</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {filteredQueues?.map(q => (
                                            <tr key={q.service._id} className="hover:bg-slate-50/50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <span className="font-semibold text-sm text-slate-800">{q.service.name}</span>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    {q.currentServing ? (
                                                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-50 text-green-700 font-bold text-sm animate-pulse-glow">
                                                            <HiStatusOnline className="text-green-500" />
                                                            #{String(q.currentServing.ticketNumber).padStart(3, '0')}
                                                        </span>
                                                    ) : (
                                                        <span className="text-sm text-slate-400">—</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    {q.nextTicket ? (
                                                        <span className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-semibold text-sm">
                                                            #{String(q.nextTicket.ticketNumber).padStart(3, '0')}
                                                        </span>
                                                    ) : (
                                                        <span className="text-sm text-slate-400">—</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <span className={`px-3 py-1.5 rounded-lg text-sm font-semibold ${q.waitingCount > 5 ? 'bg-red-50 text-red-700' :
                                                            q.waitingCount > 2 ? 'bg-amber-50 text-amber-700' :
                                                                'bg-slate-50 text-slate-600'
                                                        }`}>
                                                        {q.waitingCount}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <div className="flex items-center justify-center gap-1 text-sm text-slate-600">
                                                        <HiClock className="text-warning-500" />
                                                        <span className="font-medium">{q.estimatedWait} min</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <span className="text-sm font-medium text-slate-600">{q.completedCount}</span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile Cards */}
                            <div className="md:hidden divide-y divide-slate-100">
                                {filteredQueues?.map(q => (
                                    <div key={q.service._id} className="p-4">
                                        <h3 className="font-bold text-slate-800 mb-3">{q.service.name}</h3>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="bg-green-50 rounded-lg p-2.5 text-center">
                                                <p className="text-[10px] text-green-600 font-medium mb-0.5">Serving</p>
                                                <p className="text-sm font-bold text-green-700">
                                                    {q.currentServing ? `#${String(q.currentServing.ticketNumber).padStart(3, '0')}` : '—'}
                                                </p>
                                            </div>
                                            <div className="bg-blue-50 rounded-lg p-2.5 text-center">
                                                <p className="text-[10px] text-blue-600 font-medium mb-0.5">Next</p>
                                                <p className="text-sm font-bold text-blue-700">
                                                    {q.nextTicket ? `#${String(q.nextTicket.ticketNumber).padStart(3, '0')}` : '—'}
                                                </p>
                                            </div>
                                            <div className="bg-amber-50 rounded-lg p-2.5 text-center">
                                                <p className="text-[10px] text-amber-600 font-medium mb-0.5">Waiting</p>
                                                <p className="text-sm font-bold text-amber-700">{q.waitingCount}</p>
                                            </div>
                                            <div className="bg-slate-50 rounded-lg p-2.5 text-center">
                                                <p className="text-[10px] text-slate-500 font-medium mb-0.5">Est. Wait</p>
                                                <p className="text-sm font-bold text-slate-700">{q.estimatedWait} min</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </section>
        </div>
    );
}
