import { HardHat } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-slate-900 border-t border-white/10 pt-16 pb-8">
            <div className="w-full px-6 md:px-12 lg:px-20">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <HardHat className="text-white w-8 h-8" />
                            <span className="font-sans font-black tracking-tighter font-bold text-2xl tracking-wider text-white">RAJVEER <span className="text-white">CONST</span></span>
                        </Link>
                        <p className="text-gray-400 leading-relaxed max-w-sm">
                            Led by CEO Akash Jeurkar. Building extremely premium, high-quality bespoke homes with zero compromise on materials.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-sans font-black tracking-tighter font-semibold mb-6 tracking-wider">QUICK LINKS</h4>
                        <ul className="space-y-4">
                            <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
                            <li><Link to="/designs" className="text-gray-400 hover:text-white transition-colors">Designs Gallery</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-sans font-black tracking-tighter font-semibold mb-6 tracking-wider">CONTACT</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li>Jule, Ruby Nagar, Solapur</li>
                            <li>ceo@rajveerconstructions.com</li>
                            <li>+91 98765 43210</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Rajveer Construction. All rights reserved.</p>
                    <p className="mt-2 md:mt-0">Built with 21st dev aesthetic excellence.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
