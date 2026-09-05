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
  const [isError, setIsError] = useState(false);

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
    setIsError(false);

    try {
      const payload = {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        phone: formData.phone,
        subject:
          "Atlantis The Royal Residences Apartment Interior Design Enquiry",
        message: formData.description,
      };

      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.ok) {
        setStatus("Message sent successfully.");
        setIsError(false);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          description: "",
        });
      } else {
        setStatus(data.error || "Failed to send message.");
        setIsError(true);
      }
    } catch (error) {
      console.error("Form submit error:", error);
      setStatus("Failed to send message. Please try again.");
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full mt-1 p-2 text-xs bg-[#1C1C1C] text-[#F3F1EC] rounded-sm outline-none border border-[#2E2E2E] focus:border-[#743e38] placeholder:text-[#CFCFCF]/30 transition";
  const labelClass =
    "text-[10px] uppercase tracking-wider font-medium text-[#CFCFCF]";

  return (
    <div className="relative w-full h-auto md:h-[500px] lg:h-[550px] overflow-hidden bg-[#111111]">
      {/* sizes added — this is a full-bleed hero, so 100vw at every
          breakpoint. Without it Next cannot pick a smaller source and
          mobile downloads the desktop file.                          */}
      <Image
        src="/images/atlantis-the-royal-apartment-interior-design-dubai.webp"
        alt="Luxury apartment interior design in Atlantis The Royal Residences, Dubai"
        width={1920}
        height={1080}
        sizes="100vw"
        priority
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-20 mt-[0.5in] flex flex-col lg:flex-row items-center justify-between w-full h-full px-4 md:px-10 lg:px-20 py-10 gap-8">
        <div className="text-[#F3F1EC] max-w-xl">
          {/* WAS: "Apartment Interior Design at Atlantis The Royal"
              Missing "Residences", so it chased hotel-booking SERPs
              and disagreed with the metadata title.                 */}
          <h1 className="font-play text-[38px] font-normal leading-[1.12] tracking-[-0.02em] text-white sm:text-[44px] lg:text-[46px]">
            Apartment Interior Design at Atlantis The Royal Residences
          </h1>

          <p className="mt-3 max-w-[550px] font-play text-[16px] font-normal leading-[1.45] text-white/95 sm:text-[18px] lg:text-[19px]">
            Casa Kraft Interiors delivers bespoke apartment interior design in
            Atlantis The Royal Residences, with custom joinery, 3D planning,
            premium finishes and building approvals handled in-house.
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

        {/* Every label now has htmlFor paired to an input id.
            Screen readers previously could not associate them.     */}
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-sm mt-[0.5in] bg-[#181818]/95 backdrop-blur-lg border border-[#2E2E2E] shadow-2xl p-4 md:p-10 rounded-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label htmlFor="firstName" className={labelClass}>
                First Name
              </label>
              <input
                id="firstName"
                type="text"
                name="firstName"
                autoComplete="given-name"
                value={formData.firstName}
                onChange={handleChange}
                required
                placeholder="First Name"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="lastName" className={labelClass}>
                Last Name
              </label>
              <input
                id="lastName"
                type="text"
                name="lastName"
                autoComplete="family-name"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Email"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone
              </label>
              {/* type="tel" gives mobile users a numeric keypad.
                  It was type="text".                              */}
              <input
                id="phone"
                type="tel"
                name="phone"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Phone"
                className={inputClass}
              />
            </div>
          </div>

          <div className="mt-3">
            <label htmlFor="description" className={labelClass}>
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              placeholder="Tell us about your Atlantis The Royal Residences apartment project..."
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-transparent hover:bg-[#4e2825] text-white border-2 border-[#2E2E2E] hover:border-[#743e38] py-3 rounded-sm font-semibold text-xs uppercase tracking-widest transition duration-300 disabled:opacity-70 cursor-pointer"
          >
            {loading ? "Sending..." : "Get Started"}
          </button>

          {/* Was string-matching on "success" to decide the colour,
              which breaks the moment the message wording changes.
              Now driven by an explicit flag.                       */}
          {status && (
            <p
              role="status"
              aria-live="polite"
              className={`mt-4 text-center text-xs ${
                isError ? "text-red-400" : "text-[#743e38]"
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