import React from "react";
import { FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import image1 from "../../../assets/EBrecruitment.png";
import { useLocation } from "react-router-dom";

const currentEvents = [
  {
    id: 1,
    image: image1,
    title: "National EB Recruitment | Recruitment",
    description:
      "Application Open for Executive Member Position at Code for Change! Code for Change is excited to announce the recruitment for its new executive body for the tenure 25.26! If you’re passionate about making a difference, join us now…",
    location: "Google Form | National",
    startDate: "2025-12-27",
    endDate: "2026-01-05",
  },
  {
    id: 2,
    image: image1,
    title: "Tech Internship Fair",
    description:
      "Connect with top tech companies and explore internship opportunities.",
    location: "Online | National",
    startDate: "2026-03-05",
    endDate: "2026-03-10",
  },
  {
    id: 3,
    image: image1,
    title: "AI & Robotics Workshop",
    description:
      "Hands-on workshop on AI and Robotics for students and professionals.",
    location: "Lab 101 | Kathmandu",
    startDate: "2026-02-10",
    endDate: "2026-02-12",
  },
];


export default function CurrentEvent() {
  const location = useLocation()

  const sortedEvents = [...currentEvents].sort(
    (a, b) => new Date(b.startDate) - new Date(a.startDate)
  );

  // Home page: show only the latest event, else show all
  const eventsToShow =
    location.pathname === "/" ? [sortedEvents[0]] : sortedEvents;

  return (
    <section className=" py-16 px-5">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
        <div className="flex gap-2 items-center group cursor-pointer">
          <div className="w-10 h-0.5 bg-primary transition-all duration-300 ease-in"></div>
          <h4 className="uppercase text-base font-medium tracking-wider">
            Our Current Event
          </h4>
        </div>

        {/* Section heading */}
        <h2 className="md:text-4xl text-3xl font-bold text-primary py-4 ">
          Join us in shaping the future through exciting projects and
          initiatives.
        </h2>
        <p className="text-gray-600 max-w-3xl text">
          Collaborate with passionate individuals, gain real-world experience,
          and make a meaningful impact through technology-driven initiatives.
        </p>
        </div>
        <div className="flex mt-4  flex-col gap-6 items-center bg-linear-to-br from-primary/2 to-white border-gray-200 shadow-lg rounded-lg overflow-hidden">
          {/* Left: Image */}
        {eventsToShow.map((event) => (
            <div
              key={event.id}
              className="flex flex-col md:flex-row gap-6 items-center bg-white shadow-lg rounded-2xl overflow-hidden border border-gray-200"
            >
              {/* Image */}
              <div className="md:w-1/3 w-full h-64 md:h-auto overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Details */}
              <div className="md:w-2/3 w-full p-6 flex flex-col justify-between">
                <h3 className="text-primary text-2xl font-semibold mb-3">
                  {event.title}
                </h3>

                <p className="text-gray-700 mb-4">
                  {event.description.split("…")[0]}…
                  <span className="text-blue-600 cursor-pointer ml-1 hover:underline">
                    read more
                  </span>
                </p>

                {/* Info */}
                <div className="flex flex-wrap gap-6 text-gray-600 mb-6">
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-blue-400" />
                    {event.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="text-blue-400" />
                    Start: {new Date(event.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="text-blue-400" />
                    End: {new Date(event.endDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-4 mt-auto">
                  <button className="px-7 py-3 bg-secondary rounded-full border-4 border-secondary text-white hover:bg-secondary/80 transition">
                    Register
                  </button>
                  <button className="px-7 py-3 bg-red-500 rounded-full text-white border-4 border-red-500 hover:bg-red-400 transition">
                    Sponsor
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
