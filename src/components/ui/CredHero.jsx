import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const SLIDES = [
    // Pexels 4K Construction/Architecture (No hotlinking restrictions)
    'https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=3840',
    'https://images.pexels.com/photos/1123982/pexels-photo-1123982.jpeg?auto=compress&cs=tinysrgb&w=3840',
    'https://images.pexels.com/photos/585419/pexels-photo-585419.jpeg?auto=compress&cs=tinysrgb&w=3840'
];

function SlideshowBackground() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex(i => (i + 1) % SLIDES.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden">
            <AnimatePresence mode="sync">
                <motion.img
                    key={index}
                    src={SLIDES[index]}
                    alt="Construction site"
                    className="absolute inset-0 w-full h-full object-cover"
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1.0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 2.8, ease: 'easeInOut' }}
                    style={{ filter: 'brightness(0.72) contrast(1.08) saturate(0.85)' }}
                />
            </AnimatePresence>
        </div>
    );
}

export default function CredHero() {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end end"]
    });

    const scaleText = useTransform(scrollYProgress, [0, 0.45], [1, 24]);
    const opacityText = useTransform(scrollYProgress, [0, 0.32], [1, 0]);

    const yBlock = useTransform(scrollYProgress, [0.38, 0.72], ["80%", "0%"]);
    const opacityBlock = useTransform(scrollYProgress, [0.38, 0.68], [0, 1]);
    const scaleBlock = useTransform(scrollYProgress, [0.38, 0.72], [0.9, 1]);

    const ySlides = useTransform(scrollYProgress, [0.6, 1.0], ["0%", "-55%"]);

    return (
        <div ref={container} className="h-[320vh] bg-black text-white relative">
            <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">

                {/* ── Background slideshow ── */}
                <motion.div className="absolute inset-0 z-0" style={{ y: ySlides }}>
                    <SlideshowBackground />
                    {/* Bottom fade to black */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    {/* Soft side vignettes */}
                    <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 45%, rgba(0,0,0,0.75) 100%)' }} />
                </motion.div>

                {/* ── Phase 1: Full-screen brand name ── */}
                <motion.div
                    className="z-20 absolute inset-0 flex flex-col items-center justify-center text-center select-none px-4"
                    style={{ scale: scaleText, opacity: opacityText }}
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            fontFamily: "'Montserrat', sans-serif",
                            fontSize: 'clamp(3.5rem, 15vw, 19rem)',
                            fontWeight: 900,
                            lineHeight: 0.88,
                            letterSpacing: '-0.04em',
                            color: '#ffffff',
                            textShadow: '0 4px 60px rgba(0,0,0,0.5)',
                        }}
                    >
                        RAJVEER
                    </motion.h1>

                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            width: '60%', height: '1.5px',
                            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
                            margin: '20px auto',
                            transformOrigin: 'center'
                        }}
                    />

                    <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            fontFamily: "'Cormorant Garamond', serif",
                            fontStyle: 'italic',
                            fontSize: 'clamp(1.4rem, 4.5vw, 5.5rem)',
                            fontWeight: 700,
                            letterSpacing: '0.3em',
                            color: 'rgba(255,255,255,0.65)',
                        }}
                    >
                        CONSTRUCTION
                    </motion.h2>

                    {/* Tagline */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        style={{
                            marginTop: '2rem',
                            fontSize: 'clamp(0.75rem, 1.2vw, 1rem)',
                            letterSpacing: '0.25em',
                            color: 'rgba(255,255,255,0.4)',
                            textTransform: 'uppercase',
                        }}
                    >
                        Premium Homes · Solapur · Est. 2020
                    </motion.p>
                </motion.div>

                {/* ── Scroll cue ── */}
                <motion.div
                    className="absolute bottom-8 z-30 flex flex-col items-center gap-2"
                    style={{ opacity: useTransform(scrollYProgress, [0, 0.07], [1, 0]), color: 'rgba(255,255,255,0.4)' }}
                >
                    <span style={{ fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>Scroll</span>
                    <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                </motion.div>

                {/* ── Phase 2: Manifesto reveal ── */}
                <motion.div
                    className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none px-8"
                    style={{ y: yBlock, opacity: opacityBlock, scale: scaleBlock }}
                >
                    <p style={{ fontSize: 'clamp(0.7rem, 1vw, 0.85rem)', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.35)', marginBottom: '1.5rem', textTransform: 'uppercase' }}>
                        Our Promise
                    </p>
                    <h2
                        className="text-center max-w-4xl leading-[1.08]"
                        style={{
                            fontFamily: "'Montserrat', sans-serif",
                            fontSize: 'clamp(2rem, 5.5vw, 5.5rem)',
                            fontWeight: 800,
                            letterSpacing: '-0.02em',
                        }}
                    >
                        Built for those who{' '}
                        <span style={{ color: 'rgba(255,255,255,0.35)', fontStyle: 'italic', fontFamily: "'Cormorant Garamond', serif", fontWeight: 700 }}>
                            demand perfection.
                        </span>
                    </h2>
                    <p className="mt-8 max-w-xl text-center" style={{ color: 'rgba(255,255,255,0.55)', fontSize: 'clamp(1rem, 1.4vw, 1.2rem)', lineHeight: 1.8 }}>
                        Every home we build is a masterpiece—no shortcuts, no compromises, only the finest materials and craftsmanship.
                    </p>

                    <div className="mt-12 flex gap-4 pointer-events-auto">
                        <Link to="/designs"
                            className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-all duration-300 shadow-[0_0_50px_rgba(255,255,255,0.15)]"
                            style={{ fontSize: '0.95rem', letterSpacing: '0.05em' }}
                        >
                            View Designs
                        </Link>
                        <Link to="/contact"
                            className="px-8 py-4 border border-white/30 text-white rounded-full hover:bg-white/10 hover:border-white/60 transition-all duration-300"
                            style={{ fontSize: '0.95rem', letterSpacing: '0.05em' }}
                        >
                            Start a Project
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
