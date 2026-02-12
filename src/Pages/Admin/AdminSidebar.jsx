import { NavLink } from "react-router-dom";
import { RiDashboardLine } from "react-icons/ri";
import { FaRegUser, FaDonate, FaBlog } from "react-icons/fa";
import { BiDonateHeart } from "react-icons/bi";
import { BiCalendarEvent } from "react-icons/bi";
import { IoMdClose, IoMdMenu } from "react-icons/io";
import { FiUsers } from "react-icons/fi";
import { AiOutlineSafetyCertificate } from "react-icons/ai";
import { GoBriefcase } from "react-icons/go";
import { useState } from "react";


function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(true);

  const sideBarItems = [
    { title: "Dashboard", icon: <RiDashboardLine />, path: "dashboard" },
    { title: "User", icon: <FaRegUser />, path: "user" },
    { title: "Member", icon: <FiUsers />, path: "member" },
    { title: "Event", icon: <BiCalendarEvent />, path: "event" },
    { title: "Blog", icon: <FaBlog />, path: "blog" },
    { title: "Donation", icon: <BiDonateHeart />, path: "donation" },
    { title: "Certificate", icon: <AiOutlineSafetyCertificate />, path: "certificate" },
    { title: "Internship", icon: <GoBriefcase />, path: "internship" },
  ];

  return (
    <aside
      className={`bg-primary h-screen sticky top-0 flex flex-col gap-5 p-5 text-white transition-all duration-300 shadow-xl 
      ${isOpen ? "w-64" : "w-20"}`}
    >
      {/* Header Section */}
      <div className="flex items-center justify-between pb-4 border-b border-white/20">
        {isOpen && <img src="/logo.png" alt="logo" className="w-16 object-contain" />}
        
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="text-2xl hover:bg-white/10 p-1 rounded-md transition-colors"
        >
          {isOpen ? <IoMdClose /> : <IoMdMenu />}
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="flex flex-col gap-2">
        {sideBarItems.map((item) => (
          <NavLink
            key={item.title}
            to={item.path}
            // React Router NavLink gives us an 'isActive' boolean automatically
            className={({ isActive }) => `
              flex items-center gap-4 p-3 rounded-lg transition-all
              ${isActive ? "bg-secondary text-white shadow-md" : "hover:bg-white/10 text-gray-300"}
              ${!isOpen && "justify-center"}
            `}
          >
            <span className="text-2xl min-w-6">{item.icon}</span>
            {isOpen && <span className="font-medium whitespace-nowrap">{item.title}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default AdminSidebar;