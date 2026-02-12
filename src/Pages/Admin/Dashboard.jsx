import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  FaUsers, FaCalendarAlt, FaBlog, FaHandHoldingHeart, 
  FaSearch, FaArrowRight, FaTimes, FaRegTrashAlt , FaEdit 
} from "react-icons/fa";
import { BsPencil } from "react-icons/bs";

import { HiTrendingUp, HiTrendingDown, HiDotsVertical } from "react-icons/hi";

// --- Mock Data ---
const INITIAL_STATS = [
  { id: 'users', title: "Total Users", value: "1,250", icon: <FaUsers />, color: "blue", trend: 12 },
  { id: 'events', title: "Active Events", value: "14", icon: <FaCalendarAlt />, color: "orange", trend: 5 },
  { id: 'blogs', title: "Total Blogs", value: "48", icon: <FaBlog />, color: "green", trend: -3 },
  { id: 'donations', title: "Donations", value: "Rs. 85,400", icon: <FaHandHoldingHeart />, color: "purple", trend: 18 },
];

const INITIAL_EVENTS = [
  { id: 1, name: "Web Dev Bootcamp", date: "Feb 15, 2026", status: "Upcoming", color: "bg-emerald-100 text-emerald-700" },
  { id: 2, name: "AI Hackathon", date: "Feb 22, 2026", status: "Live", color: "bg-amber-100 text-amber-700" },
  { id: 3, name: "Charity Stream", date: "Mar 01, 2026", status: "Planning", color: "bg-blue-100 text-blue-700" },
];

function Dashboard() {
  // --- State ---
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  // --- Click Outside Logic ---
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // --- Handlers ---
  const filteredEvents = useMemo(() => {
    return events.filter(event => 
      event.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, events]);

  const handleDeleteEvent = (id) => {
    if (window.confirm("Permanent delete this record?")) {
      setEvents(events.filter(e => e.id !== id));
      setActiveMenu(null);
    }
  };

  const handleUpdateEvent = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    setEvents(events.map(ev => 
      ev.id === editingEvent.id 
        ? { ...ev, name: formData.get("eventName"), status: formData.get("eventStatus") } 
        : ev
    ));
    setEditingEvent(null);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 p-6 animate-in fade-in duration-700">
      
      {/* 1. Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight">System Hub</h2>
          <p className="text-gray-500 font-medium">Core operations for Code for Change.</p>
        </div>
        
        <div className="relative group w-full md:w-80">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search event records..." 
            className="pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 transition-all w-full shadow-sm font-bold"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* 2. Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {INITIAL_STATS.map((stat) => (
          <div key={stat.id} className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-4 rounded-2xl text-white shadow-lg bg-${stat.color}-500`}>{stat.icon}</div>
              <div className={`flex items-center px-2 py-1 rounded-lg text-xs font-bold ${stat.trend >= 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                {stat.trend > 0 ? '+' : ''}{stat.trend}%
              </div>
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{stat.title}</p>
            <h3 className="text-2xl font-black text-gray-800">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* 3. Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Table Column */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-visible">
          <div className="px-8 py-6 border-b border-gray-50">
            <h3 className="font-black text-gray-900 tracking-tight text-lg">Event Pipeline</h3>
          </div>
          <div className="p-4 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4 text-center">Lifecycle</th>
                  <th className="px-6 py-4 text-right">Ops</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredEvents.map((event) => (
                  <tr key={event.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                        <div className="text-sm font-bold text-gray-800">{event.name}</div>
                        <div className="text-[10px] text-gray-400 font-medium">{event.date}</div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-3 py-1 text-[10px] font-black uppercase rounded-full ${event.color}`}>
                        {event.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right relative">
                      <div className="inline-block" ref={activeMenu === event.id ? menuRef : null}>
                        <button 
                          onClick={() => setActiveMenu(activeMenu === event.id ? null : event.id)}
                          className={`p-2 rounded-xl transition-all ${activeMenu === event.id ? 'bg-gray-900 text-white' : 'text-gray-400 hover:bg-gray-100'}`}
                        >
                          <HiDotsVertical />
                        </button>

                        {activeMenu === event.id && (
                          <div className="absolute right-12 top-1/2 -translate-y-1/2 z-50 bg-white border border-gray-100 shadow-2xl rounded-2xl p-2 flex gap-2 animate-in fade-in slide-in-from-right-4">
                            <button 
                              onClick={() => { setEditingEvent(event); setActiveMenu(null); }} 
                              className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                            >
                              <BsPencil className='text-xl'/> <span className='tracking-wider'>EDIT</span>
                            </button>
                            <button 
                              onClick={() => handleDeleteEvent(event.id)} 
                              className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-all"
                            >
                              <FaRegTrashAlt  />
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          <div className="bg-primary rounded-[2.5rem] p-8 text-white relative overflow-hidden group shadow-2xl shadow-primary/20">
            <div className="relative z-10">
              <div className="bg-white/20 w-fit p-4 rounded-2xl text-2xl mb-6"><FaBlog /></div>
              <h3 className="text-2xl font-black mb-2 leading-tight italic">Editorial Studio</h3>
              <p className="text-white/70 text-sm font-medium">Publish community updates instantly.</p>
              <button 
                onClick={() => setIsPostModalOpen(true)}
                className="w-full flex items-center justify-center gap-3 bg-white text-primary px-6 py-4 rounded-2xl font-black text-sm mt-8 hover:bg-gray-50 transition-all group-hover:shadow-xl"
              >
                Create New Post <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- EDIT MODAL --- */}
      {editingEvent && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[110] flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] w-full max-w-md p-10 shadow-2xl animate-in zoom-in-95 duration-200 border border-white/20">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-black tracking-tighter">REDEFINE_EVENT</h3>
              <button onClick={() => setEditingEvent(null)} className="text-gray-400 hover:text-black transition-colors"><FaTimes size={24}/></button>
            </div>
            <form onSubmit={handleUpdateEvent} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 ml-2">Descriptor</label>
                <input 
                  name="eventName"
                  defaultValue={editingEvent.name}
                  required 
                  className="w-full p-5 bg-gray-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 font-bold" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 ml-2">Lifecycle Stage</label>
                <select 
                   name="eventStatus"
                   defaultValue={editingEvent.status}
                   className="w-full p-5 bg-gray-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 font-bold appearance-none cursor-pointer"
                >
                  <option>Upcoming</option>
                  <option>Live</option>
                  <option>Planning</option>
                </select>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setEditingEvent(null)} className="flex-1 py-5 bg-gray-100 text-gray-500 rounded-2xl font-black hover:bg-gray-200 transition-colors">Abort</button>
                <button type="submit" className="flex-1 py-5 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/30">Commit Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- POST MODAL --- */}
      {isPostModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] w-full max-w-lg p-10 shadow-2xl animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-black tracking-tighter">NEW_BROADCAST</h3>
              <button onClick={() => setIsPostModalOpen(false)} className="text-gray-400 hover:text-black"><FaTimes size={24}/></button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setIsPostModalOpen(false); alert("Live on Feed!"); }} className="space-y-5">
              <input required placeholder="Story Headline" className="w-full p-5 bg-gray-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 font-bold" />
              <textarea required rows="5" placeholder="Content Body..." className="w-full p-5 bg-gray-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 resize-none font-medium" />
              <button type="submit" className="w-full py-5 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/30">Publish to Blog</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;