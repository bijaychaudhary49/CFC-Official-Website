import React from "react";
import HeroSection from "../Components/PageComponents/Home/HeroSection";
import About from "../Components/PageComponents/About/About";
import Supporters from "../Components/PageComponents/Supporters";
import { GrWorkshop } from "react-icons/gr";
function Home() {
  const Works = [
    {
      icon: <GrWorkshop />,
      title: "Workshops",
      shortDisc:
        "Code for Change organizes several personal and professional workshops throughout the calendar year. The workshops are intended to provide technical as well as market-related knowledge.",
    },
    {
      icon: <GrWorkshop />,
      title: "Hackathon",
      shortDisc:
        "Code for Change organizes several personal and professional workshops throughout the calendar year. The workshops are intended to provide technical as well as market-related knowledge.",
    },
    {
      icon: <GrWorkshop />,
      title: "Internship",
      shortDisc:
        "Code for Change organizes several personal and professional workshops throughout the calendar year. The workshops are intended to provide technical as well as market-related knowledge.",
    },
    {
      icon: <GrWorkshop />,
      title: "Social Impact",
      shortDisc:
        "Code for Change organizes several personal and professional workshops throughout the calendar year. The workshops are intended to provide technical as well as market-related knowledge.",
    },
  ];
  return (
    <>
      <HeroSection />
      <div className="max-w-7xl mx-auto px-5">
        <About />
        <Supporters />
        <div className="pt-16">
          <div className="flex gap-2 items-center group cursor-pointer">
            <div className="w-0 group-hover:w-15 h-0.5 bg-primary transition-all duration-300 ease-in "></div>
            <h4 className="uppercase text-base font-medium">What we do</h4>
          </div>
        </div>
      </div>
      <div className="bg-stone-50 my-7">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-5 py-10 px-4">
          {Works.map((val, i) => {
            return (
              <div key={i} className="px-4 py-7 flex rounded shadow-lg gap-5 bg-white group">
                <div className="text-4xl">{val.icon}</div>
                <div>
                  <div className="text-2xl font-bold pb-3">{val.title}</div>
                  <p className="text-sm text-gray-600">{val.shortDisc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Home;
