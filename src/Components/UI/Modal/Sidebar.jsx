import React from "react";
import { IoMdClose } from "react-icons/io";
import { navItems } from "../../Header/Header";
import { Link, useLocation } from "react-router-dom";
function Sidebar({ showSidebar, setShowSidebar, sidebarRef }) {
  const location = useLocation();
  return (
    <aside
      ref={sidebarRef}
      className={`fixed top-0 z-100 bg-primary px-10 py-5 w-96 min-h-screen transition-all duration-500 ease-in ${
        showSidebar ? "right-0" : "-right-full"
      }`}
    >
      <div className="flex items-center justify-between pb-4 border-b border-b-secondary">
        <img src="/logo.png" alt="logo" className="w-20" />
        <IoMdClose
          className="text-3xl text-white"
          onClick={() => {
            setShowSidebar(false);
          }}
        />
      </div>

      <div className="flex flex-col gap-10 pt-10">
        {navItems.map((val, i) => (
          <Link
            key={i}
            to={val.path}
            className={`font-light text-lg hover:text-secondary transition ${
              location.pathname === val.path ? "text-secondary" : "text-white"
            }`}
            onClick={() => {
              setShowSidebar(false);
            }}
          >
            {val.title}
          </Link>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
