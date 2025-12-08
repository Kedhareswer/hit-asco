import { Layout } from '../components/Layout';
import { MaskText } from '../components/Reveal';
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
    <div className="flex items-center gap-6 md:gap-10 px-4 md:px-8 text-dim-grey/80 hover:text-jet-black transition-colors duration-300">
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
    <section id="cover" className="bg-off-white text-jet-black pt-16 md:pt-20 pb-4 relative overflow-hidden">

      <Layout className="relative z-10">
        {/* Main Editorial Text */}
        <div className="col-span-12 md:col-span-10 md:col-start-1 mt-2 md:mt-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-[1.1] tracking-tight">
                Hi, I’m <span className="bg-black text-off-white px-2 underline decoration-2 underline-offset-4">{profileData.profile.name.split(' ')[0]}</span> — a 
                <span className="italic"> Data Analyst</span> & <span className="italic">ML Engineer</span> with a passion for turning raw data into meaningful stories.
                <br className="hidden md:block" />
                <span className="mt-4 block text-2xl md:text-3xl font-normal leading-snug">
                    Currently building predictive models and interactive dashboards using Python, Tableau, and SQL.
                </span>
            </h1>
        </div>
      </Layout>

      {/* Infinite Marquee - Full Width */}
      <div className="w-full mt-2 md:mt-3 pt-3 pb-4 overflow-hidden relative z-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-off-white via-off-white/70 to-transparent"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-off-white via-off-white/70 to-transparent"></div>
        <motion.div
          className="flex items-center whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            duration: 16,
          }}
        >
          {marqueeContent}
          {marqueeContent}
        </motion.div>
      </div>

      {/* Footer Meta */}
      <div className="w-full mt-2 md:mt-3 px-6 md:px-12 flex justify-between items-end border-t border-black/5 pt-3">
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
