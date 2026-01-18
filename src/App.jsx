import { Routes, Route } from "react-router-dom";
import "./App.css";
import Layout from "./HOC/Layout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Events from "./Pages/Events";
import {OurImpact} from "./Pages/OurImpact";
import CertificateVerification from "./Pages/CertificateVerification";
import Provinces from "./Pages/Provinces";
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

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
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
          <Route
            path="donate-us"
            element={<DonateUs />}
          ></Route>
          <Route
            path="gallery"
            element={<Gallery />}
          ></Route>
          <Route
            path="contact-us"
            element={<Contact />}
          ></Route>
          <Route
            path="faq"
            element={<FAQ />}
          ></Route>
          <Route path="/donation-success" element={<DonationSuccess />} />
          <Route path="/register" element={<Register/>} />
          <Route path="/events/:eventSlug" element={<EventDetails/>} />
          <Route path="/blog/:slug" element={<BlogDetail/>} />
          <Route path="/provinces/:provinceName" element={<ProvinceDetails/>} />
          <Route path="/our-impact/:id" element={<ImpactDetail/>} />

          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
