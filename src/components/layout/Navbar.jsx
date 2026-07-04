import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MoreHorizontal, X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Designs', path: '/designs' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <header className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
            isScrolled ? "bg-transparent backdrop-blur-md border-b border-white/10 shadow-lg py-4" : "bg-transparent py-5"
        )}>
            <div className="w-full px-6 md:px-12 lg:px-20 relative">
                <div className="flex items-center justify-between">

                    {/* Left space holder to ensure true centering */}
                    <div className="w-10"></div>

                    {/* Center Logo - High Contrast White */}
                    <Link to="/" className="absolute left-1/2 -translate-x-1/2 group">
                        <img
                            src="/logo.png"
                            alt="Rajveer Construction"
                            className="h-16 w-16 md:h-20 md:w-20 object-contain transition-transform duration-500 group-hover:scale-110"
                            style={{ filter: "brightness(0) invert(1)" }}
                        />
                    </Link>

                    {/* Right Menu Toggle (3 Dots) */}
                    <button
                        className="text-white hover:opacity-70 transition-opacity z-50"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="w-6 h-6 md:w-8 md:h-8" /> : <MoreHorizontal className="w-6 h-6 md:w-8 md:h-8" />}
                    </button>
                </div>
            </div>

            {/* Dropdown Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="absolute top-full left-0 right-0 bg-[#050505]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl py-8"
                    >
                        <div className="flex flex-col items-center gap-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={cn(
                                        "font-medium text-xl md:text-2xl tracking-[0.2em] uppercase transition-colors hover:text-white",
                                        location.pathname === link.path ? "text-white" : "text-gray-500 hover:text-gray-300"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}

                            {/* Get Quote button inside menu since it was removed from header */}
                            <Link to="/contact" className="mt-4 px-8 py-3 bg-white text-black font-bold tracking-widest uppercase text-sm rounded-full transition-transform hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                                Get Quote
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
