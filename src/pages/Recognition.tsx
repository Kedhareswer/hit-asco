import { Reveal, MaskText } from '../components/Reveal';
import { profileData } from '../data/profile';

export const Recognition = () => {
  // Split certificates for the layout
  const certsLeft = profileData.certificates.slice(0, Math.ceil(profileData.certificates.length / 2));
  const certsRight = profileData.certificates.slice(Math.ceil(profileData.certificates.length / 2));

  return (
    <section id="recognition" className="min-h-screen bg-silver text-off-white md:text-off-white/90 relative overflow-hidden"> 
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
         <video 
            autoPlay 
            muted 
            loop 
            playsInline
            poster="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover opacity-60 grayscale contrast-125 mix-blend-multiply"
         >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-circuit-board-97-large.mp4" type="video/mp4" />
         </video>
         <div className="absolute inset-0 bg-[#D4D4D4]/40 mix-blend-multiply"></div>
      </div>

      <div className="min-h-screen p-8 md:p-12 relative z-10">
        <div className="grid grid-cols-4 md:grid-cols-12 gap-4 h-full">
            <div className="col-span-12 mb-12">
                <span className="text-xs uppercase tracking-wide"><MaskText>Certificates & Training</MaskText></span>
            </div>

            <div className="col-span-12 md:col-span-10 md:col-start-1 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                <div className="space-y-4">
                    {certsLeft.map((cert, i) => (
                        <Reveal key={i} delay={i * 0.05}>
                            <div className="flex flex-col gap-1 border-b border-white/20 pb-4">
                                <span className="text-2xl md:text-3xl font-medium tracking-tight text-white">{cert.name}</span>
                                <div className="flex justify-between text-sm text-white/60">
                                    <span>{cert.institution}</span>
                                    <span>{cert.date}</span>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
                <div className="space-y-4">
                    {certsRight.map((cert, i) => (
                        <Reveal key={i} delay={0.3 + (i * 0.05)}>
                            <div className="flex flex-col gap-1 border-b border-white/20 pb-4">
                                <span className="text-2xl md:text-3xl font-medium tracking-tight text-white">{cert.name}</span>
                                <div className="flex justify-between text-sm text-white/60">
                                    <span>{cert.institution}</span>
                                    <span>{cert.date}</span>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};
