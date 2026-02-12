import React, { useState, useMemo } from 'react';
import { 
  FaUserTie, FaUserGraduate, FaUsers, FaSearch, 
  FaCheckCircle, FaClock, FaMapMarkerAlt, FaCalendarAlt 
} from 'react-icons/fa';

// --- Mock Data ---
const INITIAL_MEMBERS = [
  { id: 1, name: "Aarav Sharma", role: "Executive Member", region: "Bagmati", tenure: "2025-2026", status: "Verified", tier: "executive" },
  { id: 2, name: "Sita Khadka", role: "College Representative", region: "Gandaki", tenure: "2024-2025", status: "Pending", tier: "representative" },
  { id: 3, name: "Binod Rai", role: "General Member", region: "Koshi", tenure: "2025-2026", status: "Verified", tier: "general" },
  { id: 4, name: "Priya Thapa", role: "Executive Member", region: "Lumbini", tenure: "2024-2025", status: "Pending", tier: "executive" },
];

const TIER_STYLE = {
  executive: "bg-purple-100 text-purple-700 border-purple-200",
  representative: "bg-blue-100 text-blue-700 border-blue-200",
  general: "bg-gray-100 text-gray-600 border-gray-200",
};

function Member() {
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [search, setSearch] = useState("");
  const [filterRegion, setFilterRegion] = useState("All");
  const [filterTenure, setFilterTenure] = useState("All");
  const [activeFilter, setActiveFilter] = useState("all"); // Pill tab state

  // --- Logic: Toggle Verification ---
  const toggleVerification = (id) => {
    setMembers(members.map(m => 
      m.id === id ? { ...m, status: m.status === "Verified" ? "Pending" : "Verified" } : m
    ));
  };

  // --- Logic: Multi-Filter (Tabs + Dropdowns + Search) ---
  const filteredMembers = useMemo(() => {
    return members.filter(m => {
      const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase());
      const matchesRegion = filterRegion === "All" || m.region === filterRegion;
      const matchesTenure = filterTenure === "All" || m.tenure === filterTenure;
      const matchesTier = activeFilter === "all" || m.tier === activeFilter;
      return matchesSearch && matchesRegion && matchesTenure && matchesTier;
    });
  }, [search, filterRegion, filterTenure, activeFilter, members]);

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      
      {/* 1. Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Member Verification</h2>
          <p className="text-gray-500 font-medium">Review credentials and filter the CFC community.</p>
        </div>
        <div className="bg-amber-50 px-4 py-2 rounded-xl border border-amber-100">
          <p className="text-xs font-black text-amber-700 uppercase tracking-widest">Action Required</p>
          <p className="text-sm font-bold text-amber-900">{members.filter(m => m.status === "Pending").length} Pending Requests</p>
        </div>
      </div>

      {/* 2. Tier Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['all', 'executive', 'representative', 'general'].map((tier) => (
          <button
            key={tier}
            onClick={() => setActiveFilter(tier)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
              activeFilter === tier 
              ? 'bg-black text-white border-black shadow-lg shadow-black/10' 
              : 'bg-white text-gray-500 border-gray-200 hover:border-black hover:text-black'
            }`}
          >
            {tier}
          </button>
        ))}
      </div>

      {/* 3. Operational Filters */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
            <input 
              placeholder="Search name..."
              className="w-full pl-11 pr-4 py-3 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-black/5 font-bold"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select 
            className="px-4 py-3 bg-gray-50 rounded-2xl font-bold outline-none cursor-pointer border-r-8 border-transparent"
            onChange={(e) => setFilterRegion(e.target.value)}
          >
            <option value="All">All Regions</option>
            <option value="Bagmati">Bagmati</option>
            <option value="Gandaki">Gandaki</option>
            <option value="Koshi">Koshi</option>
            <option value="Lumbini">Lumbini</option>
          </select>

          <select 
            className="px-4 py-3 bg-gray-50 rounded-2xl font-bold outline-none cursor-pointer border-r-8 border-transparent"
            onChange={(e) => setFilterTenure(e.target.value)}
          >
            <option value="All">All Tenures</option>
            <option value="2025-2026">2025-2026</option>
            <option value="2024-2025">2024-2025</option>
          </select>
        </div>
      </div>

      {/* 4. Member Table */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50/50 border-b">
            <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
              <th className="px-8 py-5">Member Identity</th>
              <th className="px-8 py-5">Region / Tenure</th>
              <th className="px-8 py-5">Status</th>
              <th className="px-8 py-5 text-right">Verification</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredMembers.map((member) => (
              <tr key={member.id} className="hover:bg-gray-50/50 transition-all group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl text-lg ${TIER_STYLE[member.tier]}`}>
                      {member.tier === 'executive' ? <FaUserTie /> : member.tier === 'representative' ? <FaUserGraduate /> : <FaUsers />}
                    </div>
                    <div>
                      <div className="font-black text-gray-900 leading-none">{member.name}</div>
                      <div className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-wider">{member.role}</div>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="flex flex-col gap-1">
                    <span className="flex items-center gap-2 text-xs font-bold text-gray-600">
                      <FaMapMarkerAlt className="text-gray-300" /> {member.region}
                    </span>
                    <span className="flex items-center gap-2 text-xs font-bold text-gray-600">
                      <FaCalendarAlt className="text-gray-300" /> {member.tenure}
                    </span>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    member.status === 'Verified' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                  }`}>
                    {member.status === 'Verified' ? <FaCheckCircle /> : <FaClock />}
                    {member.status}
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <button 
                    onClick={() => toggleVerification(member.id)}
                    className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                      member.status === 'Verified' 
                      ? 'border-red-100 text-red-500 hover:bg-red-50' 
                      : 'bg-black text-white hover:bg-gray-800 shadow-lg shadow-black/10'
                    }`}
                  >
                    {member.status === 'Verified' ? 'Revoke' : 'Verify Now'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredMembers.length === 0 && (
          <div className="p-20 text-center font-bold text-gray-400 italic">
            No records found for the selected criteria.
          </div>
        )}
      </div>
    </div>
  );
}

export default Member;