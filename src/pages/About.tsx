import { Layout } from '../components/Layout';
import { Reveal, MaskText } from '../components/Reveal';
import { motion } from 'framer-motion';
import { profileData } from '../data/profile';

export const AboutSection = () => {
  return (
    <section id="about" className="min-h-screen bg-jet-black text-off-white py-24 flex items-center">
      <Layout>
         {/* Left Column - Large Image */}
         <div className="col-span-12 md:col-span-5">
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8 }}
               viewport={{ once: true }}
               className="w-full aspect-[4/5] bg-dim-grey/30 rounded-sm relative overflow-hidden"
             >
                {/* Abstract Data Art Placeholder */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 to-purple-900/40 mix-blend-overlay"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 border border-white/20 rounded-full animate-pulse"></div>
                </div>
             </motion.div>
         </div>

         {/* Right Column - Content */}
         <div className="col-span-12 md:col-start-7 md:col-span-6 flex flex-col justify-between h-full">
             <div className="mb-16">
                {/* Header for About */}
                <div className="flex justify-between items-start mb-4">
                    <div className="text-sm text-off-white font-medium"><MaskText>About</MaskText></div>
                </div>
                
                {/* Bio Text */}
                <div className="text-dim-grey text-lg md:text-xl leading-relaxed">
                    <Reveal>
                        <p>
                            I am a Data Scientist and Analyst based in {profileData.profile.location}. 
                            Specializing in turning complex datasets into actionable insights using Python, Tableau, and Machine Learning.
                        </p>
                    </Reveal>
                    <br />
                    <Reveal delay={0.3}>
                        <p>
                            With a strong foundation in {profileData.technicalSkills.languages.join(", ")}, I build predictive models and interactive dashboards that drive decision-making.
                        </p>
                    </Reveal>
                </div>
             </div>

             <div className="space-y-12">
                 {/* Education */}
                 <div>
                    <div className="text-sm text-off-white font-medium mb-6"><MaskText>Education</MaskText></div>
                    <div className="space-y-0">
                        {profileData.education.map((edu, i) => (
                            <Reveal key={i} delay={i * 0.1} width="100%">
                                <div className="flex justify-between border-b border-charcoal py-3 text-dim-grey hover:text-off-white transition-colors cursor-default">
                                    <span className="text-sm">{edu.role}</span>
                                    <div className="text-right">
                                        <div className="text-sm text-white">{edu.institution}</div>
                                        <div className="text-xs text-dim-grey font-variant-numeric tabular-nums">{edu.year}</div>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                 </div>

                 {/* Technical Skills */}
                 <div>
                    <div className="text-sm text-off-white font-medium mb-6"><MaskText>Proficient At</MaskText></div>
                    <Reveal width="100%">
                        <div className="flex flex-wrap gap-2">
                            {profileData.technicalSkills.technologies.concat(profileData.technicalSkills.skills).map((skill, i) => (
                                <span key={i} className="text-xs border border-dim-grey/30 px-3 py-1 rounded-full text-dim-grey hover:border-white/50 hover:text-white transition-colors cursor-default">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </Reveal>
                 </div>
             </div>
         </div>
      </Layout>
    </section>
  );
};
