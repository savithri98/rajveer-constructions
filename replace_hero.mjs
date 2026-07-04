import fs from 'fs';
const file = 'd:/rajveer constructions/src/pages/Home.jsx';
let content = fs.readFileSync(file, 'utf8');

// remove HeroCanvas import if it exists
content = content.replace("import HeroCanvas from '../components/ui/HeroCanvas';\n", "");

let heroStart = content.indexOf('/* ─── Hero ─── */');
let ceoStart = content.indexOf('/* ─── CEO Section ─── */');

let before = content.slice(0, heroStart);
let after = content.slice(ceoStart);

let newHero = `/* ─── Hero ─── */
const HeroSection = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden -mt-[80px]">
            {/* Cinematic Slow Zoom Parallax Image */}
            <motion.div style={{ y }} className="absolute inset-0 z-0">
                <motion.img
                    animate={{ scale: [1.05, 1.15] }}
                    transition={{ duration: 25, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
                    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2560&q=100"
                    alt="Luxury Estate"
                    className="w-full h-full object-cover grayscale-[15%]"
                />
            </motion.div>

            {/* Deep Navy to Champagne Gradient Overlays */}
            <div className="absolute inset-0 z-[1] bg-background/60" />
            <div className="absolute inset-0 z-[1] bg-gradient-to-b from-background/90 via-background/40 to-background" />
            <div className="absolute inset-x-0 bottom-0 h-64 z-[1] bg-gradient-to-t from-background to-transparent" />
            
            {/* Massive Glowing Gold Aurora */}
            <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary-600/30 rounded-full blur-[140px] mix-blend-screen z-[2] animate-pulse" style={{ animationDuration: '8s' }} />

            <motion.div style={{ opacity }} className="relative z-10 w-full pt-32 px-6">
                <div className="w-full px-6 md:px-12 lg:px-20">
                    <div className="max-w-5xl">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="inline-flex items-center gap-2 px-5 py-2 border border-primary-500/20 bg-background/50 backdrop-blur-md rounded-full mb-8 shadow-[0_0_20px_rgba(209,160,100,0.15)]">
                                <HardHat className="w-4 h-4 text-primary-500" />
                                <span className="text-sm text-primary-100 tracking-[0.2em] uppercase font-semibold">Rajveer Construction</span>
                            </div>

                            <motion.div className="overflow-hidden mb-2">
                                <motion.h1 
                                    initial={{ y: "100%", rotate: 2 }}
                                    animate={{ y: 0, rotate: 0 }}
                                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                    className="font-display text-6xl md:text-8xl lg:text-[100px] font-bold text-white leading-[1.05] tracking-tighter"
                                >
                                    Architecture
                                </motion.h1>
                            </motion.div>
                            
                            <motion.div className="overflow-hidden mb-8">
                                <motion.h1 
                                    initial={{ y: "-100%", opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                                    className="font-display text-5xl md:text-7xl lg:text-[85px] font-bold text-white leading-[1.05] tracking-tighter drop-shadow-2xl"
                                >
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 via-primary-500 to-primary-600 italic font-light pr-4">Redefined.</span>
                                </motion.h1>
                            </motion.div>

                            <motion.p
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                className="text-gray-300 text-xl md:text-2xl max-w-2xl leading-relaxed mb-12 font-light border-l-2 border-primary-500/30 pl-6"
                            >
                                We architect and build ultra-premium luxury spaces with zero compromise on engineering and aesthetics.
                            </motion.p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="flex flex-col sm:flex-row items-center gap-6"
                        >
                            <Magnetic strength={0.2}>
                                <Link
                                    to="/designs"
                                    className="relative group overflow-hidden px-8 py-5 bg-primary-600 text-white font-semibold rounded-full flex items-center justify-center gap-3 transition-transform hover:scale-105 shadow-[0_0_40px_rgba(209,160,100,0.3)]"
                                >
                                    <span className="relative z-10 text-lg">View Our Masterpieces</span>
                                    <div className="w-8 h-8 rounded-full bg-black/20 flex items-center justify-center relative z-10">
                                        <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300 text-white" />
                                    </div>
                                    <div className="absolute inset-0 bg-primary-500 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0 rounded-full" />
                                </Link>
                            </Magnetic>
                            <Magnetic strength={0.1}>
                                <Link
                                    to="/contact"
                                    className="px-8 py-5 text-white font-medium border border-white/20 bg-white/5 backdrop-blur-md rounded-full hover:bg-white/10 hover:border-primary-500/50 transition-all flex items-center gap-2"
                                >
                                    Start a Project 
                                </Link>
                            </Magnetic>
                        </motion.div>
                    </div>

                    {/* Floating Glassmorphism Bento Stats (Pro Max style) */}
                    <div className="mt-32 grid md:grid-cols-3 gap-6 relative z-20">
                        {[
                            { value: '2+', label: 'Delivered', sub: 'Palatial Residences' },
                            { value: '100%', label: 'Top Tier', sub: 'Material Grade' },
                            { value: '∞', label: 'Bespoke', sub: 'Custom Floorplans' },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.8 + (i * 0.1), ease: [0.16, 1, 0.3, 1] }}
                                className="group relative p-8 rounded-2xl bg-background/40 border border-primary-500/10 backdrop-blur-2xl overflow-hidden hover:bg-background/60 hover:border-primary-500/30 hover:shadow-[0_0_50px_rgba(209,160,100,0.15)] transition-all duration-500 hover:-translate-y-2"
                            >
                                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                <h3 className="font-display text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 mb-2 group-hover:from-primary-300 group-hover:to-primary-600 transition-all duration-500">{stat.value}</h3>
                                <p className="text-white text-lg font-medium tracking-wide">{stat.label}</p>
                                <p className="text-primary-300/60 text-sm mt-1">{stat.sub}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

`;

fs.writeFileSync(file, before + newHero + after);
console.log('Hero section rebuilt for wow factor.');
