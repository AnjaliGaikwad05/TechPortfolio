import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 px-6 relative overflow-hidden bg-slate-950">
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-teal-500/5 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-violet-500/5 rounded-full blur-[120px] animate-pulse delay-1000"></div>

      <div className="max-w-5xl text-center z-10">
        <span className="font-mono text-xs text-teal-400 tracking-[0.3em] block mb-4 uppercase">
          {"// PRODUCTION_READY_FRONTEND_ENGINEER [4+ YEARS EXP]"}
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight mb-8 leading-[1.1]">
          Architecting High-Speed <br/>
          <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-violet-500 bg-clip-text text-transparent">
            Scalable Applications.
          </span>
        </h1>
        <p className="text-sm md:text-lg text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed font-sans">
          Specializing in premium dashboard visualizations, complex Redux global states, and modern architectures. Shipped scalable web apps for enterprise, agritech, and insurance models.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center font-mono text-xs tracking-wider">
          <a href="#projects" className="px-8 py-4 rounded-xl bg-gradient-to-r from-teal-500 to-violet-600 text-slate-950 font-bold hover:opacity-90 transition-all w-full sm:w-auto shadow-lg shadow-teal-500/10">
            {"EXECUTE_PROJECT_SCAN ▹"}
          </a>
          <a href="#contact" className="px-8 py-4 rounded-xl border border-slate-800 bg-slate-900/20 text-slate-300 hover:border-slate-700 transition-all w-full sm:w-auto">
            {"CONNECT_TERMINAL"}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;