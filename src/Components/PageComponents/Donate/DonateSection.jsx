import React, { useState } from "react";
import DonationImg from "../../../assets/Donate.png";
import { useNavigate } from "react-router-dom";

function DonateSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNumber: "",
    amount: "",
    paymentMethod: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  //HandleChange
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  //Form validation
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = "Phone number is required";
    } else if (!/^\+?\d{10,15}$/.test(formData.contactNumber)) {
      newErrors.contactNumber =
        "Enter a valid contact number (10-15 digits, optional +)";
    }

    if (!formData.amount || Number(formData.amount) <= 0) {
      newErrors.amount = "Enter a valid donation amount";
    }

    if (!formData.paymentMethod) {
      newErrors.paymentMethod = "Please select a payment method";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  //Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log("Donation Data:", formData);
      setLoading(false);

      setFormData({
        name: "",
        email: "",
        contactNumber: "",
        amount: "",
        paymentMethod: "",
      });
      navigate("/donation-success");
    }, 1500);
  };

  return (
    <section className="py-28 bg-linear-to-b from-gray-50 via-white to-gray-100">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* LEFT CONTENT */}
        <div>
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-0.5 w-12 bg-primary"></span>
              <h4 className="uppercase tracking-widest text-sm font-semibold text-primary">
                Support Our Mission
              </h4>
            </div>

            <h2 className="text-3xl lg:text-4xl font-extrabold text-primary leading-tight">
              Make a difference with your donation
            </h2>

            <p className="mt-6 text-gray-600 max-w-lg leading-relaxed">
              Your contribution empowers students, fuels innovation, and
              supports nationwide programs creating real-world impact through
              technology.
            </p>
          </div>

          <img
            src={DonationImg}
            alt="Donate"
            className="w-full max-w-md rounded-2xl"
          />
        </div>

        {/* RIGHT FORM */}
        <div className="relative bg-white/80 backdrop-blur-xl border border-gray-200 rounded-lg shadow-sm p-10">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Donation Details
          </h3>

          <form onSubmit={handleSubmit} className="space-y-7">
            {/* NAME */}
            <div>
              <label htmlFor="name" className="block text-sm text-slate-400 uppercase tracking-widest placeholder:text-slate-400 font-bold mb-2">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Code for Change"
                className="w-full rounded-full bg-slate-50 px-4 py-3 border border-gray-200 
               focus:ring-1 focus:ring-primary/30 
              outline-none transition"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* EMAIL */}
            <div>
              <label htmlFor="email" className="block text-sm text-slate-400 uppercase tracking-widest placeholder:text-slate-400 font-bold mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="codeforchange@example.com"
                className="w-full rounded-full bg-slate-50 px-4 py-3 border border-gray-200 
               focus:ring-1 focus:ring-primary/30 
              outline-none transition"
              />
            </div>

            {/* PHONE */}
            <div>
              <label
                htmlFor="contactNumber"
                className="block text-sm text-slate-400 uppercase tracking-widest placeholder:text-slate-400 font-bold mb-2"
              >
                Phone Number
              </label>
              <input
                id="contactNumber"
                type="tel"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                placeholder="+9779812345678"
                className="w-full rounded-full bg-slate-50 px-4 py-3 border border-gray-200 
               focus:ring-1 focus:ring-primary/30 
              outline-none transition"
              />
              {errors.contactNumber && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.contactNumber}
                </p>
              )}
            </div>

            {/* AMOUNT */}
            <div>
              <label className="block text-sm text-slate-400 uppercase tracking-widest placeholder:text-slate-400 font-bold mb-3">
                Select Amount (NPR)
              </label>

              <div className="grid grid-cols-3 gap-3 mb-4">
                {[500, 1000, 2500].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setFormData({ ...formData, amount: amt })}
                    className={`py-3 rounded-full bg-slate-50 border border-gray-200 font-medium transition-all ${
                      formData.amount === amt
                        ? "bg-primary text-white border-transparent shadow-md scale-[1.02]"
                        : "hover:border-primary hover:scale-[1.02]"
                    }`}
                  >
                    Rs. {amt}
                  </button>
                ))}
              </div>

              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Custom amount"
                className="w-full rounded-full bg-slate-50 px-4 py-3 border border-gray-200 
               focus:ring-1 focus:ring-primary/30 
              outline-none transition"
              />
              {errors.amount && (
                <p className="text-red-500 text-sm mt-1">{errors.amount}</p>
              )}
            </div>

            {/* PAYMENT METHOD */}
            <div>
              <label className="block text-sm text-slate-400 uppercase tracking-widest placeholder:text-slate-400 font-bold mb-3">
                Payment Method
              </label>

              <div className="flex gap-4">
                {["esewa", "khalti", "bank"].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, paymentMethod: method })
                    }
                    className={`flex-1 py-3 rounded-full bg-slate-50 border border-gray-200 capitalize transition-all ${
                      formData.paymentMethod === method
                        ? "bg-primary text-white border-transparent shadow-md scale-[1.02]"
                        : "hover:border-primary hover:scale-[1.02]"
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>

              {errors.paymentMethod && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.paymentMethod}
                </p>
              )}
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-8 bg-secondary cursor-pointer
            text-white py-3 border-4 border-secondary rounded-full font-semibold shadow-lg 
            hover:bg-secondary/70 transition disabled:opacity-60"
            >
              {loading ? "Processing..." : "Donate Now"}
            </button>

            <p className="text-center text-sm text-gray-500 mt-4">
              🔒 Secure & trusted donation
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default DonateSection;
