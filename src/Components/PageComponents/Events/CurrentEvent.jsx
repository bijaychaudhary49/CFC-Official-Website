import React from "react";
import { FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import image1 from "../../../assets/EventImage/EBrecruitment.png";
import { Link, useLocation } from "react-router-dom";

export const currentEvents = [
  {
    id: 1,
    slug: "national-eb-recruitment-recruitment",
    title: "National EB Recruitment | Recruitment",
    date: "Dec 27, 2025",
    startDate: "2025-12-27",
    endDate: "2026-01-05",
    description:
      "Application Open for Executive Member Position at Code for Change! Join us now…",
    fullDescription: `Code for Change is excited to announce the recruitment for its new executive body for the tenure 25.26! If you’re passionate about making a difference, join us now. Roles include Executive Members, College Representatives, and New Members. Prepare to be part of a community that drives societal change and personal growth.`,
    image: image1,
    location: "Google Form | National",
    tags: ["Free", "Recruitment", "Virtual"],
    registrationLink: "https://example.com/register/eb-recruitment",
    organizer: "Code for Change",
    speakers: ["CFC Executive Team"],
  },
  {
    id: 2,
    slug: "tech-internship-fair",
    title: "Tech Internship Fair",
    date: "Mar 5, 2026",
    startDate: "2026-03-05",
    endDate: "2026-03-10",
    description:
      "Connect with top tech companies and explore internship opportunities.",
    fullDescription: `Meet leading tech companies at the Tech Internship Fair. Explore internship opportunities, attend workshops, and network with recruiters. Perfect for students seeking hands-on experience and career growth in tech.`,
    image: image1,
    location: "Online | National",
    tags: ["Free", "Career", "Virtual"],
    registrationLink: "https://example.com/register/tech-internship",
    organizer: "Code for Change",
    speakers: ["Recruiter Panel - Top Companies"],
  },
  {
    id: 3,
    slug: "ai-robotics-workshop",
    title: "AI & Robotics Workshop",
    date: "Feb 10, 2026",
    startDate: "2026-02-10",
    endDate: "2026-02-12",
    description:
      "Hands-on workshop on AI and Robotics for students and professionals.",
    fullDescription: `Participate in our AI & Robotics Workshop to learn about AI algorithms, robotics design, and real-world implementation. Open to beginners and advanced learners. Mentorship provided by industry experts.`,
    image: image1,
    location: "Lab 101 | Kathmandu",
    tags: ["Paid", "Workshop", "In-Person"],
    registrationLink: "https://example.com/register/ai-robotics",
    organizer: "Code for Change",
    speakers: ["Dr. Alan Turing", "Dr. Ada Lovelace"],
  },
  {
    id: 4,
    slug: "tech-internship-fair-2", // make slug unique even if id duplicates
    title: "Tech Internship Fair",
    date: "Mar 5, 2026",
    startDate: "2026-03-05",
    endDate: "2026-03-10",
    description:
      "Another session of the Tech Internship Fair for more students.",
    fullDescription: `Due to high demand, we are hosting a second session of the Tech Internship Fair. Join us to meet tech recruiters, attend workshops, and explore new internship opportunities.`,
    image: image1,
    location: "Online | National",
    tags: ["Free", "Career", "Virtual"],
    registrationLink: "https://example.com/register/tech-internship-2",
    organizer: "Code for Change",
    speakers: ["Recruiter Panel - Top Companies"],
  },
];

export default function CurrentEvent() {
  const location = useLocation();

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
        <div className="flex mt-4 flex-col gap-6 items-center bg-linear-to-br from-primary/2 to-white rounded-lg">
          {/* Left: Image */}
          {eventsToShow.map((event) => (
            <div
              key={event.id}
              className="flex flex-col md:flex-row gap-6 items-center bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl duration-200 ease-in transition-all"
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
                  <Link
                    to={`/events/${event.id}-${event.slug}`}
                    className="text-blue-600 cursor-pointer ml-1 hover:underline"
                  >
                    read more
                  </Link>
                </p>

                {/* Info */}
                <div className="flex flex-wrap gap-6 text-gray-600 mb-6">
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-blue-400" />
                    {event.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="text-blue-400" />
                    Start:{" "}
                    {new Date(event.startDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="text-blue-400" />
                    End:{" "}
                    {new Date(event.endDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-4 mt-auto">
                  <button className="px-7 cursor-pointer py-3 bg-secondary rounded-full border-4 border-secondary text-white hover:bg-secondary/80 transition">
                    Register
                  </button>
                  <Link
                    to="/donate-us"
                    className="px-7 py-3 bg-red-500 rounded-full text-white border-4 border-red-500 hover:bg-red-400 transition"
                  >
                    Sponsor
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
