import { Routes, Route } from "react-router-dom";
import "./App.css";
import Layout from "./HOC/Layout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Events from "./Pages/Events";
import OurImpact from "./Pages/OurImpact";
import CertificateVerification from "./Pages/CertificateVerification";
import Provinces from "./Pages/Provinces";
import InternshipApplication from "./Pages/InternshipApplication";
import DonateUs from "./Pages/DonateUs";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/events" element={<Events />}></Route>
          <Route path="/our-impact" element={<OurImpact />}></Route>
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
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
