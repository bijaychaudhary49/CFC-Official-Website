import { Link, Outlet } from "react-router-dom";
import AdminSidebar from "../Pages/Admin/AdminSidebar";
import {
  FaChevronDown,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaRegUser,
  FaSignOutAlt,
  FaTwitter,
  FaUserCircle,
  FaYoutube,
} from "react-icons/fa";
import { useEffect, useRef, useState } from "react";

const SOCIAL_MEDIA_LINKS = [
  {
    icon: <FaFacebookF />,
    link: "https://www.facebook.com/CodeForChangeNepal",
  },
  {
    icon: <FaInstagram />,
    link: "https://www.instagram.com/codeforchangeofficial/",
  },
  {
    icon: <FaYoutube />,
    link: "https://www.youtube.com/channel/UC9x8pdE8UWErO6hW2mJSVLQ",
  },
  {
    icon: <FaLinkedinIn />,
    link: "https://www.linkedin.com/company/codeforchangenepal/",
  },
  { icon: <FaTwitter />, link: "https://x.com/CodeforChange2" },
];

function AdminLayout() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    console.log("Logging out...");
    // Add your logout logic here (e.g., clearing tokens, redirecting)
  };
  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside>
        <AdminSidebar />
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header - Fixed or Sticky if preferred */}
        <header className="bg-white border-b px-8 py-3 flex items-center justify-between sticky top-0 z-50 shadow-sm">
          <h1 className="text-xl font-semibold text-gray-800 tracking-tight">
            Admin Panel
          </h1>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-3 hover:bg-gray-100 p-2 rounded-lg transition-colors group"
            >
              <div className="text-3xl text-primary">
                <FaUserCircle />
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-bold text-gray-700 leading-none">
                  Sajilo Admin
                </p>
                <p className="text-xs text-gray-500 mt-1">Super Admin</p>
              </div>
              <FaChevronDown
                className={`text-xs transition-transform duration-200 ${isProfileOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Profile Dropdown */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border rounded-xl shadow-xl py-2 z-50 animate-in fade-in zoom-in duration-150">
                <Link
                  to="/admin/profile"
                  className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setIsProfileOpen(false)}
                >
                  <FaRegUser className="text-gray-400" /> My Profile
                </Link>
                <hr className="my-2 border-gray-100" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  <FaSignOutAlt /> Sign Out
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="flex-1 p-6 md:p-10">
          <Outlet />
        </div>

        {/* Footer */}
        <footer className="bg-primary text-white py-4 px-6 mt-auto">
          <div className="container mx-auto flex flex-col md:flex-row gap-6 justify-between items-center">
            <div className="text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Code for Change. All rights
              reserved.
              <br className="md:hidden" />
              <span className="hidden md:inline"> | </span>
              Developed by Sajilo Digital&trade;
            </div>

            <div className="flex gap-3">
              {SOCIAL_MEDIA_LINKS.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-secondary/20 p-2.5 rounded-full hover:bg-secondary hover:scale-110 transition-all duration-300 text-lg"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default AdminLayout;
