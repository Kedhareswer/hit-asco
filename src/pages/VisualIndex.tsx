import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Reveal, MaskText } from '../components/Reveal';
import { motion } from 'framer-motion';
import { profileData } from '../data/profile';

// Create a list of 12 items: 3 real projects, rest placeholders
const allProjects = [
    ...profileData.projects.map((p, i) => ({
        id: p.id,
        name: p.name,
        page: [1, 4, 7][i],
        image: p.images?.[0] // Pass the main image
    })),
    ...Array.from({ length: 9 }, (_, i) => ({
        id: i + 4,
        name: "Coming Soon",
        page: 10 + (i * 3),
        image: null
    }))
];

export const VisualIndex = () => {
  return (
    <div className="min-h-screen bg-off-white text-jet-black pt-24 pb-12 relative">
      {/* Floating Close Button */}
      <Link to="/" className="fixed top-8 right-8 z-50 mix-blend-difference text-white group">
        <div className="flex items-center gap-2 bg-jet-black/10 backdrop-blur-sm px-6 py-3 rounded-full border border-jet-black/20 hover:bg-jet-black hover:text-off-white transition-all duration-300">
            <span className="text-xs font-bold uppercase tracking-wide">Close Index</span>
            <span className="text-lg leading-none">×</span>
        </div>
      </Link>

      <Layout>
        {/* Header */}
        <div className="col-span-12 flex justify-between mb-12 relative">
             <div className="text-sm text-dim-grey">
                 <MaskText>Index</MaskText>
                 <div className="text-jet-black font-medium mt-1"><MaskText>Projects</MaskText></div>
             </div>
             
             {/* Mixed Media Note */}
             <div className="absolute top-0 left-32 md:left-48 -rotate-6 hidden md:block opacity-80">
                <div className="font-serif italic text-dim-grey text-sm bg-[#ffff00]/30 px-2 py-1 transform -skew-x-12">
                    * selected works '24-'25
                </div>
                <div className="w-8 h-px bg-dim-grey absolute -bottom-2 right-0 rotate-12"></div>
             </div>
        </div>

        {/* Left Column: List */}
        <div className="hidden md:block md:col-span-3">
            <div className="space-y-1">
                {allProjects.map((p, i) => (
                    <Reveal key={p.id} delay={i * 0.05}>
                        <div className="flex text-xs leading-relaxed">
                            <span className="w-8 text-dim-grey">{p.page}</span>
                            <span className="font-medium">{p.name}</span>
                        </div>
                    </Reveal>
                ))}
            </div>
        </div>

        {/* Right Column: Grid */}
        <div className="col-span-12 md:col-span-8 md:col-start-5 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-12">
            {allProjects.map((p, i) => (
                <motion.div 
                    key={p.id} 
                    className="group cursor-pointer"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.5 }}
                >
                    <div className="aspect-[3/4] bg-dim-grey/30 rounded-sm mb-3 group-hover:bg-dim-grey/40 transition-colors overflow-hidden relative">
                        {/* Thumbnail Logic */}
                        {p.image ? (
                            <img 
                                src={p.image} 
                                alt={p.name} 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                            />
                        ) : (
                            <div className="w-full h-full bg-dim-grey/10 group-hover:bg-dim-grey/20 transition-colors flex items-center justify-center">
                                <span className="text-dim-grey/30 text-xs font-mono">TBA</span>
                            </div>
                        )}
                        
                         {/* Number overlay */}
                         <div className="absolute bottom-2 right-2 text-xs font-bold text-black/50 mix-blend-overlay">
                            {String(p.page).padStart(2, '0')}
                         </div>
                    </div>
                    <div className="text-xs font-medium">{p.name}</div>
                </motion.div>
            ))}
        </div>
      </Layout>
    </div>
  );
};
