import React, { useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { impactData, historyData } from "./OurImpact";

/** * Sub-component: Impact Metric Card
 * Refactored for a cleaner, "stat-heavy" dashboard feel
 */
const MetricCard = ({ label, value }) => (
  <div className="flex flex-col p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <span className="text-4xl font-black text-blue-600 mb-1">{value}</span>
    <span className="text-[11px] uppercase tracking-widest font-bold text-slate-400">
      {label}
    </span>
  </div>
);

/**
 * Sub-component: Sidebar Info Card
 * Refactored with better iconography and vertical spacing
 */
const InfoSidebar = ({ location, dates }) => (
  <aside className="lg:col-span-1 space-y-6">
    <div className="sticky top-24">
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 mb-6">
        <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-8">
          Project Logistics
        </h4>
        
        <div className="space-y-8">
          <div className="flex gap-5">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
              📍
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Location</p>
              <p className="text-slate-900 font-bold leading-tight">{location}</p>
            </div>
          </div>

          <div className="flex gap-5">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
              📅
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Timeline</p>
              <p className="text-slate-900 font-bold leading-tight">{dates}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-600 rounded-3xl p-8 text-white relative overflow-hidden group">
        {/* Abstract background shape */}
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
        
        <h4 className="text-2xl font-bold mb-4 relative z-10">Scale this Impact</h4>
        <p className="text-blue-100 text-sm mb-8 leading-relaxed relative z-10">
          Your support directly funds digital literacy programs in 80+ schools across Nepal.
        </p>
        <Link
          to="/donate-us"
          className="block w-full text-center py-4 rounded-xl bg-white text-blue-600 font-bold hover:bg-blue-50 transition-colors relative z-10 shadow-lg shadow-blue-900/20"
        >
          Partner with Us
        </Link>
      </div>
    </div>
  </aside>
);

function ImpactDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = useMemo(() => {
    const allData = [...impactData, ...historyData];
    return allData.find((data) => data.id === id);
  }, [id]);

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-4xl shadow-xl mb-6">🔍</div>
        <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Detail Missing</h2>
        <button
          onClick={() => navigate("/our-impact")}
          className="mt-6 px-8 py-3 bg-blue-600 text-white rounded-full font-bold shadow-lg hover:shadow-blue-200 transition-all"
        >
          Return to Overview
        </button>
      </div>
    );
  }

  return (
    <article className="bg-[#FCFDFF] min-h-screen">
      {/* Header Navigation */}
      <header className=" w-full bg-secondary/10 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/our-impact" className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors tracking-widest flex items-center gap-2">
            <span>←</span> IMPACT REPOSITORY
          </Link>
          <div className="text-xs font-black tracking-widest text-slate-900 uppercase">Code For Change</div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black text-primary tracking-tighter leading-none mb-8">
            {item.title}
          </h1>
          <div className="relative rounded-[2.5rem] overflow-hidden aspect-21/9 shadow-2xl">
            <img
              src={item.image || "https://via.placeholder.com/1200x600"}
              alt={item.title}
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-[2s]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <main className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 md:gap-24">
          
          {/* Main Narrative */}
          <div className="lg:col-span-2">
            <div className="mb-16">
              <span className="text-blue-600 font-black text-xs uppercase tracking-widest block mb-4">Background & Story</span>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Empowering through Action</h2>
              <p className="text-slate-600 text-xl leading-relaxed font-medium">
                {item.fullStory || item.description}
              </p>
            </div>

            {item.metrics && (
              <div className="mb-16">
                <span className="text-blue-600 font-black text-xs uppercase tracking-widest block mb-6">Outcome Data</span>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {item.metrics.map((metric, index) => (
                    <MetricCard key={index} {...metric} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <InfoSidebar location={item.location} dates={item.dates} />
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="bg-slate-900 py-24 px-6 text-white overflow-hidden relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h3 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">Driven by results, <br/>led by youth.</h3>
          <p className="text-slate-400 text-lg mb-12 max-w-xl mx-auto">See how we're scaling these initiatives across all 7 provinces of Nepal.</p>
          <Link
            to="/our-impact"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-slate-900 rounded-full font-black hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1"
          >
            Explore More Impacts <span>→</span>
          </Link>
        </div>
        {/* Design Element */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -mr-48 -mt-48" />
      </footer>
    </article>
  );
}

export default ImpactDetail;