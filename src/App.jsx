import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Events from "./Pages/Events";
import { OurImpact } from "./Pages/OurImpact";
import CertificateVerification from "./Pages/CertificateVerification";
import { Provinces } from "./Pages/Provinces";
import InternshipApplication from "./Pages/InternshipApplication";
import DonateUs from "./Pages/DonateUs";
import DonationSuccess from "./Components/PageComponents/Donate/DonationSucess";
import Register from "./Pages/Register";
import EventDetails from "./Components/PageComponents/Events/EventDetails";
import Blog from "./Pages/Blog";
import BlogDetail from "./Pages/BlogDetail";
import ProvinceDetails from "./Pages/ProvinceDetails";
import ImpactDetail from "./Pages/ImpactDetail";
import Gallery from "./Pages/Gallery";
import Contact from "./Pages/Contact";
import FAQ from "./Pages/FAQ";
import MainLayout from "./Layout/MainLayout";
import useScrollToTop from "./hooks/useScrollToTop";

// Admin
import AdminLayout from "./Layout/AdminLayout";
import Dashboard from "./Pages/Admin/Dashboard";
import AdminEvents from "./Pages/Admin/AdminEvents";
import AdminBlogs from "./Pages/Admin/AdminBlogs";
import AdminDonations from "./Pages/Admin/AdminDonations";
import AdminUsers from "./Pages/Admin/AdminUsers";
import Member from "./Pages/Admin/Member";
import Certificate from "./Pages/Admin/Certificate";
import Internship from "./Pages/Admin/Internship";
import AuthLayout from "./Layout/AuthLayout";

function App() {
  useScrollToTop();
  return (
    <>
      <Routes>
        {/* Public routes for normal user*/}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/events" element={<Events />}></Route>
          <Route path="/our-impact" element={<OurImpact />}></Route>
          <Route path="/blog" element={<Blog />}></Route>
          <Route
            path="/certificate-verification"
            element={<CertificateVerification />}
          ></Route>
          <Route path="/provinces" element={<Provinces />}></Route>
          <Route
            path="/internship-application"
            element={<InternshipApplication />}
          ></Route>
          <Route path="donate-us" element={<DonateUs />}></Route>
          <Route path="gallery" element={<Gallery />}></Route>
          <Route path="contact-us" element={<Contact />}></Route>
          <Route path="faq" element={<FAQ />}></Route>
          <Route path="/donation-success" element={<DonationSuccess />} />
          <Route path="/register" element={<Register />} />
          <Route path="/events/:eventSlug" element={<EventDetails />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route
            path="/provinces/:provinceName"
            element={<ProvinceDetails />}
          />
          <Route path="/our-impact/:id" element={<ImpactDetail />} />
          <Route path="*" element={<Home />} />
        </Route>

        {/* Auth route */}
        <Route path="/login" element={<AuthLayout />}></Route>

        {/* Admin Dashboard routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="event" element={<AdminEvents />} />
          <Route path="blog" element={<AdminBlogs />} />
          <Route path="donation" element={<AdminDonations />} />
          <Route path="user" element={<AdminUsers />} />
          <Route path="member" element={<Member />} />
          <Route path="certificate" element={<Certificate />} />
          <Route path="internship" element={<Internship />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
