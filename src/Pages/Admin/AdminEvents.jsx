import React, { useState, useRef } from "react";
import { 
  FaPlus, FaSearch, FaCalendarAlt, FaMapMarkerAlt, 
  FaEdit, FaTrash, FaTimes, FaImage, FaCloudUploadAlt, 
  FaExternalLinkAlt 
} from "react-icons/fa";

const INITIAL_EVENTS = [
  {
    id: 1,
    title: "Tech Conference 2026",
    date: "2026-03-15",
    location: "Butwal, Nepal",
    status: "Published",
    imagePreview: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80"
  },
  {
    id: 2,
    title: "Code for Change Workshop",
    date: "2026-04-20",
    location: "Kathmandu, Nepal",
    status: "Draft",
    imagePreview: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80"
  }
];

function AdminEvents() {
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    date: "",
    location: "",
    status: "Draft",
    imageFile: null,
    imagePreview: ""
  });

  // --- Image Handling Logic ---
  const handleFile = (file) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          imageFile: file,
          imagePreview: reader.result
        }));
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please upload a valid image file.");
    }
  };

  const onDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const onDragLeave = () => setIsDragging(false);
  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  // --- CRUD Handlers ---
  const handleOpenModal = (event = null) => {
    if (event) {
      setEditingEvent(event);
      setFormData({ ...event, imageFile: null });
    } else {
      setEditingEvent(null);
      setFormData({ title: "", date: "", location: "", status: "Draft", imageFile: null, imagePreview: "" });
    }
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      setEvents(events.filter(e => e.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingEvent) {
      setEvents(events.map(e => e.id === editingEvent.id ? { ...formData, id: e.id } : e));
    } else {
      setEvents([{ ...formData, id: Date.now() }, ...events]);
    }
    setIsModalOpen(false);
  };

  const filteredEvents = events.filter(e => 
    e.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in duration-700">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Event Management</h2>
          <p className="text-gray-500 mt-1">Manage and organize community events.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-primary/25 font-semibold"
        >
          <FaPlus /> Create New Event
        </button>
      </header>

      {/* Search Bar */}
      <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 mb-8 flex items-center">
        <div className="relative flex-1 group">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search events..."
            className="w-full pl-12 pr-4 py-3 bg-transparent outline-none text-gray-700 font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredEvents.map((event) => (
          <article key={event.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden flex flex-col h-full">
            <div className="relative h-52 overflow-hidden bg-gray-100">
              {event.imagePreview ? (
                <img src={event.imagePreview} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-300"><FaImage size={40} /></div>
              )}
              <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                event.status === 'Published' ? 'bg-green-500 text-white' : 'bg-white/90 text-gray-800 backdrop-blur-md'
              }`}>
                {event.status}
              </span>
              <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                <button onClick={() => handleOpenModal(event)} className="p-3 bg-white text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-colors shadow-lg"><FaEdit /></button>
                <button onClick={() => handleDelete(event.id)} className="p-3 bg-white text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-colors shadow-lg"><FaTrash /></button>
              </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors">{event.title}</h3>
              <div className="space-y-2 mt-auto text-sm text-gray-500 font-medium">
                <div className="flex items-center gap-3"><FaCalendarAlt className="text-primary" /> {event.date}</div>
                <div className="flex items-center gap-3"><FaMapMarkerAlt className="text-primary" /> {event.location}</div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* --- MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-[2rem] w-full max-w-4xl shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="px-8 py-6 bg-gray-50 border-b flex justify-between items-center">
              <h3 className="text-2xl font-bold text-gray-800">{editingEvent ? "Update Event" : "New Event"}</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-200 rounded-full transition-colors"><FaTimes /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-5">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase ml-1">Event Title</label>
                  <input required type="text" className="w-full px-4 py-3 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20"
                    value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase ml-1">Date</label>
                    <input required type="date" className="w-full px-4 py-3 bg-gray-50 rounded-2xl outline-none"
                      value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase ml-1">Status</label>
                    <select className="w-full px-4 py-3 bg-gray-50 rounded-2xl outline-none"
                      value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
                      <option value="Draft">Draft</option>
                      <option value="Published">Published</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase ml-1">Location</label>
                  <input required type="text" className="w-full px-4 py-3 bg-gray-50 rounded-2xl outline-none"
                    value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />
                </div>
              </div>

              {/* Drag and Drop Zone */}
              <div className="flex flex-col">
                <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-1">Event Poster</label>
                <div
                  onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop}
                  onClick={() => fileInputRef.current.click()}
                  className={`relative flex-1 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
                    ${isDragging ? "border-primary bg-primary/5 scale-[1.01]" : "border-gray-200 bg-gray-50 hover:border-primary"}`}
                >
                  <input type="file" className="hidden" ref={fileInputRef} accept="image/*" onChange={(e) => handleFile(e.target.files[0])} />
                  
                  {formData.imagePreview ? (
                    <>
                      <img src={formData.imagePreview} className="w-full h-full object-cover" alt="Preview" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity text-white font-bold gap-2">
                        <FaCloudUploadAlt /> Replace Image
                      </div>
                    </>
                  ) : (
                    <div className="text-center p-6 text-gray-400">
                      <FaCloudUploadAlt className={`text-4xl mx-auto mb-2 ${isDragging ? "text-primary animate-bounce" : ""}`} />
                      <p className="text-sm font-bold text-gray-600">Drop your image here</p>
                      <p className="text-xs">or click to browse</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="md:col-span-2 flex gap-4 pt-4 border-t">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 font-bold text-gray-400">Cancel</button>
                <button type="submit" className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all">
                  {editingEvent ? "Save Changes" : "Create Event"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminEvents;