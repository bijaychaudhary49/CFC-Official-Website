import React from "react";
import HeroImage from "../../../assets/HeroImage.jpg";

function HeroSection() {
  const data = [
    {
      title: "Executive bodies",
      total: "9",
    },
    {
      title: "General Members",
      total: "200",
    },
    {
      title: "Partners",
      total: "75",
    },
  ];

  return (
    <section className="flex px-5 items-center bg-[url(/HeroImage.jpg)] bg-center bg-cover min-h-screen relative">
      <div className="absolute inset-0 w-full h-full bg-linear-to-tr from-black/70 to-black/70 "></div>
      <div className="w-7xl mx-auto z-10">
        <div className="max-w-5xl">
          <h1 className="text-white text-6xl font-bold pb-10">
            Code the change you want to see
          </h1>
          <p className="pb-8 text-white">
            We are Open platform for the Learners to learn and trainers to
            transfer their learning to learners. We are the group of Young
            people uniting all the IT students and professionals under the same
            roof for the technological revolutions.
          </p>
          <div className="flex gap-7">
            <button className="px-8 py-3 outline-none border rounded-full text-base text-white bg-secondary cursor-pointer hover:bg-transparent hover:border-secondary hover:text-secondary transition">
              Donate us
            </button>
            <button className="px-8 py-3 outline-none border border-secondary rounded-full text-base hover:text-white cursor-pointer hover:border-white text-white transition">
              Join us
            </button>
          </div>
        </div>
        <div className="grid md:grid-cols-5 gap-4 pt-16 text-white">
          {data.map((val,i)=>(
            <div key={i}>
              <span className="text-[28px] text-center font-bold">{val.total}</span>
              <span className="text-base font-normal text-center pl-4">{val.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
