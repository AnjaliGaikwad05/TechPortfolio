import React, { useState } from 'react';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('ALL');
  
  const internalProjects = [
    {
      title: 'Industrial R&D Telemetry Analytics',
      scope: 'ENTERPRISE',
      summary: 'Real-time state dashboards visualizing industrial cloud insights for direct client operations.',
      technologies: ['React.js', 'Redux State Engine', 'Plotly.js', 'Chart.js', 'Ant Design']
    },
    {
      title: 'Smart Ag Agritech E-Commerce Marketplace',
      scope: 'AGRITECH',
      summary: 'High-performance end-to-end commercial procurement engine with cached RESTful interaction pipelines.',
      technologies: ['React Engine', 'Sass Layouts', 'Webpack Bundler', 'API Integration Layers']
    },
    {
      title: 'Large-Scale Enterprise Insurance Modules',
      scope: 'FINTECH',
      summary: 'Built and tested over 15+ highly responsive interface flows mapped under modern agile sprint methodologies.',
      technologies: ['React Standard Core', 'Redux Hooks API', 'React-Bootstrap Layouts', 'Jest Unit Testing']
    }
  ];

  const taxonomy = ['ALL', 'ENTERPRISE', 'AGRITECH', 'FINTECH'];
  const compiledView = activeCategory === 'ALL' ? internalProjects : internalProjects.filter(p => p.scope === activeCategory);

  return (
    <section id="projects" className="py-32 max-w-5xl mx-auto px-6 bg-slate-950">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-teal-400 font-mono text-xs tracking-widest block mb-2">{"// 03. HISTORICAL_BUILDS"}</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">Production Implementations</h2>
        </div>
        
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          {taxonomy.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl border transition-all ${
                activeCategory === cat ? 'bg-teal-500 text-slate-950 border-teal-500 font-bold' : 'border-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {compiledView.map((proj, idx) => (
          <div key={idx} className="flex flex-col justify-between p-6 rounded-2xl bg-gradient-to-b from-slate-900/30 to-slate-950 border border-slate-900 hover:border-slate-800 transition-all duration-300 group">
            <div>
              <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest block mb-2">{proj.scope}</span>
              <h3 className="text-lg font-bold mb-3 text-slate-100 group-hover:text-teal-400 transition-colors">{proj.title}</h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed mb-6 font-sans">{proj.summary}</p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-900/60">
              {proj.technologies.map((techItem, i) => (
                <span key={i} className="text-[10px] font-mono text-violet-400 bg-violet-950/20 px-2 py-0.5 rounded border border-violet-900/20">
                  {techItem}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;