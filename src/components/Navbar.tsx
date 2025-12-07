import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const scrollToSection = (id: string) => {
    if (!isHome) return; // Only scroll if on home
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const menuItems = [
    { label: 'Cover', id: 'cover' },
    { label: 'Work', id: 'work' },
    { label: 'About', id: 'about' },
    { label: 'Recognition', id: 'recognition' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <>
      {/* The Floating Command Center */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center perspective-1000">
        <AnimatePresence>
            {isOpen && (
                <motion.div 
                    initial={{ opacity: 0, y: 20, scale: 0.9, rotateX: -15 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                    exit={{ opacity: 0, y: 20, scale: 0.9, rotateX: -15 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="mb-4 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2 flex flex-col gap-1 min-w-[240px] shadow-2xl shadow-black/50"
                    style={{ transformStyle: 'preserve-3d' }}
                >
                    {isHome ? (
                        // Scroll Links for Home
                        menuItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="w-full text-center py-3 text-sm font-medium tracking-wide text-white/70 hover:text-green-400 hover:bg-white/5 rounded-xl transition-all duration-200"
                            >
                                {item.label}
                            </button>
                        ))
                    ) : (
                        // Navigation Links for other pages
                        <Link 
                            to="/" 
                            className="w-full text-center py-3 text-sm font-medium tracking-wide text-white/70 hover:text-green-400 hover:bg-white/5 rounded-xl transition-all duration-200"
                        >
                            Return Home
                        </Link>
                    )}
                </motion.div>
            )}
        </AnimatePresence>

        <motion.button 
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="h-14 px-8 bg-black/80 backdrop-blur-xl border border-white/10 text-white rounded-full font-medium text-sm tracking-wide shadow-xl hover:bg-black/90 transition-all flex items-center gap-3"
        >
            <span className={`w-2 h-2 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)] ${isOpen ? 'bg-red-500' : 'bg-green-500 animate-pulse'}`}></span>
            {isOpen ? 'Close' : 'Menu'}
        </motion.button>
      </div>
    </>
  );
};
