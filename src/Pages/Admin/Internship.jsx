import React, { useState, useMemo } from "react";
import {
  FaUserCheck,
  FaFilePdf,
  FaSearch,
  FaTimes,
  FaExternalLinkAlt,
  FaPhone,
  FaEnvelope,
  FaLink,
  FaUniversity,
  FaLayerGroup,
  FaCheckCircle,
  FaClock,
  FaFileWord,
  FaEye,
  FaFileAlt,
} from "react-icons/fa";
import DocxViewer from "../../Components/Common/DocxViewer";

// --- Mock Data with File Types ---
const INITIAL_APPLICATIONS = [
  {
    id: "APP-001",
    name: "Suman Neupane",
    email: "suman@example.com",
    phone: "+977 9800000000",
    track: "Frontend",
    college: "ASCOL",
    status: "Pending",
    appliedDate: "2026-01-28",
    resumeUrl: "/Resume/resume.pdf", // Example PDF
    fileType: "pdf",
    portfolioUrl: "https://suman.dev",
    coverLetter:
      "I am passionate about building accessible web interfaces and have experience with React and Tailwind CSS...",
  },
  {
    id: "APP-003",
    name: "Anil Thapa",
    email: "anil@example.com",
    phone: "+977 9822222222",
    track: "Backend",
    college: "KEC",
    status: "Pending",
    appliedDate: "2026-02-01",
    resumeUrl: "/Resume/Resume-Bijay.docx", // Example Docx link
    fileType: "docx",
    portfolioUrl: "https://github.com/anil",
    coverLetter:
      "Experienced in Node.js and PostgreSQL database optimization...",
  },
];

const TRACKS = [
  "Frontend",
  "Backend",
  "UI/UX Design",
  "Fullstack",
  "Mobile App",
];

function Internship() {
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [selectedApp, setSelectedApp] = useState(null);
  const [showViewer, setShowViewer] = useState(false);
  const [search, setSearch] = useState("");
  const [activeTrack, setActiveTrack] = useState("All");

  const handleVerify = (id) => {
    setApplications((apps) =>
      apps.map((app) => (app.id === id ? { ...app, status: "Verified" } : app)),
    );
    setSelectedApp(null);
    setShowViewer(false);
  };

  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      const matchesSearch = app.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesTrack = activeTrack === "All" || app.track === activeTrack;
      return matchesSearch && matchesTrack;
    });
  }, [applications, search, activeTrack]);

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      {/* 1. Header Section */}
      <div className="flex justify-between items-end border-b pb-6 border-gray-100">
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight italic">
            Verification Desk
          </h2>
          <p className="text-gray-500 font-medium">
            Internal portal for credential vetting and onboarding.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-emerald-50 px-6 py-3 rounded-2xl text-center">
            <p className="text-[10px] font-black text-emerald-600 uppercase">
              Verified
            </p>
            <p className="text-2xl font-black text-emerald-700">
              {applications.filter((a) => a.status === "Verified").length}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Control Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
          <input
            placeholder="Search by candidate name..."
            className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/5 font-bold transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3 px-6 bg-white border border-gray-200 rounded-2xl">
          <FaLayerGroup className="text-gray-400" />
          <select
            className="py-4 bg-transparent font-black text-xs uppercase tracking-widest outline-none cursor-pointer"
            value={activeTrack}
            onChange={(e) => setActiveTrack(e.target.value)}
          >
            <option value="All">All Disciplines</option>
            {TRACKS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 3. Main Table */}
      <div className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50/50 border-b border-gray-100">
            <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
              <th className="px-10 py-6">Applicant Profile</th>
              <th className="px-10 py-6 text-center">Track</th>
              <th className="px-10 py-6">Status</th>
              <th className="px-10 py-6 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredApps.map((app) => (
              <tr
                key={app.id}
                className="hover:bg-gray-50 transition-all group"
              >
                <td className="px-10 py-8">
                  <div className="font-black text-gray-900 text-lg group-hover:text-emerald-600 transition-colors">
                    {app.name}
                  </div>
                  <div className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">
                    {app.college}
                  </div>
                </td>
                <td className="px-10 py-8">
                  <div className="flex justify-center">
                    <span className="text-emerald-300 rounded-full text-[10px] font-black uppercase">
                      {app.track}
                    </span>
                  </div>
                </td>
                <td className="px-10 py-8">
                  <div
                    className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${
                      app.status === "Verified"
                        ? "text-emerald-500"
                        : "text-amber-500"
                    }`}
                  >
                    {app.status === "Verified" ? (
                      <FaCheckCircle />
                    ) : (
                      <FaClock />
                    )}
                    {app.status}
                  </div>
                </td>
                <td className="px-10 py-8 text-right">
                  <button
                    onClick={() => setSelectedApp(app)}
                    className="px-8 py-3 bg-black text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-500 transition-all shadow-lg shadow-black/10"
                  >
                    Review Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 4. Detailed Review Modal */}
      {selectedApp && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-0 md:p-6 lg:p-12 overflow-hidden">
          <div className="bg-white w-full max-w-7xl h-full md:h-[90vh] md:rounded-[3rem] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-300">
            {/* --- Sticky Header --- */}
            <div className="px-6 py-5 md:px-10 md:py-8 border-b flex justify-between items-center bg-white/80 backdrop-blur-md z-10">
              <div className="flex items-center gap-4 md:gap-6">
                <div className="hidden sm:flex w-12 h-12 md:w-16 md:h-16 bg-black text-white rounded-2xl items-center justify-center text-xl md:text-2xl font-black italic shadow-lg">
                  {selectedApp.name[0]}
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-gray-900 tracking-tighter">
                    {selectedApp.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-0.5 rounded-md">
                      {selectedApp.track}
                    </span>
                    <span className="hidden xs:block text-[10px] font-bold text-gray-400 uppercase tracking-widest border-l pl-2">
                      {selectedApp.id}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedApp(null);
                  setShowViewer(false);
                }}
                className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-gray-100 hover:bg-black hover:text-white rounded-full transition-all group"
              >
                <FaTimes className="group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </div>

            {/* --- Main Content Area --- */}
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-gray-50">
              {/* Left Side: Candidate Dossier (Scrollable) */}
              <div className="w-full md:w-[350px] lg:w-[400px] border-r bg-white overflow-y-auto custom-scrollbar p-6 md:p-10 space-y-10">
                {/* Section: Contact Info */}
                <section className="space-y-4">
                  <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">
                    Contact Records
                  </h4>
                  <div className="grid grid-cols-1 gap-3">
                    <a
                      href={`mailto:${selectedApp.email}`}
                      className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50 hover:bg-emerald-50 border border-transparent hover:border-emerald-100 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm group-hover:text-emerald-500">
                        <FaEnvelope size={12} />
                      </div>
                      <span className="text-xs font-bold text-gray-600 truncate">
                        {selectedApp.email}
                      </span>
                    </a>
                    <div className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50 border border-transparent transition-all">
                      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm">
                        <FaPhone size={12} />
                      </div>
                      <span className="text-xs font-bold text-gray-600">
                        {selectedApp.phone}
                      </span>
                    </div>
                  </div>
                </section>

                {/* Section: Cover Letter */}
                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">
                      Personal Statement
                    </h4>
                    <FaFileAlt className="text-gray-200" />
                  </div>
                  <div className="relative">
                    <span className="absolute -top-3 -left-2 text-4xl text-emerald-100 font-serif">
                      “
                    </span>
                    <p className="text-xs md:text-sm leading-relaxed text-gray-500 font-medium italic relative z-10 pl-2">
                      {selectedApp.coverLetter}
                    </p>
                  </div>
                </section>

                {/* Section: Sticky Action Bar (For Mobile) or Bottom Sidebar (For Desktop) */}
                <section className="pt-6 border-t md:border-none">
                  {selectedApp.status === "Pending" ? (
                    <button
                      onClick={() => handleVerify(selectedApp.id)}
                      className="w-full py-4 md:py-5 bg-emerald-500 text-white rounded-[1.25rem] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-emerald-200 hover:bg-emerald-600 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
                    >
                      <FaCheckCircle /> Verify Credentials
                    </button>
                  ) : (
                    <div className="w-full py-4 md:py-5 bg-emerald-50 text-emerald-600 rounded-[1.25rem] font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 border border-emerald-100">
                      <FaCheckCircle /> Record Verified
                    </div>
                  )}
                </section>
              </div>

              {/* Right Side: Document Engine */}
              <div className="flex-1 flex flex-col bg-gray-100">
                {/* Viewer Toolbar */}
                <div className="bg-gray-800 px-6 py-3 flex justify-between items-center text-white shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-700 rounded-lg">
                      {selectedApp.fileType === "pdf" ? (
                        <FaFilePdf className="text-red-400" />
                      ) : (
                        <FaFileWord className="text-blue-400" />
                      )}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest hidden sm:block">
                      DOCUMENT_VIEWER_PRO_V1
                    </span>
                  </div>

                  {!showViewer && (
                    <button
                      onClick={() => setShowViewer(true)}
                      className="px-5 py-2 bg-emerald-500 text-white text-[10px] font-black uppercase rounded-lg hover:bg-emerald-400 transition-all flex items-center gap-2 shadow-lg"
                    >
                      <FaEye /> Render File
                    </button>
                  )}
                </div>

                {/* Viewer Area */}
                <div className="flex-1 relative bg-[#525659] overflow-hidden">
                  {showViewer ? (
                    <div className="w-full h-full animate-in fade-in slide-in-from-right-5 duration-500">
                      {selectedApp.fileType === "pdf" ? (
                        <iframe
                          src={`${selectedApp.resumeUrl}#toolbar=0`}
                          className="w-full h-full border-none shadow-2xl"
                          title="PDF Resume"
                        />
                      ) : (
                        <div className="h-full overflow-y-auto bg-gray-200 p-4 md:p-8">
                          <div className="max-w-4xl mx-auto bg-white shadow-2xl min-h-full rounded-sm">
                            <DocxViewer url={selectedApp.resumeUrl} />
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                      <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-700 rounded-full flex items-center justify-center mb-6 border-4 border-gray-600 shadow-2xl">
                        <FaFileAlt size={30} className="text-gray-500" />
                      </div>
                      <h5 className="text-white font-black text-lg md:text-xl tracking-tight uppercase italic">
                        Secure Vault
                      </h5>
                      <p className="mt-2 text-gray-400 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] max-w-xs">
                        Press the render button above to decrypt and view
                        candidate credentials.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Internship;
