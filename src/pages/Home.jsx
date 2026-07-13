import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';
import CredHero from '../components/ui/CredHero';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Shield, Gem, Home as HomeIcon, Award, ChevronRight, Star, Ruler, Hammer, HardHat } from 'lucide-react';
import { fadeInUp, slideInLeft, slideInRight, staggerContainer } from '../utils/animations';
import Magnetic from '../components/ui/Magnetic';
import HeroCanvas from '../components/ui/HeroCanvas';

/* ─── Shared Components ─── */
const SectionHeading = ({ badge, title, highlight, description }) => (
    <div className="text-center mb-24 relative z-10">
        {badge && (
            <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-center justify-center mb-6"
            >
                <div className="px-4 py-1.5 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-md flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white text-black shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                    <span className="text-gray-300 text-xs font-semibold tracking-[0.2em] uppercase">{badge}</span>
                </div>
            </motion.div>
        )}
        <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.1}
            className="font-sans font-black tracking-tighter text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-[1.1]"
        >
            {title} <br className="hidden md:block" /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">{highlight}</span>
        </motion.h2>
        {description && (
            <motion.p
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={0.2}
                className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed"
            >
                {description}
            </motion.p>
        )}
    </div>
);

/* ─── Hero ─── */
const HeroSection = () => <CredHero />;

/* ─── CEO Section ─── */
const CEOSection = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
    const imgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

    return (
        <section ref={containerRef} className="py-32 relative bg-[#000000]">
            <div className="absolute inset-x-0 top-0 h-px bg-white/10" />

            <div className="w-full px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto relative z-10">
                <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">

                    {/* Image Column - Clean, brutalist and sharp */}
                    <motion.div
                        variants={slideInLeft}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="lg:col-span-5 relative"
                    >
                        <div className="relative overflow-hidden group aspect-[4/5] object-cover bg-[#0a0a0a] border border-white/5 flex items-end justify-center">
                            <motion.img
                                style={{ y: imgY }}
                                src="/ceo1-nobg.png"
                                alt="Akash Jeurkar - Founder"
                                className="w-[110%] h-[115%] object-cover object-top relative grayscale-[50%] contrast-125 group-hover:grayscale-0 transition-all duration-700 mt-auto"
                            />
                            {/* Sharp dark gradient bottom to ground the cut-out image smoothly */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />

                            <div className="absolute bottom-10 left-10">
                                <motion.p
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 0.3 }}
                                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                                    className="text-4xl font-black tracking-tight text-white mb-3"
                                >
                                    Akash Jeurkar
                                </motion.p>
                                <div className="flex items-center gap-4">
                                    <div className="w-6 h-[2px] bg-white" />
                                    <p className="text-gray-400 tracking-[0.2em] text-xs uppercase font-bold">Founder</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Text Column - Editorial contrast with Cormorant and Montserrat */}
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="lg:col-span-7"
                    >
                        <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-10">
                            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                                <Award className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-gray-500 tracking-[0.25em] font-bold uppercase text-[11px]">Vision & Leadership</span>
                        </motion.div>

                        <motion.h2
                            variants={fadeInUp}
                            style={{ fontFamily: "'Montserrat', sans-serif" }}
                            className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-10 leading-[1.15] tracking-tight"
                        >
                            Elevating the standard of <span style={{ fontFamily: "'Cormorant Garamond', serif" }} className="italic font-bold text-gray-400 font-serif">living,</span> <br className="hidden md:block" />one masterpiece at a time.
                        </motion.h2>

                        <div className="space-y-6 max-w-2xl">
                            <motion.p variants={fadeInUp} className="text-gray-400 text-lg md:text-xl leading-[1.8] font-light">
                                Under the visionary leadership of <strong className="text-white font-medium">Akash Jeurkar</strong>, Rajveer Construction
                                has redefined structural elegance. Delivering <strong className="text-white font-medium">opulent homes</strong>, we stand as the pinnacle of flawless execution.
                            </motion.p>
                            <motion.p variants={fadeInUp} className="text-gray-400 text-lg md:text-xl leading-[1.8] font-light mb-12">
                                We don't just build houses; we engineer legacies. Utilizing exclusively <strong className="text-white font-medium">top-tier civil materials</strong>, we accept <strong className="text-white font-medium">any custom architectural design</strong> and forge it into an enduring reality.
                            </motion.p>
                        </div>

                        <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12 pt-10 border-t border-white/10">
                            {[
                                { title: 'Unyielding Quality', desc: 'Sourcing only the absolute finest materials globally.' },
                                { title: 'Bespoke Architecture', desc: 'If you can dream it, we possess the expertise to build it.' }
                            ].map((item, i) => (
                                <div key={i} className="group cursor-default">
                                    <div className="flex items-center gap-3 mb-3">
                                        <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                                        <h4 style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-white text-lg font-bold tracking-tight">{item.title}</h4>
                                    </div>
                                    <p className="text-gray-500 text-sm leading-relaxed pl-8 group-hover:text-gray-400 transition-colors">{item.desc}</p>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

/* ─── Quality Section ─── */
const QualitySection = () => {
    const materials = [
        { icon: Shield, title: 'Ultra-Grade Cement', desc: 'ISI-certified, highest-grade bonding for generational integrity.', color: 'from-blue-600 to-indigo-600' },
        { icon: Gem, title: 'Fe-500D TMT Steel', desc: 'Earthquake-resistant skeletal structures for unmatched tensile strength.', color: 'from-primary-600 to-primary-500' },
        { icon: HomeIcon, title: 'Italian Marble', desc: 'Imported natural stone radiating unadulterated luxury and elegance.', color: 'from-primary-400 to-primary-600' },
        { icon: Star, title: 'Seasoned Teak Wood', desc: 'Naturally aged hardwood built to withstand decades of use.', color: 'from-emerald-600 to-teal-600' },
    ];

    return (
        <section className="py-32 relative bg-[#000000]">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
            <div className="w-full px-6 md:px-12 lg:px-20 relative z-10">
                <SectionHeading
                    badge="The Material Difference"
                    title="Engineered with"
                    highlight="Zero Compromises."
                    description="We refuse to cut corners. Every structural element is selected from the highest tier of global manufacturing to ensure your home lasts lifetimes."
                />

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {materials.map((mat, i) => (
                        <motion.div
                            key={i}
                            variants={fadeInUp}
                            className="group relative h-[300px] rounded-3xl p-8 flex flex-col justify-end overflow-hidden"
                        >
                            {/* Animated Background */}
                            <div className="absolute inset-0 bg-white/[0.02] border border-white/5 rounded-3xl group-hover:bg-white/[0.04] transition-colors duration-500" />
                            <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl ${mat.color} rounded-full mix-blend-screen opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-700`} />

                            <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-4">
                                <div className={`w-14 h-14 rounded-full border border-white/10 bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-white/20 transition-all duration-300`}>
                                    <mat.icon className="w-6 h-6 text-white group-hover:text-gray-300 transition-colors" />
                                </div>
                                <h3 className="font-sans font-black tracking-tighter text-2xl font-bold text-white mb-2">{mat.title}</h3>
                                <p className="text-gray-400 max-w-[200px] leading-relaxed opacity-0 group-hover:opacity-100 h-0 group-hover:h-auto transition-all duration-500 overflow-hidden text-sm">
                                    {mat.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

/* ─── Stats Section ─── */
const StatsSection = () => (
    <section className="py-20 bg-[#050505] border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        <div className="w-full px-6 md:px-12 lg:px-20 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
                {[
                    { value: '1', label: 'Year Experience' },
                    { value: '2', label: 'Projects Delivered' },
                    { value: '100%', label: 'Client Satisfaction' },
                    { value: 'O, ZERO', label: 'Compromise' }
                ].map((stat, idx) => (
                    <motion.div
                        key={idx}
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex flex-col items-center justify-center space-y-2"
                    >
                        <h3 className="text-4xl md:text-5xl font-black text-white font-sans tracking-tighter">{stat.value}</h3>
                        <p className="text-sm md:text-base text-gray-400 font-medium tracking-[0.1em] uppercase">{stat.label}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);

/* ─── ThreeJS Canvas Section ─── */
const ThreeJSSection = () => (
    <section className="h-[80vh] md:h-screen w-full relative bg-[#000000] border-b border-white/5 flex items-center justify-center overflow-hidden">
        {/* Subtle radial gradient to highlight the glass blocks */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-black to-black opacity-40 z-0 pointer-events-none" />

        {/* The 3D Canvas */}
        <div className="absolute inset-0 z-10 w-full h-full">
            <HeroCanvas />
        </div>
    </section>
);

/* ─── Process Section ─── */
const ProcessSection = () => {
    const steps = [
        { num: '01', title: 'Consultation & Vision', desc: 'We align with your architectural dreams and functional needs.' },
        { num: '02', title: 'Design & Planning', desc: 'Meticulous blueprints, material selection, and 3D visualization.' },
        { num: '03', title: 'Flawless Execution', desc: 'Precision engineering with the highest grade materials available.' },
        { num: '04', title: 'Handover & Legacy', desc: 'Delivery of a masterpiece built to endure generations.' }
    ];

    return (
        <section className="py-32 relative bg-[#000000]">
            <div className="w-full px-6 md:px-12 lg:px-20 relative z-10">
                <SectionHeading
                    badge="The Framework"
                    title="Our Execution"
                    highlight="Process."
                />

                <div className="grid md:grid-cols-4 gap-8">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            variants={fadeInUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.15 }}
                            className="relative group p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all"
                        >
                            <span className="text-6xl font-black font-sans text-white/5 absolute top-4 right-6 group-hover:-translate-y-2 group-hover:text-white/10 transition-all duration-300">
                                {step.num}
                            </span>
                            <div className="mt-8">
                                <h4 className="text-xl font-bold text-white mb-2">{step.title}</h4>
                                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

/* ─── Projects Section ─── */
const ProjectsSection = () => {
    const projects = [
        {
            img: '/project1.png',
            title: 'The Ivory Villa',
            location: 'Pune, Maharashtra',
            tag: 'Delivered',
        },
        {
            img: '/project2.png',
            title: 'Heritage Bungalow',
            location: 'Nagpur, Maharashtra',
            tag: 'Delivered',
        },
    ];

    return (
        <section className="py-32 bg-[#000000]">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
            <div className="w-full px-6 md:px-12 lg:px-20">
                <SectionHeading
                    badge="Masterpieces"
                    title="Monuments of"
                    highlight="Perfection."
                />

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: i * 0.2 }}
                            className="group cursor-none block"
                        >
                            <Link to="/designs" className="block relative rounded-3xl overflow-hidden aspect-[4/3]">
                                <img
                                    src={project.img}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />

                                <div className="absolute top-6 right-6">
                                    <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                                        <span className="text-white text-xs font-semibold tracking-widest uppercase">{project.tag}</span>
                                    </div>
                                </div>
                                <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                                    <div>
                                        <h3 className="font-sans font-black tracking-tighter text-4xl font-bold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{project.title}</h3>
                                        <p className="text-gray-300 font-medium tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{project.location}</p>
                                    </div>
                                    <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-500 delay-100 origin-center">
                                        <ArrowUpRight className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

/* ─── CTA ─── */
const CTASection = () => (
    <section className="py-32 relative overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#000000] to-transparent z-10" />
        <div className="absolute inset-0 z-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white text-black/20 rounded-full blur-[150px] mix-blend-screen" />
        </div>

        <div className="w-full px-6 md:px-20 lg:px-44 relative z-20 text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white/[0.02] border border-white/10 backdrop-blur-3xl rounded-[3rem] p-16 md:p-24 shadow-2xl relative overflow-hidden"
            >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

                <h2 className="font-sans font-black tracking-tighter text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">
                    Start Your <span className="italic font-light text-gray-300">Masterpiece.</span>
                </h2>
                <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-12">
                    Send us your sketches, your Pinterest boards, or simply an idea. We will engineer your vision into a remarkable reality.
                </p>
                <Magnetic strength={0.3}>
                    <Link
                        to="/contact"
                        className="inline-flex items-center justify-center w-48 h-48 rounded-full bg-white text-black text-xl font-bold hover:scale-105 transition-transform duration-500 group shadow-[0_0_50px_rgba(255,255,255,0.1)]"
                    >
                        <span className="group-hover:-translate-y-1 transition-transform">Let's Talk</span>
                        <ArrowRight className="absolute bottom-12 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4 transition-all duration-300 w-6 h-6" />
                    </Link>
                </Magnetic>
            </motion.div>
        </div>
    </section>
);

/* ─── Home Page ─── */
const Home = () => {
    return (
        <div className="bg-[#000000]">
            <HeroSection />
            <CEOSection />
            <StatsSection />
            <ThreeJSSection />
            <QualitySection />
            <ProcessSection />
            <ProjectsSection />
            <CTASection />
        </div>
    );
};

export default Home;
