import React, { useState } from 'react';

const Certifications = () => {
  const [focusedMedia, setFocusedMedia] = useState(null);

  const officialCertifications = [
    {
      id: 1,
      title: 'GitHub Copilot Certified (GH-300)',
      organization: 'GitHub',
      verificationLink: 'https://www.credly.com',
      placeholderImage: '/githubCopilot.png',
      bentoDimensions: 'md:col-span-2 md:row-span-1'
    },
    {
      id: 2,
      title: 'GitHub Foundations (GH-900)',
      organization: 'GitHub',
      verificationLink: 'https://www.credly.com',
      placeholderImage: '/githubFoundations.png',
      bentoDimensions: 'md:col-span-1 md:row-span-2'
    },
    {
      id: 3,
      title: 'Azure Fundamentals (AZ-900)',
      organization: 'Microsoft',
      verificationLink: 'https://learn.microsoft.com',
      placeholderImage: '/azureFundamentals.png',
      bentoDimensions: 'md:col-span-1 md:row-span-1'
    },
    {
      id: 4,
      title: 'React & Web Development System Logic',
      organization: 'Verzeo (Microsoft Partner Platform)',
      verificationLink: 'https://verzeo.com',
      placeholderImage: '/mta_certificate.jpg',
      bentoDimensions: 'md:col-span-1 md:row-span-1'
    }
  ];

  return (
    <section id="certifications" className="py-32 relative max-w-5xl mx-auto px-6 bg-slate-950">
      <div className="mb-16">
        <span className="font-mono text-xs text-violet-400 tracking-widest block mb-2 uppercase">{"// 04. CREDENTIAL_VAULT"}</span>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight">Verified Technical Competence</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]">
        {officialCertifications.map((cert) => (
          <div 
            key={cert.id}
            className={`group relative rounded-3xl bg-slate-900/20 border border-slate-900 overflow-hidden backdrop-blur-sm hover:border-teal-500/40 transition-all duration-500 flex flex-col justify-between p-6 ${cert.bentoDimensions}`}
          >
            <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 group-hover:scale-105 transition-all duration-700 pointer-events-none">
              <img src={cert.placeholderImage} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
            </div>

            <div className="z-10 flex justify-between items-start gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-500 tracking-widest block">{cert.organization}</span>
                <h3 className="text-base md:text-lg font-bold text-slate-200 mt-1 group-hover:text-teal-400 transition-colors">{cert.title}</h3>
              </div>
              
              <div className="flex gap-2 shrink-0">
                <button 
                  onClick={() => setFocusedMedia(cert)}
                  className="p-2 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-400 hover:text-teal-400 hover:border-teal-500/30 text-xs transition-all shadow-md"
                  title="Reveal Asset Window"
                >
                  {"👁️"}
                </button>
                {/* <a 
                  // href={cert.verificationLink} 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-400 hover:text-violet-400 hover:border-violet-500/30 text-xs transition-all shadow-md"
                >
                  {"↗"}
                </a> */}
              </div>
            </div>

            <div className="z-10 pt-4 border-t border-slate-900/40 flex justify-between items-center text-[10px] font-mono text-slate-500">
              <span>{"STATUS // VERIFIED_TRUE"}</span>
              <span className="opacity-0 group-hover:opacity-100 text-teal-400 transition-opacity duration-300">{"ENGAGE DATA ▹"}</span>
            </div>
          </div>
        ))}
      </div>

      {focusedMedia && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fadeIn">
          <div className="relative max-w-3xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-4 md:p-6 shadow-2xl">
            <button 
              onClick={() => setFocusedMedia(null)}
              className="absolute -top-10 right-0 font-mono text-xs text-slate-400 hover:text-teal-400 flex items-center gap-2"
            >
              {"[ EXIT_MEDIA_VIEWER ✕ ]"}
            </button>
            
            <div className="rounded-xl overflow-hidden border border-slate-950 bg-slate-950 aspect-[4/3] md:aspect-[16/10]">
              <img 
                src={focusedMedia.placeholderImage} 
                alt={focusedMedia.title} 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* <div className="mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 font-mono text-xs">
              <div>
                <p className="text-slate-200 font-sans font-bold text-base">{focusedMedia.title}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{"ISSUED BY SYSTEM // " + focusedMedia.organization}</p>
              </div>
              <a 
                href={focusedMedia.verificationLink} 
                target="_blank" 
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-teal-500 text-slate-950 font-bold hover:opacity-90 transition-opacity w-full sm:w-auto text-center"
              >
                {"EXTERNAL_VERIFICATION_LINK ↗"}
              </a>
            </div> */}
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;