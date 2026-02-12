import React, { useState } from "react";
import { FaSearch, FaDownload, FaWallet, FaHandHoldingHeart, FaCheckCircle, FaClock, FaFileCsv } from "react-icons/fa";

const INITIAL_DONATIONS = [
  { id: 1, donor: "Suman Thapa", amount: 5000, method: "eSewa", status: "Verified", date: "2026-01-28" },
  { id: 2, donor: "Anjali Sharma", amount: 2500, method: "Khalti", status: "Verified", date: "2026-01-29" },
  { id: 3, donor: "Anonymous", amount: 10000, method: "Bank Transfer", status: "Pending", date: "2026-01-30" },
  { id: 4, donor: "Rohan Jha", amount: 1500, method: "eSewa", status: "Verified", date: "2026-01-31" },
];

function AdminDonations() {
  const [donations, setDonations] = useState(INITIAL_DONATIONS);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterMethod, setFilterMethod] = useState("All");

  // --- CSV Export Logic ---
  const exportToCSV = () => {
    // 1. Define Headers
    const headers = ["ID,Donor,Amount,Method,Status,Date\n"];
    
    // 2. Map data to CSV rows
    const rows = filteredDonations.map(d => 
      `${d.id},${d.donor},${d.amount},${d.method},${d.status},${d.date}`
    );

    // 3. Create a Blob and trigger download
    const blob = new Blob([headers, rows.join("\n")], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.setAttribute("hidden", "");
    a.setAttribute("href", url);
    a.setAttribute("download", `Donations_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    alert("Exporting " + filteredDonations.length + " records to CSV...");
  };

  // --- Verification Toggle Logic ---
  const toggleStatus = (id) => {
    setDonations(donations.map(d => 
      d.id === id ? { ...d, status: d.status === "Verified" ? "Pending" : "Verified" } : d
    ));
  };

  // Calculate Summary Stats
  const totalAmount = donations
    .filter(d => d.status === "Verified")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const pendingCount = donations.filter(d => d.status === "Pending").length;

  // Filter Logic
  const filteredDonations = donations.filter(d => {
    const matchesSearch = d.donor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMethod = filterMethod === "All" || d.method === filterMethod;
    return matchesSearch && matchesMethod;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">Financial Ledger</h2>
          <p className="text-gray-500 text-sm">Monitor contributions and manage verification workflows.</p>
        </div>
        <button 
          onClick={exportToCSV}
          disabled={filteredDonations.length === 0}
          className="flex items-center justify-center gap-2 bg-black text-white px-6 py-3 rounded-2xl hover:bg-gray-800 transition-all shadow-xl shadow-black/10 disabled:opacity-50 disabled:cursor-not-allowed font-bold"
        >
          <FaFileCsv className="text-xl" /> Export filtered data
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-6 group hover:shadow-lg transition-all">
          <div className="bg-emerald-50 p-5 rounded-2xl text-emerald-600 text-3xl group-hover:scale-110 transition-transform">
            <FaHandHoldingHeart />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-black uppercase tracking-widest">Verified Revenue</p>
            <h3 className="text-3xl font-black text-gray-800">Rs. {totalAmount.toLocaleString()}</h3>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-6 group hover:shadow-lg transition-all">
          <div className="bg-amber-50 p-5 rounded-2xl text-amber-600 text-3xl group-hover:scale-110 transition-transform">
            <FaClock />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-black uppercase tracking-widest">Pending Check</p>
            <h3 className="text-3xl font-black text-gray-800">{pendingCount} <span className="text-lg text-gray-400 font-medium">Txns</span></h3>
          </div>
        </div>
      </div>

      {/* Filters Overlay */}
      <div className="bg-white p-4 rounded-[1.5rem] shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full max-w-md group">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-black transition-colors" />
          <input
            type="text"
            placeholder="Filter by donor name..."
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-black/5 outline-none font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <select 
            className="w-full md:w-auto px-4 py-3 bg-gray-50 border-none rounded-xl outline-none font-bold text-sm cursor-pointer hover:bg-gray-100 transition-colors"
            value={filterMethod}
            onChange={(e) => setFilterMethod(e.target.value)}
          >
            <option value="All">All Methods</option>
            <option value="eSewa">eSewa</option>
            <option value="Khalti">Khalti</option>
            <option value="Bank Transfer">Bank Transfer</option>
          </select>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 border-b">
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Donor Profile</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Contribution</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Gateway</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredDonations.map((d) => (
                <tr key={d.id} className="hover:bg-gray-50/80 transition-all group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-400 text-xs">
                        {d.donor[0]}
                      </div>
                      <span className="font-bold text-gray-800">{d.donor}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 font-black text-gray-700">Rs. {d.amount.toLocaleString()}</td>
                  <td className="px-8 py-5">
                    <span className="flex items-center gap-2 text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-lg w-fit">
                      <FaWallet /> {d.method}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                      d.status === 'Verified' 
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                      : 'bg-amber-50 text-amber-600 border-amber-100 animate-pulse'
                    }`}>
                      {d.status === 'Verified' ? <FaCheckCircle /> : <FaClock />}
                      {d.status}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <button 
                      onClick={() => toggleStatus(d.id)}
                      className="text-[10px] font-black uppercase text-blue-600 hover:bg-blue-600 hover:text-white px-3 py-2 rounded-xl border border-blue-100 transition-all"
                    >
                      {d.status === 'Verified' ? 'Unverify' : 'Verify Now'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDonations;