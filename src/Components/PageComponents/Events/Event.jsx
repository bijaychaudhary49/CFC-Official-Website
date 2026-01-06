import React from "react";
import Event1 from "../../../assets/CodeFest2025.jpg";
import { Link, useLocation } from "react-router-dom";
import { FaCalendarAlt } from "react-icons/fa";

function Event() {
  const location = useLocation();

  const Events = [
    {
      id: 1,
      title: "National Hackathon 2026",
      date: "Jan 15, 2026",
      description:
        "Join us for a nationwide hackathon to innovate solutions for real-world problems.",
      image: Event1,
    },
    {
      id: 2,
      title: "AI & Robotics Workshop",
      date: "Feb 10, 2026",
      description:
        "Hands-on workshop on AI and Robotics for students and professionals.",
      image: Event1,
    },
    {
      id: 3,
      title: "Tech Internship Fair",
      date: "Mar 5, 2026",
      description:
        "Connect with top tech companies and explore internship opportunities.",
      image: Event1,
    },
    {
      id: 4,
      title: "Social Impact Project Launch",
      date: "Apr 1, 2026",
      description:
        "Kickoff event for our technology-driven social impact initiatives.",
      image: Event1,
    },
  ];

  const sortedEvents = [...Events].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const eventsToShow =
    location.pathname === "/" ? sortedEvents.slice(0, 3) : Events;

  return (
    <div className="py-16 max-w-7xl mx-auto px-5">
      {/* Section label */}
      <div className="max-w-2xl mb-14">
        <div className="flex gap-2 items-center group cursor-pointer">
          <div className="w-10 h-0.5 bg-primary transition-all duration-300 ease-in"></div>
          <h4 className="uppercase text-base font-medium tracking-wider">
            Our National Events
          </h4>
        </div>

        {/* Section heading */}
        <h2 className="md:text-4xl text-3xl font-bold text-primary py-4 ">
          Empowering innovation through nationwide events
        </h2>
        <p className="text-gray-600 max-w-3xl ">
          We organize hackathons, workshops, and training programs across the
          country, creating platforms for learning, collaboration, and
          real-world innovation.
        </p>
      </div>
      {/* Events grid */}
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {eventsToShow.map((event) => (
          <div
            key={event.id}
            className="bg-white rounded-lg shadow-lg overflow-hidden group hover:shadow-xl transition-shadow duration-300"
          >
            {/* Event image */}
            <div className="h-48 w-full overflow-hidden">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Event content */}
            <div className="p-5 flex flex-col justify-between h-56">
              <div>
                <h3 className="text-xl font-semibold text-primary mb-2">
                  {event.title}
                </h3>
                <div className="flex items-center text-gray-500 mb-3">
                  <FaCalendarAlt className="mr-2" /> {event.date}
                </div>
                <p className="text-gray-600 text-sm">{event.description}</p>
              </div>

              <Link className="mt-4 self-start px-4 py-2 border border-secondary text-secondary rounded-full hover:bg-secondary hover:text-white transition">
                Learn More
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* View all button */}
      <div className="flex justify-center pt-12">
        <Link
          to="/events"
          className={`px-8 py-3 border-4 border-secondary rounded-full text-white bg-secondary hover:bg-secondary/70 hover:text-white transition ${
            location.pathname === "/events" ? "hidden" : "inline-block"
          }`}
        >
          View All Events
        </Link>
      </div>
    </div>
  );
}

export default Event;
