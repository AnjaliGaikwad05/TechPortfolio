import React from 'react';

const Experience = () => {
  const corporateHistory = [
    {
      company: 'HITACHI DIGITAL SERVICES [PUNE, INDIA]',
      role: 'Cloud Infrastructure-As-A-Service (IaaS) — Entry Professional',
      period: 'JANUARY 2022 — PRESENT',
      context: 'Spearheaded frontend lifecycles and application scaling mechanics for high-visibility industrial clients.',
      bulletMetrics: [
        'Boosted application rendering performance benchmarks by 25-30% via lazy loading split routing and clean Redux logic.',
        'Engineered analytic instrumentation dashboards for industrial data tracking, increasing stakeholder interactivity by 40%.',
        'Led frontend builds for an e-commerce agriculture system, supplying 10+ decoupled, reusable system components to production.',
        'Developed and supported 15+ comprehensive view states across large scale financial insurance modules.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-32 max-w-5xl mx-auto px-6 bg-slate-950">
      <div className="mb-16">
        <span className="text-teal-400 font-mono text-xs tracking-widest block mb-2">{"// 01. TIMELINE_HISTORY"}</span>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight">Professional Track</h2>
      </div>

      <div className="relative border-l border-slate-900 pl-6 md:pl-10 ml-2">
        {corporateHistory.map((item, index) => (
          <div key={index} className="relative group">
            <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-teal-400 group-hover:bg-teal-400 transition-colors duration-300" />
            
            <span className="text-xs font-mono text-violet-400 tracking-widest block uppercase">{item.period}</span>
            <h3 className="text-xl md:text-2xl font-bold mt-1 text-slate-100">{item.role}</h3>
            <h4 className="text-sm font-mono text-teal-400 mt-0.5 mb-4">{item.company}</h4>
            <p className="text-slate-400 text-sm md:text-base mb-6 max-w-3xl leading-relaxed">{item.context}</p>
            
            <ul className="space-y-3 max-w-3xl font-sans text-sm text-slate-400">
              {item.bulletMetrics.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-teal-500 font-mono mt-0.5">{"▹"}</span>
                  <span className="leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;