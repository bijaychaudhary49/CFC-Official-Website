import React from "react";
import { Link, useLocation } from "react-router-dom";
import { RiMenu3Fill } from "react-icons/ri";

const navItems = [
  {
    title: "Home",
    path: "/",
  },
  {
    title: "About",
    path: "/about",
  },
  {
    title: "Events",
    path: "/events",
  },
  {
    title: "Provinces",
    path: "/provinces",
  },
  {
    title: "Our Impact",
    path: "/our-impact",
  },
  {
    title: "Certificate Verification",
    path: "/certificate-verification",
  },
  {
    title: "Internship Application",
    path: "/internship-application",
  },
];

function Header({ setShowSidebar }) {
  const location = useLocation();

  return (
    <header className="sticky top-0 bg-primary py-4 z-50">
      <div className="max-w-7xl px-5 mx-auto flex items-center justify-between">
        <Link to="/">
          <img src="/logo.png" alt="logo" className="h-12" />
        </Link>
        <nav className=" gap-6 hidden md:flex">
          {navItems.map((val, i) => (
            <Link
              key={i}
              to={val.path}
              className={`font-light hover:text-secondary transition ${
                location.pathname === val.path ? "text-secondary" : "text-white"
              }`}
            >
              {val.title}
            </Link>
          ))}
        </nav>
        <div className="flex gap-5 items-center">
          <button className="px-8 py-2 outline-none border rounded-full text-base text-white bg-secondary cursor-pointer hover:bg-transparent hover:border-secondary hover:text-secondary transition">
            Join us
          </button>
          <RiMenu3Fill
            className="text-white text-4xl md:hidden"
            onClick={(event) => {
              console.log("hello")
              event.stopPropagation(); 
              setShowSidebar(true);
            }}
          />
        </div>
      </div>
    </header>
  );
}

export { Header, navItems };
