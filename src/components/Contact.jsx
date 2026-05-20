import React, { useState } from 'react';

const Contact = () => {
  const [selectedPipeline, setSelectedPipeline] = useState('FULL-TIME');
  const [copyStatus, setCopyStatus] = useState(false);

  const pipelineOptions = [
    { type: 'FULL-TIME', title: '💼 Core Full-Time Position', subtitle: 'Frontend Engineer / React Architecture Roles.' },
    { type: 'PROJECT CONTRACT', title: '🚀 Project Contract Scope', subtitle: 'Building modern interfaces from scratch.' },
    { type: 'FREELANCE', title: '🛠️ Freelance Consulting', subtitle: 'Performance tuning, visualization dashboards, and code optimization.' },
    { type: 'PART-TIME', title: '⏳ Part-Time Availability', subtitle: 'Strategic development support and systematic architectural reviews.' }
  ];

  const targetEmail = 'anjaligaikwad172@gmail.com';

  const executeClipboardCopy = () => {
    navigator.clipboard.writeText(targetEmail);
    setCopyStatus(true);
    setTimeout(() => setCopyStatus(false), 2500);
  };

  return (
    <section id="contact" className="py-32 relative max-w-5xl mx-auto px-6 bg-slate-950">
      <div className="text-center mb-16">
        <span className="font-mono text-xs text-teal-400 tracking-widest block mb-2 uppercase">{"// 05. COMPILING_ENGAGEMENT"}</span>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight">Initiate Pipeline Connection</h2>
        <p className="text-slate-400 max-w-md mx-auto mt-4 text-xs md:text-sm font-sans leading-relaxed">
          Select your pipeline category below to dynamically adjust the integration script.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 bg-slate-900/10 border border-slate-900 rounded-3xl p-4 md:p-8 backdrop-blur-sm">
        
        <div className="md:col-span-2 flex flex-col gap-3">
          <label className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-1 block">
            {"[ SELECT_OPERATIONAL_DOMAIN ]"}
          </label>
          {pipelineOptions.map((opt) => (
            <button
              key={opt.type}
              onClick={() => setSelectedPipeline(opt.type)}
              className={`w-full text-left p-4 rounded-2xl border transition-all ${
                selectedPipeline === opt.type
                  ? 'bg-slate-950 border-teal-500 text-teal-400 shadow-xl shadow-teal-500/5'
                  : 'bg-slate-950/40 border-slate-900/60 text-slate-400 hover:border-slate-800'
              }`}
            >
              <div className="text-xs md:text-sm font-bold">{opt.title}</div>
              <div className="text-[11px] text-slate-500 mt-1 font-sans leading-normal">{opt.subtitle}</div>
            </button>
          ))}
        </div>

        <div className="md:col-span-3 bg-slate-950 rounded-2xl border border-slate-900 p-6 flex flex-col justify-between min-h-[320px]">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] text-slate-500 border-b border-slate-900 pb-3 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping"></span>
              <span>{"TERMINAL STATUS // SYNCED_TO_" + selectedPipeline.replace(' ', '_')}</span>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg md:text-xl font-bold text-slate-100 font-sans">
                Let's discuss my placement into your <span className="text-teal-400 underline decoration-violet-500/40 underline-offset-4">{selectedPipeline}</span> ecosystem.
              </h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-sans">
                Backed by historical experience running complete UI delivery lifecycles, reducing application initialization footprints by 25-30%, and shipping responsive web structures to live production, I will confidently manage this target workspace.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-900/60 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="w-full sm:w-auto">
              <span className="text-[9px] font-mono text-slate-500 block mb-1">{"SECURE_MAIL_LINE"}</span>
              <button 
                onClick={executeClipboardCopy}
                className="text-xs md:text-sm font-bold text-slate-300 hover:text-teal-400 transition-colors flex items-center gap-2 font-mono"
              >
                {targetEmail}
                <span className="text-[10px] font-normal text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                  {copyStatus ? 'Copied! ✓' : 'Copy'}
                </span>
              </button>
            </div>

            <a
              href={`mailto:${targetEmail}?subject=Inquiry regarding ${selectedPipeline} opportunity`}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-violet-600 text-slate-950 text-center text-xs font-mono font-bold tracking-wider hover:opacity-95 transition-opacity"
            >
              {"LAUNCH_MAIL_ROUTER ✉"}
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;