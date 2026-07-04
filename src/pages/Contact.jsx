import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, slideInLeft, slideInRight } from '../utils/animations';
import { Send, Phone, Mail, MapPin, Clock, CheckCircle, ArrowRight } from 'lucide-react';

const Contact = () => {
    const [formState, setFormState] = useState({
        name: '', email: '', phone: '', designType: '', message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
        setFormState({ name: '', email: '', phone: '', designType: '', message: '' });
    };

    const contactInfo = [
        { icon: Phone, label: 'Call Us', value: '+91 98765 43210', href: 'tel:+919876543210' },
        { icon: Mail, label: 'Email Us', value: 'ceo@rajveerconstructions.com', href: 'mailto:ceo@rajveerconstructions.com' },
        { icon: MapPin, label: 'Visit Us', value: 'Jule, Ruby Nagar, Solapur', href: '#' },
        { icon: Clock, label: 'Working Hours', value: 'Mon - Sat, 9AM - 7PM', href: '#' },
    ];

    return (
        <div>
            {/* Page Header */}
            <section className="pt-20 pb-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_60%)]" />
                <div className="w-full px-6 md:px-12 lg:px-20 relative z-10 text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block px-4 py-1.5 bg-white text-black/10 border border-white/20 rounded-full text-gray-300 text-xs font-semibold tracking-[0.2em] uppercase mb-4"
                    >
                        Get In Touch
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-sans font-black tracking-tighter text-4xl md:text-6xl font-bold text-white mb-4"
                    >
                        Let's Build <span className="text-white">Together</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed"
                    >
                        Send us your vision, your blueprints, or just a simple idea.
                        CEO Akash Jeurkar personally oversees every project inquiry.
                    </motion.p>
                </div>
            </section>

            {/* Contact Content */}
            <section className="pb-28">
                <div className="w-full px-6 md:px-12 lg:px-20">
                    <div className="grid lg:grid-cols-5 gap-12">
                        {/* Form */}
                        <motion.div
                            variants={slideInLeft}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="lg:col-span-3"
                        >
                            <div className="p-8 md:p-10 bg-white/[0.03] border border-white/10 rounded-xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-primary-500/5 to-transparent rounded-bl-full" />

                                <h2 className="font-sans font-black tracking-tighter text-2xl font-bold text-white mb-8 relative z-10">
                                    Send Us a Message
                                </h2>

                                {submitted ? (
                                    <motion.div
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="flex flex-col items-center justify-center py-16 text-center"
                                    >
                                        <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6">
                                            <CheckCircle className="w-10 h-10 text-emerald-400" />
                                        </div>
                                        <h3 className="font-sans font-black tracking-tighter text-2xl font-bold text-white mb-3">Message Sent!</h3>
                                        <p className="text-gray-400">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm text-gray-400 mb-2 tracking-wider uppercase">Full Name</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formState.name}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder="Your name"
                                                    className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-primary-500/30 transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm text-gray-400 mb-2 tracking-wider uppercase">Email</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formState.email}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder="your@email.com"
                                                    className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-primary-500/30 transition-all"
                                                />
                                            </div>
                                        </div>
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm text-gray-400 mb-2 tracking-wider uppercase">Phone</label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={formState.phone}
                                                    onChange={handleChange}
                                                    placeholder="+91 XXXXX XXXXX"
                                                    className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-primary-500/30 transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm text-gray-400 mb-2 tracking-wider uppercase">Design Style</label>
                                                <select
                                                    name="designType"
                                                    value={formState.designType}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-primary-500/30 transition-all appearance-none"
                                                >
                                                    <option value="" className="bg-slate-900">Select a style</option>
                                                    <option value="modern" className="bg-slate-900">Modern Minimalist</option>
                                                    <option value="contemporary" className="bg-slate-900">Contemporary</option>
                                                    <option value="traditional" className="bg-slate-900">Traditional</option>
                                                    <option value="farmhouse" className="bg-slate-900">Farmhouse</option>
                                                    <option value="mediterranean" className="bg-slate-900">Mediterranean</option>
                                                    <option value="custom" className="bg-slate-900">Custom Design</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2 tracking-wider uppercase">Your Message</label>
                                            <textarea
                                                name="message"
                                                value={formState.message}
                                                onChange={handleChange}
                                                required
                                                rows={5}
                                                placeholder="Tell us about your dream home, your budget, or share a reference design..."
                                                className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-primary-500/30 transition-all resize-none"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            className="group w-full flex items-center justify-center gap-3 px-8 py-4 bg-white text-black hover:bg-white text-black text-white font-semibold rounded-lg transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_50px_rgba(255,255,255,0.4)]"
                                        >
                                            <Send className="w-5 h-5" />
                                            Send Message
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </form>
                                )}
                            </div>
                        </motion.div>

                        {/* Contact Info Sidebar */}
                        <motion.div
                            variants={slideInRight}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="lg:col-span-2 space-y-6"
                        >
                            {contactInfo.map((info, i) => (
                                <motion.a
                                    key={i}
                                    href={info.href}
                                    variants={fadeInUp}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    custom={i * 0.1}
                                    className="flex items-start gap-4 p-5 bg-white/[0.03] border border-white/10 rounded-xl hover:border-white/20 transition-all duration-300 group"
                                >
                                    <div className="w-12 h-12 rounded-lg bg-white text-black/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white text-black/20 transition-colors">
                                        <info.icon className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-gray-500 text-xs tracking-wider uppercase mb-1">{info.label}</p>
                                        <p className="text-white font-medium">{info.value}</p>
                                    </div>
                                </motion.a>
                            ))}

                            {/* Map placeholder */}
                            <div className="relative rounded-xl overflow-hidden border border-white/10 h-56">
                                <iframe
                                    src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Jule,%20Ruby%20Nagar,%20Solapur&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(0.9) brightness(0.8)' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    title="Location Map"
                                />
                            </div>

                            <div className="p-5 bg-gradient-to-br from-primary-900/30 to-transparent border border-white/20 rounded-xl">
                                <p className="text-gray-300 font-sans font-black tracking-tighter font-semibold mb-2">Free Consultation</p>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    Book a free on-site consultation with CEO Akash Jeurkar. We'll discuss your design, budget, and build a plan together.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
