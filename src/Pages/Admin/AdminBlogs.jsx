import React, { useState } from "react";
import { FaPlus, FaSearch, FaRegClock, FaRegUser, FaEdit, FaRegTrashAlt , FaTimes, FaFileAlt } from "react-icons/fa";
import { BsPencil } from "react-icons/bs";

const INITIAL_BLOGS = [
  {
    id: 1,
    title: "The Future of AI in Nepal",
    author: "Admin",
    category: "Technology",
    content: "Artificial Intelligence is rapidly evolving...",
    date: "2026-01-20",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&q=80",
    readTime: "5 min"
  },
  {
    id: 2,
    title: "Why Community Matters in Tech",
    author: "Suman Thapa",
    category: "Community",
    content: "Building a tech community is more than just coding...",
    date: "2026-01-28",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&q=80",
    readTime: "3 min"
  }
];

function AdminBlogs() {
  const [blogs, setBlogs] = useState(INITIAL_BLOGS);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    author: "Admin",
    category: "Technology",
    content: "",
    image: ""
  });

  // --- Handlers ---
  const handleOpenModal = (blog = null) => {
    if (blog) {
      setEditingBlog(blog);
      setFormData(blog);
    } else {
      setEditingBlog(null);
      setFormData({ title: "", author: "Admin", category: "Technology", content: "", image: "" });
    }
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this blog post?")) {
      setBlogs(blogs.filter(b => b.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const readTimeCalc = `${Math.ceil(formData.content.split(' ').length / 200)} min`;
    
    if (editingBlog) {
      setBlogs(blogs.map(b => b.id === editingBlog.id ? { ...formData, readTime: readTimeCalc } : b));
    } else {
      setBlogs([{ ...formData, id: Date.now(), date: new Date().toISOString().split('T')[0], readTime: readTimeCalc }, ...blogs]);
    }
    setIsModalOpen(false);
  };

  const filteredBlogs = blogs.filter(b => b.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Blog Management</h2>
          <p className="text-gray-500">Share stories, updates, and tech insights.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-primary text-white px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all shadow-md"
        >
          <FaPlus /> Write New Post
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="relative max-w-md">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by title..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Blog List/Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Article</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Category</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Stats</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredBlogs.map((blog) => (
                <tr key={blog.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <img src={blog.image} className="w-12 h-12 rounded-lg object-cover" alt="thumb" />
                      <div>
                        <div className="text-sm font-bold text-gray-800 line-clamp-1">{blog.title}</div>
                        <div className="text-xs text-gray-500 flex items-center gap-2">
                          <FaRegUser className="text-[10px]" /> {blog.author} • {blog.date}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-medium px-2 py-1 bg-secondary/10 text-secondary rounded-md">
                      {blog.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <FaRegClock /> {blog.readTime} read
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => handleOpenModal(blog)} className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-colors"><BsPencil className="text-xl" /></button>
                    <button onClick={() => handleDelete(blog.id)} className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"><FaRegTrashAlt  /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- BLOG MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] shadow-2xl overflow-hidden flex flex-col">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-xl font-bold text-gray-800">{editingBlog ? "Edit Post" : "New Blog Post"}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><FaTimes size={20} /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Title</label>
                    <input required type="text" className="w-full p-2.5 border rounded-xl outline-none focus:ring-2 focus:ring-primary/20"
                      value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Featured Image URL</label>
                    <input type="text" className="w-full p-2.5 border rounded-xl outline-none"
                      value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
                    <select className="w-full p-2.5 border rounded-xl outline-none"
                      value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                      <option>Technology</option>
                      <option>Community</option>
                      <option>Education</option>
                      <option>Events</option>
                    </select>
                  </div>
                  <div className="h-[105px] border rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center">
                    {formData.image ? <img src={formData.image} className="w-full h-full object-cover" /> : <FaFileAlt className="text-gray-300 text-3xl" />}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Content</label>
                <textarea 
                  required
                  rows="8"
                  placeholder="Start writing your amazing story..."
                  className="w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                ></textarea>
              </div>

              <div className="flex gap-3 pb-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 border rounded-xl font-bold text-gray-600 hover:bg-gray-50">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-primary text-white rounded-xl font-bold hover:bg-opacity-90 shadow-lg shadow-primary/20 transition-all">
                  {editingBlog ? "Update Post" : "Publish Post"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminBlogs;