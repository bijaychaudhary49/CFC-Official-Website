import React from "react";
import { useParams, Link } from "react-router-dom";
import { FiUsers, FiCalendar, FiAward, FiArrowLeft } from "react-icons/fi";
import { EventData } from "../Data/EventData";

const ProvinceDetails = () => {
  console.log(EventData);
  const { provinceName } = useParams();

  // Clean up the name for display (e.g., "lb-karnali" -> "LB Karnali")
  const displayName = provinceName
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());

  const provinceEvent = EventData.filter(
    (event) => event.province.toLowerCase() === displayName.toLowerCase()
  );
  console.log(provinceEvent);

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Dynamic Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-30">
          <img
            src={`https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop`}
            className="w-full h-full object-cover"
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-linear-to-b from-primary/60 to-primary" />
        </div>

        <div className="relative z-10 text-center px-6">
          <Link
            to="/provinces"
            className="text-secondary flex items-center justify-center gap-2 mb-6 hover:underline"
          >
            <FiArrowLeft /> Back to All Provinces
          </Link>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4 uppercase tracking-tighter">
            {displayName} <span className="text-secondary">Chapter</span>
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Leading the digital transformation and community building in the
            heart of {displayName}.
          </p>
        </div>
      </section>

      {/* 2. Tenure & Stats Section */}
      <section className="max-w-7xl mx-auto px-6 -mt-16 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            icon={<FiUsers />}
            label="Total Members"
            value="120+"
            color="bg-white"
          />
          <StatCard
            icon={<FiCalendar />}
            label="Events Held"
            value="24"
            color="bg-white"
          />
          <StatCard
            icon={<FiAward />}
            label="Tenure Year"
            value="2024/25"
            color="bg-white"
          />
          <StatCard
            icon={<FiUsers />}
            label="Active CRs"
            value="18"
            color="bg-secondary text-white"
          />
        </div>
      </section>

      {/* 3. General Information & CR Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            About the Chapter
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            The {displayName} chapter of Code for Change was established to
            foster a collaborative environment for IT students. Our tenure has
            focused on bridging the gap between theoretical syllabus and
            industrial requirements.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                CR
              </div>
              <div>
                <p className="font-bold text-gray-800">
                  Class Representatives (CR)
                </p>
                <p className="text-sm text-gray-500">
                  Connecting over 15+ local colleges to our core mission.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=500&h=600&fit=crop"
            className="rounded-3xl shadow-lg mt-8"
            alt="Team Work"
          />
          <img
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=500&h=600&fit=crop"
            className="rounded-3xl shadow-lg"
            alt="Meeting"
          />
        </div>
      </section>

      {/* 4. Tenure Progress Section */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-gray-900">
            Current Tenure Goals
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {["Awareness", "Skill Building", "Placement"].map((goal, i) => (
              <div
                key={i}
                className="p-8 bg-white rounded-3xl shadow-sm border border-gray-100"
              >
                <div className="text-primary text-4xl font-black opacity-10 mb-2">
                  0{i + 1}
                </div>
                <h4 className="text-xl font-bold mb-3">{goal}</h4>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-secondary h-full"
                    style={{ width: `${80 - i * 20}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Team Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-16">
          The Chapter Leadership
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="text-center group">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <div className="absolute inset-0 bg-secondary rounded-full rotate-6 group-hover:rotate-12 transition-transform" />
                <img
                  src={`https://i.pravatar.cc/150?u=${i}`}
                  className="relative w-32 h-32 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all border-2 border-white"
                  alt="Team"
                />
              </div>
              <h4 className="font-bold">Team Member Name</h4>
              <p className="text-xs text-primary font-bold uppercase">
                Executive Member
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Recent Events Gallery */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t">
        <div className=" mb-12">
          <div className="flex justify-between items-center">
            <h2 className="text-4xl font-bold text-gray-900">
              Events in {displayName}
            </h2>
          <span className="bg-gray-100 px-4 py-2 rounded-full text-sm font-bold text-gray-600">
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
            <Link to={`/events/${event.id}-${event.slug}`}
              key={i}
              className="group cursor-pointer overflow-hidden rounded-3xl relative aspect-video"
            >
              <img
                src={event.image}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                alt="Event"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <p className="text-white font-bold text-sm">{event.date}</p>
                <h4 className="text-white text-xl font-bold">{event.title}</h4>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

// Helper Component for Stats
const StatCard = ({ icon, label, value, color }) => (
  <div
    className={`${color} p-6 rounded-3xl shadow-xl flex flex-col items-center text-center border border-gray-100`}
  >
    <div className="text-2xl mb-2 opacity-80">{icon}</div>
    <p className="text-3xl font-black mb-1">{value}</p>
    <p className="text-[10px] uppercase font-bold tracking-widest opacity-60">
      {label}
    </p>
  </div>
);

export default ProvinceDetails;
