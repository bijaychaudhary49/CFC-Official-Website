import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  FiUsers,
  FiCalendar,
  FiAward,
  FiArrowLeft,
  FiMapPin,
  FiActivity,
} from "react-icons/fi";
import { EventData } from "../Data/EventData";
import { provinces } from "./Provinces";

const ProvinceDetails = () => {
  const { provinceName } = useParams();

  const displayName = provinceName
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());

  const activeProvince = provinces.find(
    (p) => p.name.toLowerCase() === displayName.toLowerCase(),
  );

  const provinceEvent = EventData.filter(
    (event) => event.province.toLowerCase() === displayName.toLowerCase(),
  );

  const themeColor = activeProvince?.colorCode;

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 font-sans selection:bg-blue-100">
      {/* 1. Cinematic Hero Section */}
      <section className="relative h-[75vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000"
            className="w-full h-full object-cover opacity-60 scale-105 animate-subtle-zoom"
            alt="Hero Background"
          />
          {/* Dynamic Gradient Overlay */}
          <div
            className="absolute inset-0 mix-blend-multiply opacity-70"
            style={{ backgroundColor: themeColor }}
          />
          {/* <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#FAFAFA]" /> */}
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <Link
            to="/provinces"
            className="inline-flex items-center gap-2 mb-8 px-6 py-2 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-black uppercase tracking-[0.3em] border border-white/20 hover:bg-white/20 transition-all"
          >
            <FiArrowLeft /> Back to Network
          </Link>
          <h1 className="text-6xl md:text-9xl font-black text-white mb-6 uppercase tracking-tightest leading-none">
            {displayName}
            <span className="block text-3xl md:text-5xl font-light opacity-70 tracking-normal mt-4 italic font-serif lowercase">
              Chapter
            </span>
          </h1>
        </div>

        {/* Floating Watermark */}
        <div className="absolute -bottom-10 -right-10 text-[25rem] font-black text-white/[0.03] select-none pointer-events-none leading-none">
          {displayName[0]}
        </div>
      </section>

      {/* 2. Floating Stats Glass-morphism */}
      <section className="max-w-7xl mx-auto px-6 -mt-24 relative z-30">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={<FiUsers />}
            label="Total Impact"
            value="120+"
            accent={themeColor}
          />
          <StatCard
            icon={<FiCalendar />}
            label="Initiatives"
            value="24"
            accent={themeColor}
          />
          <StatCard
            icon={<FiAward />}
            label="Tenure Cycle"
            value="24/25"
            accent={themeColor}
          />
          <StatCard
            icon={<FiActivity />}
            label="CR Network"
            value="18"
            accent={themeColor}
          />
        </div>
      </section>

      {/* 3. Narrative & Visual Split */}
      <section className="max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-24 items-center">
        <div className="order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-6">
            <FiMapPin style={{ color: themeColor }} /> Regional Presence
          </div>
          <h2 className="text-5xl font-black text-slate-900 mb-8 tracking-tighter leading-[1.1]">
            Bridging the gap in <br />
            <span style={{ color: themeColor }}>Digital Excellence.</span>
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed mb-10 font-medium">
            The {displayName} chapter is more than a team; it’s a high-velocity
            incubator. We bridge the critical divide between theoretical
            curriculum and global industrial standards for IT students.
          </p>

          <div className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-2xl shadow-slate-200/50 flex gap-6 items-center group hover:border-slate-200 transition-colors">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg shrink-0 group-hover:scale-110 transition-transform"
              style={{ backgroundColor: themeColor }}
            >
              CR
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-lg">
                Class Representatives
              </h4>
              <p className="text-slate-500 text-sm font-medium">
                Connecting 15+ premium institutions to our core mission.
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 relative">
          {/* Artistic Image Stack */}
          <div className="relative z-10 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=500"
              className="rounded-[2.5rem] shadow-2xl translate-y-12"
              alt="Collab"
            />
            <img
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=500"
              className="rounded-[2.5rem] shadow-2xl"
              alt="Code"
            />
          </div>
          {/* Background Accent Deco */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-slate-100 -rotate-6 rounded-[3rem] -z-10" />
        </div>
      </section>

      {/* 4. Progress Roadmap */}
      <section className="py-32 bg-slate-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h2 className="text-4xl font-black mb-16 text-white text-center tracking-tight">
            Strategic Roadmap
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            {["Awareness", "Skill Building", "Placement"].map((goal, i) => (
              <div
                key={i}
                className="relative p-10 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-sm group hover:bg-white/10 transition-all"
              >
                <span className="text-6xl font-black absolute -top-8 -left-4 text-white/5 group-hover:text-white/10 transition-colors">
                  0{i + 1}
                </span>
                <h4 className="text-xl font-bold mb-6 text-white">{goal}</h4>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${80 - i * 20}%`,
                      backgroundColor: themeColor,
                      boxShadow: `0 0 20px ${themeColor}66`,
                    }}
                  />
                </div>
                <p className="text-white/40 text-[10px] mt-4 font-black uppercase tracking-widest">
                  Target Reach: {80 - i * 20}%
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Team - Modern Executive Look */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-4">
          <h2 className="text-5xl font-black text-slate-900 tracking-tight">
            The Leadership
          </h2>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em]">
            Board of Executives
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="text-center group">
              <div className="relative mb-6">
                <div className="absolute inset-0 rounded-full scale-110 border-2 border-dashed border-slate-200 group-hover:rotate-45 group-hover:border-slate-400 transition-all duration-700" />
                <img
                  src={`https://i.pravatar.cc/300?u=${i + activeProvince?.name}`}
                  className="relative w-full aspect-square rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 shadow-xl"
                  alt="Team"
                />
              </div>
              <h4 className="font-black text-slate-900 tracking-tight">
                Alex Jhonson
              </h4>
              <p
                className="text-[10px] font-black uppercase tracking-widest mt-1"
                style={{ color: themeColor }}
              >
                Chapter Lead
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Gallery - Vertical "Cinema" Style */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t">
        <div className=" mb-12">
          <div className="flex justify-between items-center">
            <h2 className="text-4xl font-bold text-gray-900">
              Events in <span style={{ color: themeColor }}>{displayName}</span>
            </h2>
            <span className="bg-gray-100 px-4 py-2 rounded-full uppercase tracking-widest text-sm font-bold text-gray-600">
              {provinceEvent.length}{" "}
              {provinceEvent.length > 1 ? "Events" : "Event"}
            </span>
          </div>
          <p className="text-gray-500 mt-2">
            Impactful sessions conducted by this chapter.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {provinceEvent.map((event, i) => (
            <Link
              to={`/events/${event.id}-${event.slug}`}
              key={i}
              className="group cursor-pointer overflow-hidden rounded-3xl relative aspect-video"
            >
              <img
                src={event.image}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                alt="Event"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                <p className="text-white font-medium text-sm uppercase tracking-widest">{event.date}</p>
                <h4 className="text-white text-xl font-bold uppercase">{event.title}</h4>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

// Premium Stat Card
const StatCard = ({ icon, label, value, accent }) => (
  <div className="bg-white/80 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 flex flex-col items-center text-center border border-white group hover:-translate-y-2 transition-all">
    <div
      className="text-2xl mb-4 transition-transform group-hover:scale-110"
      style={{ color: accent }}
    >
      {icon}
    </div>
    <p className="text-4xl font-black mb-1 text-slate-900 tracking-tighter italic">
      {value}
    </p>
    <p className="text-[9px] uppercase font-black tracking-[0.2em] text-slate-400">
      {label}
    </p>
  </div>
);

export default ProvinceDetails;
