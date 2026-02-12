import React, { useState } from "react";
import {
  FaHandsHelping,
  FaUserShield,
  FaGlobeAmericas,
  FaLock,
  FaEnvelope,
  FaArrowRight,
  FaHeart,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png"

const roles = [
  {
    key: "techlead",
    label: "Tech Lead",
    icon: FaGlobeAmericas,
    color: "text-blue-600",
  },
  { key: "admin", label: "Admin", icon: FaUserShield, color: "text-slate-600" },
  // {
  //   key: "member",
  //   label: "Volunteer",
  //   icon: FaHandsHelping,
  //   color: "text-emerald-600",
  // },
];

function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("member");
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Logic for redirection
    if (role === "admin" || role === "techlead") {
      navigate("/admin");
    } else {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#fdfdfb] font-sans selection:bg-emerald-100 selection:text-emerald-900">
     

      <div className="w-full max-w-xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <img src={logo} alt="" className="w-30 mx-auto"/>         
        {/* --- NPO Brand Identity --- */}
        <div className="text-center space-y-4">          
          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900">
             <span className="text-primary">Code</span>&nbsp;<span className="text-secondary">For Change</span>
            </h1>
            {/* <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-1">
              let code lead the change
            </p> */}
          </div>
        </div>

        {/* --- Login Card --- */}
        <div className="bg-white rounded-[3rem] shadow-[0_20px_70px_rgba(0,0,0,0.04)] border border-slate-100 p-10 md:p-12">
          <div className="mb-10 text-center">
            <h2 className="text-xl font-bold text-slate-800 tracking-tight">
              Welcome back
            </h2>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              Continue your mission to create change.
            </p>
          </div>

          {/* Role Selection (Empathetic Style) */}
          <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1.5 rounded-2xl mb-10 border border-slate-100">
            {roles.map(({ key, label, icon: Icon, color }) => (
              <button
                key={key}
                type="button"
                onClick={() => setRole(key)}
                className={`relative flex flex-col items-center gap-1.5 py-3 rounded-xl transition-all duration-300 ${
                  role === key
                    ? "bg-white shadow-sm ring-1 ring-slate-200/50"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <Icon size={14} className={role === key ? color : ""} />
                <span className="text-[9px] font-bold uppercase tracking-widest">
                  {label}
                </span>
              </button>
            ))}
          </div>

          {/* Impact-Led Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">
                Work Email
              </label>
              <div className="relative group">
                <FaEnvelope className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@unityforge.org"
                  className="w-full pl-14 pr-6 py-4 bg-slate-50/50 border border-slate-100 rounded-[1.5rem] outline-none focus:bg-white focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-200 font-medium transition-all"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">
                Password
              </label>
              <div className="relative group">
                <FaLock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
                <input
                  type="password"
                  name="password"
                  required
                  placeholder="••••••••"
                  className="w-full pl-14 pr-6 py-4 bg-slate-50/50 border border-slate-100 rounded-[1.5rem] outline-none focus:bg-white focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-200 font-medium transition-all"
                  onChange={handleChange}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-emerald-200/60 transition-all active:scale-95 flex items-center justify-center gap-3"
            >
              Log in to Dashboard <FaArrowRight />
            </button>
          </form>

          {/* Social Proof/Footer */}
          {/* <div className="mt-10 text-center space-y-6">
            <div className="flex items-center gap-4 text-slate-200">
              <div className="h-px flex-1 bg-current" />
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                Our Partners
              </span>
              <div className="h-px flex-1 bg-current" />
            </div>
            <div className="flex justify-center gap-8 opacity-40 grayscale">
              <span className="font-black italic text-xs">UNICEF</span>
              <span className="font-black italic text-xs">REDCROSS</span>
              <span className="font-black italic text-xs">WWF</span>
            </div>
          </div> */}
        </div>

        <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
         Code for change Nepal
        </p>
      </div>
    </div>
  );
}

export default Login;
