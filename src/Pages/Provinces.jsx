import React, { useState } from "react";
import { Link } from "react-router-dom"; // Import Link for navigation
import Banner from "../Components/UI/Banner";

// Updated Information
const provinces = [
  "Kathmandu",
  "Pokhara",
  "Rupandehi",
  "Dang",
  "Birgunj",
  "Farwest",
  "Koshi",
  "Chitwan",
  "LB Karnali",
];

const teamMembers = {
  advisors: [
    {
      name: "Dr. Arjan Singh",
      role: "Strategic Advisor",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&h=400&auto=format&fit=crop",
    },
    {
      name: "Sarah Jenkins",
      role: "Technical Advisor",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&h=400&auto=format&fit=crop",
    },
  ],
  core: [
    {
      name: "Bipsay Shama",
      role: "Board Member",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&h=400&auto=format&fit=crop",
    },
    {
      name: "Binaya Dahal",
      role: "Board Member",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=300&h=400&auto=format&fit=crop",
    },
    {
      name: "Sushant Ghimire",
      role: "Board Member",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&h=400&auto=format&fit=crop",
    },
  ],
};

const Provinces = () => {
  const [activeTab, setActiveTab] = useState("Kathmandu");

  return (
    <main>
      <Banner />
      <div className="min-h-screen bg-gray-50 pt-20 pb-12">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h1 className="text-5xl font-bold text-primary mb-6 leading-tight">
              The People <br />{" "}
              <span className="text-secondary">Behind Code for Change</span>
            </h1>
            <p className="text-gray-600 text-lg">
              We are a group of passionate individuals working together to
              bridge the gap between academia and the IT industry across Nepal.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-linear-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] rounded-4xl opacity-20 blur-2xl"></div>
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"
              alt="Team Group"
              className="relative rounded-4xl shadow-2xl border-4 border-white object-cover h-100 w-full"
            />
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 space-y-20">
          {/* Section: Advisors */}
          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-10 flex items-center gap-4">
              Our Advisors{" "}
              <div className="h-1 flex-1 bg-gray-200 rounded-full" />
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.advisors.map((member, i) => (
                <TeamCard key={i} member={member} variant="glass" />
              ))}
            </div>
          </section>

          {/* Section: Core Team */}
          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-10 flex items-center gap-4 text-right">
              <div className="h-1 flex-1 bg-gray-200 rounded-full" /> Core Team Members
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.core.map((member, i) => (
                <TeamCard key={i} member={member} variant="standard" />
              ))}
            </div>
          </section>

          {/* Province Navigation */}
          <section className="pt-10">
            <div className="flex flex-wrap rounded-xl overflow-hidden shadow-lg mb-12 border border-gray-100">
              {provinces.map((p) => (
                <button
                  key={p}
                  onClick={() => setActiveTab(p)}
                  className={`flex-1 min-w-30 cursor-pointer px-4 py-4 text-xs font-bold transition-all uppercase tracking-wider ${
                    activeTab === p
                      ? "bg-secondary text-white scale-105 z-10 shadow-xl"
                      : "bg-white text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Province Specific Detail with "View Details" CTA */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-primary p-8 md:p-10 rounded-3xl text-white shadow-xl relative overflow-hidden group">
                <h3 className="text-2xl font-bold mb-2">Code for Change</h3>
                <p className="text-4xl font-black mb-4 opacity-20 absolute -right-4 top-4 rotate-12 select-none">
                  {activeTab}
                </p>
                <p className="text-xl font-semibold mb-4 text-secondary">
                  {activeTab} Chapter
                </p>
                <p className="text-blue-100 mb-8 max-w-md leading-relaxed">
                  The {activeTab} team is dedicated to empowering local students
                  through community-led tech initiatives and industry mentorship.
                </p>
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 border-t border-white/20 pt-8 mt-4">
                  <div className="flex gap-8">
                    <div>
                      <p className="text-2xl font-bold">13</p>
                      <p className="text-[10px] opacity-70 uppercase tracking-widest font-bold">Executive</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold">65</p>
                      <p className="text-[10px] opacity-70 uppercase tracking-widest font-bold">Members</p>
                    </div>
                  </div>
                  
                  {/* View Details Button */}
                  <Link 
                    to={`/provinces/${activeTab.toLowerCase().replace(/\s+/g, '-')}`}
                    className="bg-secondary hover:bg-white hover:text-primary px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2 group/btn"
                  >
                    View {activeTab} Details
                    <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Impact Team Grid */}
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-2">
                Our {activeTab} Impact Team
              </h2>
              <p className="text-gray-500">
                The driving force behind our mission in {activeTab}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition group"
                >
                  <div className="w-20 h-20 mx-auto bg-gray-100 rounded-full mb-3 overflow-hidden ring-2 ring-transparent group-hover:ring-secondary transition-all">
                    <img 
                      src={`https://i.pravatar.cc/150?u=${activeTab}${i}`} 
                      alt="member" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="font-bold text-sm text-gray-800 tracking-tight">
                    Volunteer {i + 1}
                  </p>
                  <p className="text-[10px] uppercase font-bold text-primary mt-1">
                    Coordinator
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

// TeamCard remains the same
const TeamCard = ({ member, variant }) => (
  <div
    className={`group relative rounded-2xl p-4 transition-all duration-300 ${
      variant === "glass"
        ? "bg-white/70 backdrop-blur-md border border-white shadow-xl hover:-translate-y-2"
        : "bg-white shadow-lg hover:shadow-2xl hover:-translate-y-2"
    }`}
  >
    <div className="aspect-4/5 rounded-xl overflow-hidden mb-4">
      <img
        src={member.image}
        alt={member.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
    </div>
    <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-gray-100">
      <h4 className="font-bold text-gray-900">{member.name}</h4>
      <p className="text-xs font-bold text-primary uppercase tracking-tighter">
        {member.role}
      </p>
    </div>
  </div>
);

export default Provinces;