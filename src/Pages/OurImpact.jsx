import React from 'react';
import { Link } from 'react-router-dom';
import Banner from '../Components/UI/Banner';

// Added 'id' to match the dynamic route parameter
export const impactData = [
  {
    id: "tenure-23-24", 
    title: "Tenure 23.24",
    location: "Chitlang",
    dates: "Dec 14, 2024 - June 16, 2025",
    description: "The national level convening of the executives from across Nepal to strategize and lead change.",
    image: "/src/assets/EventImage/CodeFest2025.jpg",
    isLarge: true
  },
  {
    id: "national-report-22-23",
    title: "National Report 22.23",
    location: "Texas International College",
    dates: "Dec 08, 2023 - Dec 10, 2023",
    description: "Celebrating the successful completion of nationwide initiatives and executive reporting.",
    image: "/src/assets/EventImage/CodeFest2025.jpg"
  },
  {
    id: "codefest-2022",
    title: "Codefest 2022",
    location: "National",
    dates: "March 01, 2022 - April 30, 2022",
    description: "A nationwide hackathon and tech festival organized by Code for Change.",
    image: "/src/assets/EventImage/CodeFest2025.jpg"
  },
  {
    id: "avail-of-internet",
    title: "Avail of Internet",
    location: "7 Provinces | 80 Schools",
    dates: "Feb 01, 2021 - March 31, 2021",
    description: "Bridging the digital divide by providing internet awareness across 5 major provinces.",
    image: "/src/assets/EventImage/CodeFest2025.jpg"
  },
  {
    id: "tech-conclave-2020",
    title: "Tech Conclave 2020",
    location: "Zoom (Virtual)",
    dates: "August 14, 2021 - August 16, 2021",
    description: "A national level virtual tech conference connecting industry experts with students.",
    image: "/src/assets/EventImage/CodeFest2025.jpg"
  }
];

// History items can also lead to details if you create pages for them
export const historyData = [
  {
    id: "lct-pearls",
    title: "LCT-PeARLS Team Report",
    details: "Learn In Corona Time - Pratikshya, Aayusha, Anvesha...",
    dates: "June 01, 2020 - July 01, 2020",
    platform: "Google Meet",
    image:"/src/assets/EventImage/EBrecruitment.png"
  },
  {
    id: "lockdown-webinars",
    title: "Lockdown Webinars Impact",
    details: "Educational series utilizing lockdown time to teach HTML, CSS, and Bootstrap.",
    dates: "Feb 08, 2020 - June 01, 2020",
    platform: "Online Platform",
    image:"/src/assets/EventImage/EBrecruitment.png"
  },
  {
    id: "social-media-security",
    title: "Social Media Security",
    details: "National awareness campaign across Kathmandu, Pokhara, Butwal, Dang, and Chitwan.",
    dates: "Feb 12, 2020 - March 22, 2020",
    platform: "Multi-City On-site",
    image:"/src/assets/EventImage/EBrecruitment.png"
  }
];

export function OurImpact() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Banner title="Harnessing the Power of Youth" />
      
      {/* Featured Impact Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {impactData.map((item, index) => (
            <Link 
              to={`/our-impact/${item.id}`} 
              key={index} 
              className={`group bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 ${item.isLarge ? 'md:col-span-2 lg:col-span-2' : ''}`}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-blue-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center">📍 {item.location}</span>
                  <span className="flex items-center">📅 {item.dates}</span>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4 line-clamp-2">
                  {item.description}
                </p>
                <span className="text-blue-600 font-semibold text-sm inline-flex items-center group-hover:gap-2 transition-all">
                  View Detailed Impact <span className="ml-1">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* History Section */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12 font-serif">Our History</h2>
          <div className="space-y-4">
            {historyData.map((event, idx) => (
              <Link 
                to={`/our-impact/${event.id}`} 
                key={idx} 
                className="flex items-center justify-between p-6 rounded-lg border border-transparent hover:border-blue-100 hover:bg-blue-50/50 transition-all group"
              >
                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-blue-800 group-hover:text-blue-600">
                    {event.title}
                  </h4>
                  <p className="text-gray-500 text-sm mt-1">{event.details}</p>
                  <div className="flex gap-4 mt-2 text-xs font-medium text-gray-400">
                    <span>{event.platform}</span>
                    <span>•</span>
                    <span>{event.dates}</span>
                  </div>
                </div>
                <div className="text-blue-400 group-hover:text-blue-600 group-hover:translate-x-2 transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

