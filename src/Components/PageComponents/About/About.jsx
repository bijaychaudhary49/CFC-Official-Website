import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <section className="py-16 flex flex-col lg:flex-row justify-between items-center gap-24">
      <div>
        <div className="flex gap-2 items-center group cursor-pointer">
          <div className="w-0 group-hover:w-15 h-0.5 bg-primary transition-all duration-300 ease-in "></div>
          <h4 className="uppercase text-base font-medium">Know about us</h4>
        </div>
        <div className="md:ml-16 py-8">
          <h2 className="md:text-5xl text-4xl font-bold text-primary">
            We are a movement of changemakers
          </h2>

          <p className="py-8">
            “Code for Change” is a not-for-profit organization formed in
            collaboration with students from various colleges around the country
            with the aim of bringing IT students and industry professionals
            together. We believe that the students should be provided with
            relevant skills to prepare them for their careers. Realizing this
            fact, we have initiated "Code for Change" to provide a platform and
            opportunities for them. In the past five years, we have conducted
            nationwide hackathons, workshops, and training programs targeting IT
            students.
          </p>
          <Link
            to="/about"
            className="px-8 py-3 outline-none border rounded-full text-base text-white bg-secondary cursor-pointer hover:bg-transparent hover:border-secondary hover:text-secondary transition"
          >
            Learn more
          </Link>
        </div>
      </div>

      <iframe
       
        src="https://www.youtube.com/embed/ZIWp_LErmm0?si=4KAo1D607Rp4F8ra"
        title="YouTube video player"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
        className="rounded shadow shrink-0 max-lg:w-full h-145 w-120"
      ></iframe>
    </section>
  );
}

export default About;
