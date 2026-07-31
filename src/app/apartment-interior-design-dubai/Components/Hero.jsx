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
        subject: "Kitchen Renovation Dubai Enquiry",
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
    <div className="relative w-full h-auto md:h-[500px] lg:h-[550px] overflow-hidden bg-[#0A0A0A]">
      <Image
        src="/images/gp-5.png"
        alt="Villa interior design and Renovation Dubai"
        width={1920}
        height={1080}
        priority
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-[#0A0A0A]/75" />

      <div className="relative z-20 mt-10 flex flex-col lg:flex-row items-center justify-between w-full h-full px-4 md:px-10 lg:px-20 py-10 gap-8">
        <div className="text-[#F3F1EC] max-w-xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif leading-tight text-white">
  Apartment Interior Design{" "}
  <span className="text-[#B89D6A]">Dubai</span>
</h1>

<p className="text-xs md:text-sm font-play mt-4 mb-6 text-[#C8B9A7]">
  Transform your apartment with Casa Kraft Interiors. We offer luxury apartment interior design, renovation, fit-out, custom furniture and space planning services across Dubai and the UAE.</p>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-[#B89D6A] text-[#0A0A0A] px-5 py-3 text-xs md:text-sm font-semibold uppercase rounded-sm hover:bg-[#EADCC0] hover:text-[#0A0A0A] transition duration-300"
          >
            Request a Call Back →
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-sm mt-10 bg-[#121411]/95 border border-[#3B382B] shadow-2xl p-4 md:p-10 rounded-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] uppercase tracking-wider font-medium text-[#C8B9A7]">First Name</label>

              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                placeholder="First Name"
                className="w-full mt-1 p-2 text-xs bg-[#1A1C18] text-[#F3F1EC] rounded-sm outline-none border border-[#3B382B] focus:border-[#B89D6A] placeholder:text-[#C8B9A7]/30 transition"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-wider font-medium text-[#C8B9A7]">Last Name</label>

              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                className="w-full mt-1 p-2 text-xs bg-[#1A1C18] text-[#F3F1EC] rounded-sm outline-none border border-[#3B382B] focus:border-[#B89D6A] placeholder:text-[#C8B9A7]/30 transition"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-wider font-medium text-[#C8B9A7]">Email</label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Email"
                className="w-full mt-1 p-2 text-xs bg-[#1A1C18] text-[#F3F1EC] rounded-sm outline-none border border-[#3B382B] focus:border-[#B89D6A] placeholder:text-[#C8B9A7]/30 transition"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-wider font-medium text-[#C8B9A7]">Phone</label>

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Phone"
                className="w-full mt-1 p-2 text-xs bg-[#1A1C18] text-[#F3F1EC] rounded-sm outline-none border border-[#3B382B] focus:border-[#B89D6A] placeholder:text-[#C8B9A7]/30 transition"
              />
            </div>
          </div>

          <div className="mt-3">
            <label className="text-[10px] uppercase tracking-wider font-medium text-[#C8B9A7]">Description</label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              placeholder="Write your message..."
              className="w-full mt-1 p-2 text-xs bg-[#1A1C18] text-[#F3F1EC] rounded-sm outline-none border border-[#3B382B] focus:border-[#B89D6A] placeholder:text-[#C8B9A7]/30 transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-[#3B382B] hover:bg-[#B89D6A] text-[#EADCC0] hover:text-[#0A0A0A] border border-[#B89D6A]/30 py-3 rounded-sm font-semibold text-xs uppercase tracking-widest transition duration-300 disabled:opacity-70"
          >
            {loading ? "Sending..." : "Get Started"}
          </button>

          {status && (
            <p
              className={`mt-4 text-center text-xs ${
                status.includes("success")
                  ? "text-[#B89D6A]"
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