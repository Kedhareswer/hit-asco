import { motion } from 'framer-motion';

export const Character = () => {
  return (
    <motion.div
      className="absolute z-10 pointer-events-none"
      initial={{ rotate: -10, y: 0 }}
      animate={{ 
        rotate: [-10, -5, -10],
        y: [0, -10, 0]
      }}
      transition={{ 
        duration: 4, 
        repeat: Infinity, 
        ease: "easeInOut" 
      }}
      style={{ top: '20%', right: '15%' }}
    >
      {/* Sticker Container */}
      <div className="relative w-32 h-32 md:w-48 md:h-48 drop-shadow-xl filter">
        {/* White Border / Cutout Effect */}
        <div className="absolute inset-[-4px] bg-white rounded-full"></div>
        
        {/* The Character Graphic (Abstract Face) */}
        <div className="relative w-full h-full bg-blue-600 rounded-full overflow-hidden border-2 border-black flex items-center justify-center">
            {/* Eyes */}
            <div className="absolute top-1/3 left-1/4 w-3 h-8 bg-black rounded-full"></div>
            <div className="absolute top-1/3 right-1/4 w-3 h-8 bg-black rounded-full"></div>
            
            {/* Mouth */}
            <div className="absolute bottom-1/3 w-1/2 h-4 border-b-4 border-black rounded-[50%]"></div>
            
            {/* Texture/Scribble Overlay */}
            <svg className="absolute inset-0 w-full h-full opacity-30 mix-blend-overlay" viewBox="0 0 100 100">
                <filter id="noise">
                    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/>
                </filter>
                <rect width="100%" height="100%" filter="url(#noise)"/>
            </svg>
            
            {/* "Mixed Media" Tape Element */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-8 bg-[#ffff00] rotate-3 opacity-90 shadow-sm"></div>
        </div>
      </div>
    </motion.div>
  );
};
