import React, { useEffect, useState } from "react";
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        // Change 50 to your desired scroll position
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`sticky py-4 max-w-7xl px-5 mx-auto z-50 transition-all rounded-full duration-300 ${
        scrolled
          ? "bg-primary/40 backdrop-blur-sm top-5 border border-white/30"
          : "bg-transparent top-0 border-none"
      }`}
    >
      <div className=" flex items-center gap-3 justify-between">
        <Link to="/">
          <img src="/logo.png" alt="logo" className="h-12" />
        </Link>
        <nav className="lg:gap-2 hidden lg:flex items-center">
          {navItems.map((val, i) => (
            <Link
              key={i}
              to={val.path}
              className={` hover:bg-primary py-1.5 px-4  rounded-full hover:text-white transition ease-in duration-200 ${
                location.pathname === val.path
                  ? "text-white bg-primary rounded-full"
                  : scrolled
                  ? "text-white"
                  : "text-primary font-normal"
              }
             `}
            >
              {val.title}
            </Link>
          ))}
        </nav>
        <div className="flex gap-5 items-center">
          <Link
            to="/register"
            className="px-7 py-3 border-4 border-secondary rounded-full text-white bg-secondary hover:bg-secondary/70 hover:text-white transition"
          >
            Join us
          </Link>
          <RiMenu3Fill
            className={`text-4xl lg:hidden transition-all ${
              scrolled ? "text-white !important" : "text-primary"
            }`}
            onClick={(event) => {
              console.log("hello");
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
