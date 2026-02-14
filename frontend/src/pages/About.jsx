import { useState } from 'react';
import {
    HiPhone, HiMail, HiLocationMarker, HiClock,
    HiChevronDown, HiChevronUp, HiPaperAirplane
} from 'react-icons/hi';

const faqs = [
    {
        q: 'How do I get a queue ticket?',
        a: 'Click "Get Ticket" from the navigation menu, fill in your details including name, mobile number, and the desired service, then submit the form. You\'ll receive a digital ticket with a QR code instantly.',
    },
    {
        q: 'Can I check my queue position?',
        a: 'Yes! Visit the "Live Queue" page to see the real-time status of all service queues. You can filter by service type and your ticket number will be displayed on the board.',
    },
    {
        q: 'What services are available at the centre?',
        a: 'We offer Aadhaar services, Ration Card services, Certificate services (income, caste, community), Pension services, Bill payments, and Land & Revenue services.',
    },
    {
        q: 'What are the operating hours?',
        a: 'The Akshaya Centre operates Monday to Saturday, 9:00 AM to 5:00 PM. We are closed on Sundays and public holidays.',
    },
    {
        q: 'Do I need to bring any documents?',
        a: 'Yes, please bring original documents relevant to your service request along with photocopies. Check the Services page for specific document requirements for each service.',
    },
    {
        q: 'Is the queue system free to use?',
        a: 'Yes, the digital queue management system is completely free for all citizens. You only pay the standard government fees for the services you request.',
    },
];

export default function About() {
    const [openFaq, setOpenFaq] = useState(null);
    const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
    const [sent, setSent] = useState(false);

    const handleContact = (e) => {
        e.preventDefault();
        setSent(true);
        setContactForm({ name: '', email: '', message: '' });
        setTimeout(() => setSent(false), 3000);
    };

    return (
        <div className="min-h-screen">
            {/* Header */}
            <section className="gradient-primary py-16 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-1/4 w-72 h-72 bg-white rounded-full blur-3xl" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
                    <h1 className="text-3xl md:text-4xl font-bold mb-3 animate-fade-in-up">About Us</h1>
                    <p className="text-white/80 max-w-xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        Learn about our Akshaya Centre and how our queue system works
                    </p>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Office Info */}
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-6">Akshaya Centre</h2>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Akshaya Centres are the flagship e-governance initiative of the Government of Kerala,
                            providing various government services and digital literacy programs to citizens.
                            Our queue management system ensures fair, transparent, and efficient service delivery.
                        </p>

                        <div className="space-y-4 mb-10">
                            {[
                                { icon: HiLocationMarker, label: 'Address', value: 'Akshaya Centre, Govt. Office Complex, Main Road, Thiruvananthapuram, Kerala 695001' },
                                { icon: HiPhone, label: 'Phone', value: '+91 471 2301 234' },
                                { icon: HiMail, label: 'Email', value: 'info@akshaya.gov.in' },
                                { icon: HiClock, label: 'Hours', value: 'Mon-Sat: 9:00 AM - 5:00 PM' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                                    <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                                        <item.icon className="text-primary-600 text-lg" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-medium">{item.label}</p>
                                        <p className="text-sm text-slate-800">{item.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Contact Form */}
                        <h3 className="text-lg font-bold text-slate-800 mb-4">Send Us a Message</h3>
                        <form onSubmit={handleContact} className="space-y-4">
                            <input
                                type="text"
                                placeholder="Your Name"
                                value={contactForm.name}
                                onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm"
                            />
                            <input
                                type="email"
                                placeholder="Your Email"
                                value={contactForm.email}
                                onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm"
                            />
                            <textarea
                                placeholder="Your Message"
                                rows={4}
                                value={contactForm.message}
                                onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm resize-none"
                            />
                            <button
                                type="submit"
                                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white gradient-primary hover:opacity-90 transition-all shadow-md"
                            >
                                <HiPaperAirplane className="rotate-90" />
                                {sent ? 'Message Sent!' : 'Send Message'}
                            </button>
                        </form>
                    </div>

                    {/* FAQs */}
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-6">Frequently Asked Questions</h2>
                        <div className="space-y-3">
                            {faqs.map((faq, i) => (
                                <div
                                    key={i}
                                    className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden transition-all"
                                >
                                    <button
                                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                        className="w-full flex items-center justify-between px-5 py-4 text-left"
                                    >
                                        <span className="text-sm font-semibold text-slate-800 pr-4">{faq.q}</span>
                                        {openFaq === i ? (
                                            <HiChevronUp className="text-primary-600 flex-shrink-0" />
                                        ) : (
                                            <HiChevronDown className="text-slate-400 flex-shrink-0" />
                                        )}
                                    </button>
                                    {openFaq === i && (
                                        <div className="px-5 pb-4 animate-fade-in-up">
                                            <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
