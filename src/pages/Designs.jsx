import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../utils/animations';
import { Eye, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const designs = [
    {
        img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
        title: 'Modern Minimalist Villa',
        style: 'Modern',
        desc: 'Clean lines, open floor plans, floor-to-ceiling glass, and smart home integration.',
    },
    {
        img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
        title: 'Contemporary Duplex',
        style: 'Contemporary',
        desc: 'Sleek two-story living with private terraces, infinity pool, and industrial accents.',
    },
    {
        img: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80',
        title: 'Classic Colonial Home',
        style: 'Traditional',
        desc: 'Timeless elegance with grand pillars, wrap-around porches, and symmetrical facades.',
    },
    {
        img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
        title: 'Luxury Farmhouse',
        style: 'Farmhouse',
        desc: 'Rustic charm meets modern luxury with exposed beams, stone fireplaces, and open kitchens.',
    },
    {
        img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
        title: 'Mediterranean Estate',
        style: 'Mediterranean',
        desc: 'Terracotta roofs, arched doorways, lush courtyards, and panoramic balconies.',
    },
    {
        img: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80',
        title: 'Industrial Loft Home',
        style: 'Industrial',
        desc: 'Raw concrete, metal accents, double-height ceilings, and open-concept living.',
    },
    {
        img: '/project1.png',
        title: 'The Ivory Villa',
        style: 'Delivered',
        desc: 'White exterior finishes, panoramic glass walls, and smart home systems. Successfully built.',
    },
    {
        img: '/project2.png',
        title: 'The Heritage Bungalow',
        style: 'Delivered',
        desc: 'Exposed brick, courtyard water features, and tropical landscaping. Successfully built.',
    },
];

const Designs = () => {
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
                        Design Gallery
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-sans font-black tracking-tighter text-4xl md:text-6xl font-bold text-white mb-4"
                    >
                        Homes We Can <span className="text-white">Build</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed"
                    >
                        From modern minimalism to classic grandeur — explore our design inspirations.
                        We can build <strong className="text-white">any custom design</strong> you envision.
                    </motion.p>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="pb-28">
                <div className="w-full px-6 md:px-12 lg:px-20">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {designs.map((design, i) => (
                            <motion.div
                                key={i}
                                variants={fadeInUp}
                                className="group relative rounded-xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all duration-500 hover:-translate-y-2"
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={design.img}
                                        alt={design.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                                    {/* Hover overlay */}
                                    <div className="absolute inset-0 bg-white text-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-300">
                                            <Eye className="w-6 h-6 text-white" />
                                        </div>
                                    </div>

                                    <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold tracking-wider ${design.style === 'Delivered'
                                            ? 'bg-emerald-500/90 text-white'
                                            : 'bg-white/10 backdrop-blur-sm text-white border border-white/20'
                                        }`}>
                                        {design.style}
                                    </span>
                                </div>
                                <div className="p-5">
                                    <h3 className="font-sans font-black tracking-tighter text-xl font-bold text-white mb-2">{design.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{design.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Custom Design CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.7 }}
                        className="mt-16 p-10 bg-gradient-to-r from-primary-900/30 via-primary-800/20 to-primary-900/30 border border-white/20 rounded-xl text-center"
                    >
                        <h3 className="font-sans font-black tracking-tighter text-3xl font-bold text-white mb-4">
                            Have a Custom Design in Mind?
                        </h3>
                        <p className="text-gray-300 max-w-xl mx-auto mb-8 text-lg">
                            We don't limit you to templates. Share your vision, blueprints, or inspiration — and we'll build it exactly as you dream, with premium materials.
                        </p>
                        <Link
                            to="/contact"
                            className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-black hover:bg-white text-black text-white font-semibold rounded-sm transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_50px_rgba(255,255,255,0.5)]"
                        >
                            Share Your Design
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Designs;
