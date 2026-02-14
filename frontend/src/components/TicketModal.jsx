import { QRCodeSVG } from 'qrcode.react';
import { HiX, HiTicket, HiClock, HiCheckCircle } from 'react-icons/hi';

export default function TicketModal({ ticket, estimatedWait, position, onClose }) {
    if (!ticket) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in-up">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
                {/* Header */}
                <div className="gradient-hero p-6 text-center text-white relative">
                    <button
                        onClick={onClose}
                        className="absolute top-3 right-3 p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                    >
                        <HiX className="text-lg" />
                    </button>
                    <HiCheckCircle className="text-5xl mx-auto mb-2 drop-shadow" />
                    <h2 className="text-xl font-bold">Ticket Confirmed!</h2>
                    <p className="text-sm text-white/80 mt-1">Your queue position has been reserved</p>
                </div>

                {/* Ticket Info */}
                <div className="p-6">
                    {/* Ticket Number */}
                    <div className="text-center mb-6">
                        <p className="text-sm text-slate-500 mb-1">Your Ticket Number</p>
                        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-50 border-2 border-primary-200">
                            <HiTicket className="text-primary-600 text-2xl" />
                            <span className="text-4xl font-bold text-primary-700">
                                #{String(ticket.ticketNumber).padStart(3, '0')}
                            </span>
                        </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                        <div className="bg-slate-50 rounded-lg p-3 text-center">
                            <p className="text-xs text-slate-500 mb-0.5">Service</p>
                            <p className="text-sm font-semibold text-slate-800">{ticket.serviceName}</p>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3 text-center">
                            <p className="text-xs text-slate-500 mb-0.5">Position</p>
                            <p className="text-sm font-semibold text-slate-800">#{position} in queue</p>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3 text-center">
                            <p className="text-xs text-slate-500 mb-0.5">Est. Wait</p>
                            <div className="flex items-center justify-center gap-1">
                                <HiClock className="text-warning-500 text-sm" />
                                <p className="text-sm font-semibold text-slate-800">{estimatedWait} min</p>
                            </div>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3 text-center">
                            <p className="text-xs text-slate-500 mb-0.5">Name</p>
                            <p className="text-sm font-semibold text-slate-800">{ticket.customerName}</p>
                        </div>
                    </div>

                    {/* QR Code */}
                    <div className="text-center mb-4">
                        <p className="text-xs text-slate-500 mb-3">Scan for ticket details</p>
                        <div className="inline-block p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
                            <QRCodeSVG
                                value={JSON.stringify({
                                    id: ticket._id,
                                    ticketNumber: ticket.ticketNumber,
                                    service: ticket.serviceName,
                                    name: ticket.customerName,
                                })}
                                size={140}
                                level="M"
                                fgColor="#1e3a8a"
                            />
                        </div>
                    </div>

                    {/* Actions */}
                    <button
                        onClick={onClose}
                        className="w-full py-3 rounded-xl font-semibold text-white gradient-primary hover:opacity-90 transition-opacity shadow-md"
                    >
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
}
