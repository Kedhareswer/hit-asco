import { Layout, GridColumn } from './Layout';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { profileData } from '../data/profile';

interface ProjectProps {
  id: number;
  variant: 'split' | 'bento' | 'gallery';
  name: string;
  client: string;
  year: string;
  category: string;
  link?: string;
  tools?: string[];
  images?: string[];
  description1: string;
  description2: string;
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-10%" },
  transition: { duration: 0.6, ease: "easeOut" as const }
};

const imageReveal = {
  initial: { opacity: 0, scale: 0.98 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, margin: "-10%" },
  transition: { duration: 0.8, ease: "easeOut" as const }
};

export const ProjectItem = ({ variant, name, client, year, category, link = 'Link', tools, images = [], description1, description2 }: ProjectProps) => {
  // Helpers for safe image access
  const img1 = images[0];
  const img2 = images[1] || img1;
  const img3 = images[2] || img1;
  const img4 = images[3] || img2;
  const img5 = images[4] || img3;

  return (
    <div className="min-h-screen flex flex-col justify-center py-24 border-b border-silver/30 last:border-0">
      <Layout>
        {/* ... (Header Row remains same) ... */}
        <motion.div {...fadeInUp} className="col-span-12 grid grid-cols-12 gap-4 mb-12 items-start">
          {/* Name & Client */}
          <div className="col-span-12 md:col-span-3">
            <h3 className="text-xl font-bold tracking-tight">{name}</h3>
            <p className="text-dim-grey text-sm">{client}</p>
            {/* Tools Tags */}
            {tools && (
              <div className="mt-2 flex flex-wrap gap-1">
                {tools.map(tool => (
                  <span key={tool} className="text-[10px] uppercase tracking-wider border border-dim-grey/30 px-1.5 py-0.5 rounded-full text-dim-grey">
                    {tool}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Year */}
          <div className="col-span-6 md:col-span-2 text-sm text-dim-grey">
            {year}
          </div>

          {/* Category */}
          <div className="col-span-6 md:col-span-2 text-sm text-jet-black">
            {category}
          </div>

          {/* Link */}
          <div className="col-span-6 md:col-span-1 text-sm font-medium underline decoration-dim-grey underline-offset-4 cursor-pointer hover:text-dim-grey transition-colors">
            {link}
          </div>

          {/* Description Columns */}
          <div className="col-span-12 md:col-span-4 text-xs leading-relaxed text-dim-grey space-y-4 md:space-y-0 md:grid md:grid-cols-2 md:gap-4">
            <p>{description1}</p>
            <p>{description2}</p>
          </div>
        </motion.div>

        {/* Variant A: Split Vertical */}
        {variant === 'split' && (
          <>
            <motion.div {...imageReveal} className="col-span-12 md:col-span-6 h-[60vh] bg-dim-grey/20 rounded-sm overflow-hidden group relative">
              <img src={img1} alt={name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
            </motion.div>
            <motion.div {...imageReveal} transition={{ delay: 0.2 }} className="col-span-12 md:col-span-6 h-[60vh] bg-dim-grey/20 rounded-sm overflow-hidden group relative">
              <img src={img2} alt={name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0 transition-all" />
            </motion.div>
          </>
        )}

        {/* Variant B: Bento Grid */}
        {variant === 'bento' && (
          <>
            {/* Large Main Image */}
            <GridColumn colSpan={6} className="h-[60vh] bg-dim-grey/20 rounded-sm overflow-hidden group relative">
              <img src={img1} alt={name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-8 border border-white/20 rounded bg-white/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </GridColumn>

            {/* Right Side Stack */}
            <GridColumn colSpan={6} className="grid grid-cols-2 gap-4 h-[60vh]">
              <div className="col-span-2 h-full bg-dim-grey/20 rounded-sm relative overflow-hidden group">
                <img src={img2} alt="Detail" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="col-span-1 h-full bg-jet-black rounded-sm flex items-center justify-center relative overflow-hidden">
                <img src={img3} className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay" />
                <span className="text-off-white text-xs font-mono relative z-10">DATA.VIZ</span>
              </div>
              <div className="col-span-1 h-full bg-dim-grey/20 rounded-sm relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 opacity-80"></div>
              </div>
            </GridColumn>
          </>
        )}

        {/* Variant C: Full Gallery */}
        {variant === 'gallery' && (
          <div className="col-span-12 grid grid-cols-4 gap-4">
            <motion.div {...imageReveal} className="col-span-4 aspect-video bg-dim-grey/20 rounded-sm relative overflow-hidden group">
              <img src={img1} alt={name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </motion.div>
            <motion.div {...imageReveal} transition={{ delay: 0.1 }} className="col-span-1 aspect-square bg-jet-black rounded-sm flex items-center justify-center text-white/50 text-xs overflow-hidden relative">
              <img src={img2} className="absolute inset-0 w-full h-full object-cover opacity-60" />
            </motion.div>
            <motion.div {...imageReveal} transition={{ delay: 0.2 }} className="col-span-1 aspect-square bg-dim-grey/20 rounded-sm overflow-hidden">
              <img src={img3} className="w-full h-full object-cover grayscale" />
            </motion.div>
            <motion.div {...imageReveal} transition={{ delay: 0.3 }} className="col-span-1 aspect-square bg-dim-grey/20 rounded-sm overflow-hidden">
              <img src={img4} className="w-full h-full object-cover" />
            </motion.div>
            <motion.div {...imageReveal} transition={{ delay: 0.4 }} className="col-span-1 aspect-square bg-white border border-dim-grey/20 rounded-sm flex items-center justify-center text-[10px] text-dim-grey p-2 text-center overflow-hidden relative">
              <img src={img5} className="absolute inset-0 w-full h-full object-cover opacity-20" />
              <span className="relative z-10">Analysis<br/>Complete</span>
            </motion.div>
          </div>
        )}
      </Layout>
    </div>
  );
};

export const SelectedWork = () => {
    return (
        <section id="work" className="bg-off-white text-jet-black">
             {profileData.projects.map((project, index) => (
                 <ProjectItem key={index} {...project} />
             ))}
             
             {/* View All Projects Link */}
             <div className="py-24 text-center">
                <Link to="/projects" className="inline-block text-xl font-medium border-b border-jet-black pb-1 hover:text-dim-grey hover:border-dim-grey transition-colors">
                    View All Projects →
                </Link>
             </div>
        </section>
    );
};
