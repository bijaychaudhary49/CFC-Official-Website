import React, { useState, useEffect } from "react";
import QRCode from "react-qr-code";
import { Html5QrcodeScanner } from "html5-qrcode";
import {
  FaShieldAlt,
  FaCheckCircle,
  FaPlus,
  FaQrcode,
  FaTimes,
  FaFingerprint,
  FaDownload,
  FaCamera,
} from "react-icons/fa";

const INITIAL_CERTIFICATES = [
  {
    id: "CFC-2026-001",
    recipient: "Aarav Sharma",
    event: "Web Dev Bootcamp",
    token: "6a3f9e2b1c8d0a5f8e920d31b2c4d5e6",
    issuedAt: "2026-01-15",
  },
  {
    id: "CFC-2026-002",
    recipient: "Sita Khadka",
    event: "AI Ethics Seminar",
    token: "f47ac10b58cc4372a5670e02b2c3d4e5",
    issuedAt: "2026-02-01",
  },
];

function Certificate() {
  const [certificates, setCertificates] = useState(INITIAL_CERTIFICATES);
  const [searchID, setSearchID] = useState("");
  const [verificationResult, setVerificationResult] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  // --- 1. QR Scanner Logic (Refactored for Timing) ---
  useEffect(() => {
    let scanner = null;

    if (isScannerOpen) {
      const timer = setTimeout(() => {
        // Use Html5Qrcode instead of Html5QrcodeScanner for more control if needed,
        // but let's stick to Scanner and optimize the config:
        scanner = new Html5QrcodeScanner("reader", {
          fps: 20, // Increase FPS for faster recognition
          qrbox: (viewfinderWidth, viewfinderHeight) => {
            // Make the box responsive: 70% of the smallest dimension
            const minEdge = Math.min(viewfinderWidth, viewfinderHeight);
            const fontSize = Math.floor(minEdge * 0.7);
            return { width: fontSize, height: fontSize };
          },
          aspectRatio: 1.0,
          showTorchButtonIfSupported: true,
        });

        scanner.render(
          (decodedText) => {
            console.log("Scanned Data:", decodedText); // Debugging
            handleVerifyDirect(decodedText.trim()); // Trim whitespace
            setIsScannerOpen(false);
            scanner.clear();
          },
          (err) => {
            // Logic to handle scan failures (optional)
          },
        );
      }, 300);

      return () => {
        clearTimeout(timer);
        if (scanner) {
          scanner
            .clear()
            .catch((e) => console.error("Scanner clear failed", e));
        }
      };
    }
  }, [isScannerOpen]);

  // --- 2. Verification Handlers ---
  const handleVerifyDirect = (val) => {
    const found = certificates.find(
      (c) => c.id.toLowerCase() === val.toLowerCase() || c.token === val,
    );
    setVerificationResult(found || "not_found");
  };

  const handleIssue = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newToken = Array.from(
      window.crypto.getRandomValues(new Uint8Array(16)),
    )
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");

    const newCert = {
      id: `CFC-2026-${Math.floor(100 + Math.random() * 899)}`,
      recipient: formData.get("recipient"),
      event: formData.get("event"),
      token: newToken,
      issuedAt: new Date().toISOString().split("T")[0],
    };

    setCertificates([newCert, ...certificates]);
    setIsModalOpen(false);
  };

  // --- 3. QR Download Logic (SVG to PNG) ---
  const downloadQR = (certId, recipientName) => {
    const svg = document.getElementById(`qr-svg-${certId}`);
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    const svgBlob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      canvas.width = 1024;
      canvas.height = 1024;
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, 1024, 1024);
      const link = document.createElement("a");
      link.download = `QR_${recipientName.replace(/\s+/g, "_")}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <div className="min-h-screen bg-[#fafaf9] p-4 md:p-12 font-sans text-slate-900">
      {/* Header */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tighter italic text-emerald-900">
            TrustForge
          </h1>
          <p className="text-[10px] font-bold text-emerald-600/60 uppercase tracking-[0.4em]">
            Official Credential Registry
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase shadow-xl transition-all flex items-center gap-2 active:scale-95"
        >
          <FaPlus /> Issue New Certificate
        </button>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Verification Column */}
        <div className="space-y-6">
          <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex justify-between items-center mb-6">
                <FaFingerprint className="text-emerald-500 text-3xl animate-pulse" />
                <button
                  onClick={() => setIsScannerOpen(true)}
                  className="bg-emerald-500 text-white p-4 rounded-2xl hover:bg-emerald-400 transition-all shadow-lg active:scale-90"
                >
                  <FaCamera size={20} />
                </button>
              </div>
              <h2 className="text-2xl font-black tracking-tight mb-2">
                Audit Portal
              </h2>
              <p className="text-slate-400 text-xs font-medium mb-8">
                Scan QR or enter manual hash for instant verification.
              </p>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Token Hash..."
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-xl outline-none focus:border-emerald-500 text-xs font-mono"
                  value={searchID}
                  onChange={(e) => setSearchID(e.target.value)}
                />
                <button
                  onClick={() => handleVerifyDirect(searchID)}
                  className="bg-emerald-500 px-6 rounded-xl font-black text-xs uppercase hover:bg-emerald-400"
                >
                  Find
                </button>
              </div>
            </div>
          </div>

          {/* Verification Result Display */}
          {verificationResult && (
            <div
              className={`p-8 rounded-[2.5rem] border-2 animate-in slide-in-from-top-4 ${
                verificationResult === "not_found"
                  ? "bg-red-50 border-red-100"
                  : "bg-white border-emerald-500 shadow-xl"
              }`}
            >
              {verificationResult === "not_found" ? (
                <div className="text-center text-red-600 font-bold text-sm">
                  Record Not Found
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <FaCheckCircle className="text-emerald-500 text-4xl mx-auto" />
                  <div>
                    <h3 className="text-xl font-black">
                      {verificationResult.recipient}
                    </h3>
                    <p className="text-xs text-slate-400 font-bold uppercase">
                      {verificationResult.event}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-50 font-mono text-[9px] text-slate-300 break-all">
                    AUTH_TOKEN: {verificationResult.token}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Registry Table */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden h-fit">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              Digital Ledger
            </span>
            <FaShieldAlt className="text-emerald-500/20" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-black uppercase text-slate-400 border-b">
                  <th className="px-8 py-6">ID / QR</th>
                  <th className="px-8 py-6">Recipient</th>
                  <th>Token</th>
                  <th className="px-8 py-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {certificates.map((cert) => (
                  <tr
                    key={cert.id}
                    className="group hover:bg-emerald-50/30 transition-all"
                  >
                    <td className="px-8 py-8">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-white border rounded-lg">
                          <QRCode
                            id={`qr-svg-${cert.id}`}
                            value={cert.token}
                            size={32}
                          />
                        </div>
                        <span className="font-mono text-[10px] font-black text-blue-600">
                          {cert.id}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-8">
                      <p className="font-black text-slate-800">
                        {cert.recipient}
                      </p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">
                        {cert.event}
                      </p>
                    </td>
                    <td className="text-[10px] font-bold text-slate-400 ">
                      <p>{cert.token}</p>
                    </td>
                    <td className="px-8 py-8 text-right">
                      <button
                        onClick={() => downloadQR(cert.id, cert.recipient)}
                        className="p-4 bg-slate-100 text-slate-400 rounded-2xl hover:bg-emerald-600 hover:text-white transition-all active:scale-90"
                      >
                        <FaDownload size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* --- Scanner Modal --- */}
      {isScannerOpen && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-xl z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] w-full max-w-lg p-8 relative overflow-hidden">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black italic">Live Scanner</h3>
              <button
                onClick={() => setIsScannerOpen(false)}
                className="text-slate-400 hover:text-red-500 transition-colors"
              >
                <FaTimes size={24} />
              </button>
            </div>
            <div
              id="reader"
              className="overflow-hidden rounded-2xl border-4 border-emerald-500 shadow-inner"
            ></div>
            <p className="text-center mt-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Center the certificate QR code in the frame
            </p>
          </div>
        </div>
      )}

      {/* --- Issue Certificate Modal --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] w-full max-w-md p-10 shadow-2xl animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-black tracking-tighter italic">
                Mint Credential
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-300 hover:text-red-500"
              >
                <FaTimes size={20} />
              </button>
            </div>
            <form onSubmit={handleIssue} className="space-y-6">
              <div>
                <label className="text-[10px] font-black uppercase text-slate-400 ml-1">
                  Recipient Name
                </label>
                <input
                  name="recipient"
                  required
                  placeholder="John Doe"
                  className="w-full p-5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 font-bold"
                />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-slate-400 ml-1">
                  Event/Program
                </label>
                <input
                  name="event"
                  required
                  placeholder="Web 3.0 Workshop"
                  className="w-full p-5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 font-bold"
                />
              </div>
              <button
                type="submit"
                className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-emerald-700 transition-all"
              >
                Finalize & Register
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Certificate;
