import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { MdQueuePlayNext } from 'react-icons/md';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/services', label: 'Services' },
        { to: '/take-ticket', label: 'Get Ticket' },
        { to: '/live-queue', label: 'Live Queue' },
        { to: '/about', label: 'About' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <header className="sticky top-0 z-50 glass shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                            <MdQueuePlayNext className="text-white text-xl" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-primary-800 leading-tight">Akshaya Queue</h1>
                            <p className="text-[10px] text-slate-500 -mt-0.5 leading-tight">Management System</p>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive(link.to)
                                        ? 'bg-primary-600 text-white shadow-md'
                                        : 'text-slate-600 hover:text-primary-700 hover:bg-primary-50'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            to="/admin"
                            className="ml-2 px-4 py-2 rounded-lg text-sm font-medium bg-slate-800 text-white hover:bg-slate-700 transition-colors shadow-sm"
                        >
                            Admin
                        </Link>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                    >
                        {isOpen ? <HiX className="text-xl" /> : <HiMenu className="text-xl" />}
                    </button>
                </div>

                {/* Mobile Nav */}
                {isOpen && (
                    <nav className="md:hidden pb-4 animate-fade-in-up">
                        <div className="flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    onClick={() => setIsOpen(false)}
                                    className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${isActive(link.to)
                                            ? 'bg-primary-600 text-white'
                                            : 'text-slate-600 hover:bg-primary-50'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <Link
                                to="/admin"
                                onClick={() => setIsOpen(false)}
                                className="px-4 py-2.5 rounded-lg text-sm font-medium bg-slate-800 text-white text-center"
                            >
                                Admin
                            </Link>
                        </div>
                    </nav>
                )}
            </div>
        </header>
    );
}
