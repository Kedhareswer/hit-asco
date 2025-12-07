import { Layout } from '../components/Layout';
import { MaskText } from '../components/Reveal';
import { Character } from '../components/Character';
import { profileData } from '../data/profile';
import { motion } from 'framer-motion';

// Mixed Media Symbols (SVG Components)
const Star = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" fill="currentColor"/>
  </svg>
);

const Scribble = () => (
  <svg width="40" height="20" viewBox="0 0 40 20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M2 10C5 2 10 18 15 10C20 2 25 18 30 10C35 2 38 10 38 10" strokeLinecap="round"/>
  </svg>
);

const Circle = () => (
  <div className="w-4 h-4 rounded-full border-2 border-currentColor"></div>
);

const DataDots = () => (
  <div className="flex gap-1">
    <div className="w-1.5 h-1.5 bg-currentColor rounded-full"></div>
    <div className="w-1.5 h-1.5 bg-currentColor rounded-full opacity-50"></div>
    <div className="w-1.5 h-1.5 bg-currentColor rounded-full opacity-25"></div>
  </div>
);

const MarqueeItem = ({ children }: { children: React.ReactNode }) => (
    <div className="flex items-center gap-12 md:gap-24 px-6 md:px-12 text-dim-grey opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
        {children}
    </div>
);

export const Cover = () => {
  const marqueeContent = (
    <>
        <MarqueeItem><Star /></MarqueeItem>
        <MarqueeItem><span className="font-serif italic text-xl">Data</span></MarqueeItem>
        <MarqueeItem><Scribble /></MarqueeItem>
        <MarqueeItem><span className="font-mono text-xs uppercase tracking-widest border border-currentColor px-2 rounded-full">Viz</span></MarqueeItem>
        <MarqueeItem><Circle /></MarqueeItem>
        <MarqueeItem><span className="font-serif italic text-xl">Story</span></MarqueeItem>
        <MarqueeItem><DataDots /></MarqueeItem>
        <MarqueeItem><Star /></MarqueeItem>
        <MarqueeItem><span className="font-mono text-xs uppercase tracking-widest border border-currentColor px-2 rounded-full">Code</span></MarqueeItem>
        <MarqueeItem><Scribble /></MarqueeItem>
    </>
  );

  return (
    <section id="cover" className="min-h-screen bg-off-white text-jet-black flex flex-col pt-32 pb-12 relative overflow-hidden">
      {/* Background Noise/Character */}
      <div className="absolute top-10 right-10 z-0 opacity-50 scale-75 md:scale-100">
         <Character />
      </div>

      <Layout className="h-full flex-grow relative z-10 flex flex-col justify-center">
        {/* Main Editorial Text */}
        <div className="col-span-12 md:col-span-10 md:col-start-1 mt-12 md:mt-24">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-[1.1] tracking-tight">
                Hi, I’m <span className="text-blue-600 underline decoration-2 underline-offset-4 cursor-pointer hover:bg-blue-100 transition-colors px-1 rounded">{profileData.profile.name.split(' ')[0]}</span> — a 
                <span className="italic"> Data Analyst</span> & <span className="italic">ML Engineer</span> with a passion for turning raw data into 
                <span className="text-orange-500 underline decoration-2 underline-offset-4 cursor-pointer hover:bg-orange-100 transition-colors px-1 rounded"> meaningful stories</span>.
                <br className="hidden md:block" />
                <span className="mt-4 block">
                    Currently building predictive models and interactive dashboards using 
                    <span className="text-purple-600 underline decoration-2 underline-offset-4 cursor-pointer hover:bg-purple-100 transition-colors px-1 rounded"> Python</span>, 
                    <span className="text-purple-600 underline decoration-2 underline-offset-4 cursor-pointer hover:bg-purple-100 transition-colors px-1 rounded"> Tableau</span>, and 
                    <span className="text-purple-600 underline decoration-2 underline-offset-4 cursor-pointer hover:bg-purple-100 transition-colors px-1 rounded"> SQL</span>.
                </span>
            </h1>
        </div>
      </Layout>

      {/* Infinite Marquee - Full Width */}
      <div className="w-full mt-auto pt-24 pb-12 overflow-hidden flex relative z-10">
        <motion.div 
            className="flex items-center whitespace-nowrap"
            animate={{ x: [0, -1000] }}
            transition={{ 
                repeat: Infinity, 
                ease: "linear", 
                duration: 20 
            }}
        >
            {marqueeContent}
            {marqueeContent}
            {marqueeContent}
            {marqueeContent}
        </motion.div>
      </div>

      {/* Footer Meta - Absolute Bottom */}
      <div className="absolute bottom-8 left-0 w-full px-6 md:px-12 flex justify-between items-end border-t border-black/5 pt-4">
          <div>
            <div className="overflow-hidden">
              <MaskText className="text-sm font-sans uppercase tracking-widest text-dim-grey">Welcome</MaskText>
            </div>
          </div>
          <div className="overflow-hidden">
             <MaskText className="text-4xl font-serif italic text-jet-black">2026</MaskText>
          </div>
      </div>
    </section>
  );
};
