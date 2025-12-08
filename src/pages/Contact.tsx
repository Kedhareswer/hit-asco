import { Layout } from '../components/Layout';
import { Reveal, MaskText } from '../components/Reveal';
import { motion } from 'framer-motion';
import { profileData } from '../data/profile';

export const Contact = () => {
  return (
    <section id="contact" className="min-h-screen bg-jet-black text-off-white flex flex-col">
      <Layout className="h-full flex-grow flex flex-col">
        {/* Title */}
        <div className="col-span-12 mt-8 md:mt-16">
            <h1 className="text-4xl md:text-6xl font-medium tracking-tight">
                <MaskText>Let's work together</MaskText>
            </h1>
        </div>

        {/* Hero Graphic (Grey Square) */}
        <div className="col-span-12 md:col-span-4 md:col-start-9 mt-12 md:mt-0">
             <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="aspect-square w-full rounded-sm relative overflow-hidden"
             >
                <div 
                  className="absolute inset-0 bg-center bg-cover"
                  style={{ backgroundImage: "url('/contact.jpg')" }}
                ></div>
             </motion.div>
        </div>

        {/* Footer Contact Info */}
        <div className="col-span-12 mt-auto pb-8 grid grid-cols-4 md:grid-cols-12 gap-4 border-t border-charcoal pt-4">
            <div className="col-span-4 md:col-span-3">
                <Reveal delay={0.1}>
                    <p className="font-medium">+91 {profileData.profile.phone}</p>
                    <a href={`mailto:${profileData.profile.email}`} className="block underline decoration-dim-grey underline-offset-4 hover:text-white transition-colors">{profileData.profile.email}</a>
                </Reveal>
            </div>
            
            {/* Socials Table - Aligned Right */}
            <div className="col-span-4 md:col-start-8 md:col-span-5 text-sm text-dim-grey space-y-2">
                <Reveal delay={0.2}>
                    <div className="flex justify-between border-b border-charcoal pb-1">
                        <span>LinkedIn</span>
                        <a href={`https://${profileData.profile.linkedin}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">hitheswar-naidu</a>
                    </div>
                </Reveal>
                <Reveal delay={0.25}>
                    <div className="flex justify-between border-b border-charcoal pb-1">
                        <span>GitHub</span>
                        <a href={`https://${profileData.profile.github}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">HitheswarNaidu</a>
                    </div>
                </Reveal>
            </div>
        </div>
      </Layout>
    </section>
  );
};
