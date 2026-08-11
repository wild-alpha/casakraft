"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      const payload = {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        phone: formData.phone,
        subject: "Penthouse Interior Design Palm Jumeirah Enquiry",
        message: formData.description,
      };

      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.ok) {
        setStatus("Message sent successfully.");

        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          description: "",
        });
      } else {
        setStatus(data.error || "Failed to send message.");
      }
    } catch (error) {
      console.error("Form submit error:", error);
      setStatus("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full h-auto md:h-[500px] lg:h-[550px] overflow-hidden bg-[#111111]">
      <Image
        src="/images/luxury-penthouse-interior-design-palm-jumeirah-dubai.jpeg"
        alt="Ultra-luxurious penthouse interior design in Palm Jumeirah Dubai featuring double-height glass windows and bespoke modern furniture by Casa Kraft"
        width={1920}
        height={1080}
        priority
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-20 mt-10 flex flex-col lg:flex-row items-center justify-between w-full h-full px-4 md:px-10 lg:px-20 py-10 gap-8">
        <div className="text-[#F3F1EC] max-w-xl">
          <h1 className="font-play text-[38px] font-normal leading-[1.12] tracking-[-0.02em] text-white sm:text-[44px] lg:text-[46px]">
            Penthouse Interior Design Palm Jumeirah
          </h1>

          <p className="mt-3 max-w-[550px] font-play text-[16px] font-normal leading-[1.45] text-white/95 sm:text-[18px] lg:text-[19px]">
           Transform your luxury penthouse with Casa Kraft Interiors. We deliver bespoke penthouse interior design, custom joinery, 3D visualization, and complete turnkey fit-out solutions in Palm Jumeirah, Dubai.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              href="/contact-us"
              className="inline-flex min-h-[41px] min-w-[215px] items-center justify-center border-2 border-white bg-transparent px-5 py-1.5 font-play text-[17px] font-normal text-white transition-all duration-300 hover:bg-white hover:text-black sm:text-[18px]"
            >
              Book Free Consultation →
            </Link>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-sm mt-10 bg-[#181818]/95 backdrop-blur-lg border border-[#2E2E2E] shadow-2xl p-4 md:p-10 rounded-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] uppercase tracking-wider font-medium text-[#CFCFCF]">
                First Name
              </label>

              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                placeholder="First Name"
                className="w-full mt-1 p-2 text-xs bg-[#1C1C1C] text-[#F3F1EC] rounded-sm outline-none border border-[#2E2E2E] focus:border-[#743e38] placeholder:text-[#CFCFCF]/30 transition"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-wider font-medium text-[#CFCFCF]">
                Last Name
              </label>

              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                className="w-full mt-1 p-2 text-xs bg-[#1C1C1C] text-[#F3F1EC] rounded-sm outline-none border border-[#2E2E2E] focus:border-[#743e38] placeholder:text-[#CFCFCF]/30 transition"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-wider font-medium text-[#CFCFCF]">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Email"
                className="w-full mt-1 p-2 text-xs bg-[#1C1C1C] text-[#F3F1EC] rounded-sm outline-none border border-[#2E2E2E] focus:border-[#743e38] placeholder:text-[#CFCFCF]/30 transition"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-wider font-medium text-[#CFCFCF]">
                Phone
              </label>

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Phone"
                className="w-full mt-1 p-2 text-xs bg-[#1C1C1C] text-[#F3F1EC] rounded-sm outline-none border border-[#2E2E2E] focus:border-[#743e38] placeholder:text-[#CFCFCF]/30 transition"
              />
            </div>
          </div>

          <div className="mt-3">
            <label className="text-[10px] uppercase tracking-wider font-medium text-[#CFCFCF]">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              placeholder="Tell us about your penthouse project..."
              className="w-full mt-1 p-2 text-xs bg-[#1C1C1C] text-[#F3F1EC] rounded-sm outline-none border border-[#2E2E2E] focus:border-[#743e38] placeholder:text-[#CFCFCF]/30 transition"
            />
          </div>

          {/* OUTLINED MAROON BUTTON (HOVER PAR MAROON FILL) */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-transparent hover:bg-[#4e2825] text-white border-2 border-[#2E2E2E] hover:border-[#743e38] py-3 rounded-sm font-semibold text-xs uppercase tracking-widest transition duration-300 disabled:opacity-70 cursor-pointer"
          >
            {loading ? "Sending..." : "Get Started"}
          </button>

          {status && (
            <p
              className={`mt-4 text-center text-xs ${
                status.includes("success")
                  ? "text-[#743e38]"
                  : "text-red-400"
              }`}
            >
              {status}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Hero;