import { Link } from 'react-router-dom';
import { MdQueuePlayNext } from 'react-icons/md';
import { HiPhone, HiMail, HiLocationMarker } from 'react-icons/hi';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
                                <MdQueuePlayNext className="text-white text-lg" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-sm">Akshaya Queue</h3>
                                <p className="text-[10px] text-slate-400">Management System</p>
                            </div>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Simplifying government services with smart queue management for Akshaya Centres.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            {[
                                { to: '/', label: 'Home' },
                                { to: '/services', label: 'Services' },
                                { to: '/take-ticket', label: 'Get Ticket' },
                                { to: '/live-queue', label: 'Live Queue' },
                            ].map((link) => (
                                <li key={link.to}>
                                    <Link to={link.to} className="text-sm text-slate-400 hover:text-white transition-colors">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-semibold text-sm mb-4">Services</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li>Aadhaar Services</li>
                            <li>Ration Card</li>
                            <li>Certificates</li>
                            <li>Bill Payments</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2 text-sm text-slate-400">
                                <HiPhone className="text-primary-400 flex-shrink-0" />
                                <span>+91 471 2301 234</span>
                            </li>
                            <li className="flex items-center gap-2 text-sm text-slate-400">
                                <HiMail className="text-primary-400 flex-shrink-0" />
                                <span>info@akshaya.gov.in</span>
                            </li>
                            <li className="flex items-start gap-2 text-sm text-slate-400">
                                <HiLocationMarker className="text-primary-400 flex-shrink-0 mt-0.5" />
                                <span>Akshaya Centre, Govt. Office Complex, Kerala</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-500">
                        © 2026 Akshaya Centre Queue Management. All Rights Reserved.
                    </p>
                    <p className="text-sm text-slate-500">
                        A Government of Kerala Initiative
                    </p>
                </div>
            </div>
        </footer>
    );
}
