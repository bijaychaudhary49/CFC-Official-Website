import React, { useState } from "react";
import Banner from "../Components/UI/Banner";
import {
  FaCode,
  FaRocket,
  FaUserGraduate,
  FaCheckCircle,
  FaCloudUploadAlt,
  FaPhoneAlt,
} from "react-icons/fa";

function InternshipApplication() {
  const [submitted, setSubmitted] = useState(false);

  // 1. Unified Controlled State
  const [formData, setFormData] = useState({
    fullName: "",
    contactNumber: "",
    skills: "",
    resume: null, // For file objects
  });

  // 2. Generic Change Handler for text inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 3. File Change Handler
  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      resume: e.target.files[0], // Store the file object
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can now access all data via the 'formData' object
    console.log("Form Submitted:", formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-2xl text-center border border-slate-100">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCheckCircle className="text-green-500 text-4xl" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            Application Sent!
          </h2>
          <p className="text-slate-600 mb-8">
            Thank you,{" "}
            <span className="font-bold text-slate-800">
              {formData.fullName}
            </span>
            . Our committee will review your{" "}
            <span className="italic">{formData.skills}</span> expertise.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setFormData({
                fullName: "",
                contactNumber: "",
                skills: "",
                resume: null,
              });
            }}
            className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-all"
          >
            Apply for another role
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <Banner />

      <div className="max-w-6xl mx-auto px-6 pt-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Sidebar: Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-linear-to-br from-primary to-indigo-700 text-white p-8 rounded-lg shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Student-Led Growth</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="p-2 bg-white/20 rounded-lg h-fit">
                    <FaUserGraduate />
                  </div>
                  <p className="text-sm leading-relaxed text-blue-50">
                    Designed specifically for IT students looking for real-world
                    exposure.
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="p-2 bg-white/20 rounded-lg h-fit">
                    <FaCode />
                  </div>
                  <p className="text-sm leading-relaxed text-blue-50">
                    Skill-based matching ensures you work on projects that
                    actually interest you.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white rounded-lg border border-slate-200 shadow-sm">
              <h4 className="font-bold text-slate-800 mb-2">Quick Tip:</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Make sure your Resume includes links to your GitHub or live
                projects. This helps us match you faster!
              </p>
            </div>
          </div>

          {/* Right Column: The Controlled Form */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 md:p-12"
            >
              <div className="mb-10">
                <h2 className="text-3xl font-bold text-slate-900">
                  Apply for Internship
                </h2>
                <p className="text-slate-500 mt-2">
                  Fill in your details and let us find the best fit for you.
                </p>
              </div>

              <div className="space-y-8">
                {/* Name & Contact Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 rounded-full bg-slate-50 border-2 border-slate-50 focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">
                      Contact Number
                    </label>
                    <div className="relative">
                      <FaPhoneAlt className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
                      <input
                        type="tel"
                        name="contactNumber"
                        value={formData.contactNumber}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-5 py-4 rounded-full bg-slate-50 border-2 border-slate-50 focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                        placeholder="+977 00000 00000"
                      />
                    </div>
                  </div>
                </div>

                {/* Skills Input (Now an Input Field) */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">
                    Technical Skills
                  </label>
                  <input
                    type="text"
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 rounded-full bg-slate-50 border-2 border-slate-50 focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 outline-none transition-all"
                    placeholder="e.g. React, Python, UI Design"
                  />
                  <p className="text-xs text-slate-400 ml-1">
                    List your key skills separated by commas.
                  </p>
                </div>

                {/* File Upload (CV/Resume) */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">
                    Upload Resume / CV
                  </label>
                  <div
                    className={`relative border-2 border-dashed rounded-lg p-8 transition-all text-center group ${
                      formData.resume
                        ? "border-primary bg-primary/5"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="file"
                      onChange={handleFileChange}
                      required
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      accept=".pdf,.doc,.docx"
                    />
                    <FaCloudUploadAlt
                      className={`text-4xl mx-auto mb-3 transition-colors ${
                        formData.resume
                          ? "text-primary"
                          : "text-slate-300 group-hover:text-primary"
                      }`}
                    />
                    <p className="text-slate-600 font-medium">
                      {formData.resume
                        ? formData.resume.name
                        : "Click to upload or drag and drop"}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      PDF, DOCX (Max 5MB)
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-2 border-2 bg-secondary hover:bg-secondary/70 border-secondary text-white font-medium text-lg rounded-full shadow-xl shadow-secondary/20 hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    Send Application
                  </button>
                  <p className="text-center text-[10px] text-slate-400 mt-5 uppercase tracking-widest font-bold">
                    Safe & Secure Application Process
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InternshipApplication;
