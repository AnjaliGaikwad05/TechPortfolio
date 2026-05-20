import React from 'react';

const Skills = () => {
  const skillMatrix = [
    {
      domain: 'Core Programming & State Architecture',
      tags: ['React.js', 'Redux / Redux Toolkit', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'React Hooks Framework']
    },
    {
      domain: 'Data Visualization & UI Frameworks',
      tags: ['Tailwind CSS', 'Ant Design', 'Material UI (MUI)', 'Bootstrap / Sass', 'Chart.js / Plotly.js', 'React-Flow Componentry']
    },
    {
      domain: 'Cloud Ecosystem & Toolchains',
      tags: ['Git / GitLab / GitHub', 'AWS Cloud', 'Azure Services', 'Webpack Automation', 'Postman / Swagger', 'CI/CD Jenkins', 'Agile Jira Logs']
    }
  ];

  return (
    <section id="skills" className="py-32 bg-slate-950 border-y border-slate-900/40">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-teal-400 font-mono text-xs tracking-widest block mb-2">{"// 02. SYSTEM_CAPABILITIES"}</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">Technical Stack Matrix</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {skillMatrix.map((matrix, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-900/20 border border-slate-900/60 hover:border-slate-800 transition-all duration-300">
              <h3 className="text-sm font-mono text-slate-300 mb-6 pb-2 border-b border-slate-900">{matrix.domain}</h3>
              <div className="flex flex-wrap gap-2">
                {matrix.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg bg-slate-950 text-slate-400 text-xs font-mono border border-slate-900/60 hover:text-teal-400 transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;