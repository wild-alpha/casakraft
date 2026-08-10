"use client";

import React, { useId, useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";

const faqs = [
  {
    question: "What services does Casa Kraft provide in Dubai?",
    answer:
      "Casa Kraft provides interior design and renovation as one service: space planning, 3D concepts, and furniture selection, plus fit-out, structural and MEP work, painting, ceilings, and flooring.",
  },
  {
    question: "Who is the best interior design company in Dubai?",
    answer:
      "There is no single absolute best interior design company, but a company that handles both interior design and renovation, has clear pricing, and has experience in getting approvals by Dubai Municipality and Dubai Civil Defence. Casa Kraft covers all three and has a showroom located on Sheikh Zayed Service Road, and does projects in Palm Jumeirah, Downtown Dubai, Business Bay, and Dubai at large.",
  },
  {
    question: "What's the difference between interior design and renovation?",
    answer:
      "Interior design consists of concepts, space planning, 3D rendering, and furniture – the look and layout of a space. Renovation involves the actual physical work – structure, MEP services (electrical, plumbing, air conditioning), flooring, and fit-out. Most people living in Dubai need both these services, and Casa Kraft provides them both together.",
  },
  {
    question: "Does Casa Kraft handle interior design and renovation as one project?",
    answer:
      "Yes. Design and renovation sit under one roof — the same team carries a project from initial concept through 3D visualization, approvals, fit-out, and handover. This avoids the handoff gap between a design studio and a separate construction contractor, which is usually where timelines and budgets slip on split projects.",
  },
  {
    question: "Do you handle government approvals in Dubai?",
    answer:
      "Yes. Renovation and fit-out work in Dubai typically needs Dubai Municipality approval, and Dubai Civil Defence sign-off for certain works. Casa Kraft manages this as part of the project rather than leaving it to the homeowner. Approval timelines vary by building and scope, and get confirmed during the initial consultation.",
  },
  {
    question: "How long does an interior design or renovation project take in Dubai?",
    answer:
      "Timelines depend on scope: a single-room refresh moves much faster than a full villa renovation involving structural or MEP work. Casa Kraft sets a confirmed timeline during the initial consultation, once the property and scope of work are assessed — so there's a fixed schedule before work begins rather than an open-ended estimate.",
  },
  {
    // Range below mirrors the cost table already published on this page.
    // TODO: confirm both come from the project archive before this indexes —
    // the FAQ answer and the table must never disagree.
    question: "How much does interior design or renovation cost in Dubai?",
    answer:
      "Interior design and renovation in Dubai typically runs AED 150 to 800 per sq ft, depending on scope and finish level. Apartment design and finishes start around AED 150 per sq ft; a full villa design-and-build runs AED 500 to 800 per sq ft; office fit-out sits at AED 200 to 350 per sq ft. Casa Kraft issues a project-specific written estimate after the consultation and site assessment, rather than a flat rate that doesn't reflect the actual property.",
  },
  {
    question: "Can I get a free consultation?",
    answer:
      "Yes. Casa Kraft offers a free initial consultation by phone, WhatsApp, or in person at the Sheikh Zayed Service Road showroom, to discuss the property, scope, and rough budget before any commitment. Reach out on WhatsApp at +971 58 602 3677, or call +971 4 420 8855, to book one.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  // Once the WebPage node exists in app/page.js, add:
  //   "@id": "https://casakraftinteriors.ae/#faq",
  //   isPartOf: { "@id": "https://casakraftinteriors.ae/#webpage" },
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

const services = [
  "Interior Design",
  "Renovation",
  "Fit-Out",
  "Custom Furniture and Joinery",
  "Other",
];

function SectionDivider() {
  return <div aria-hidden="true" className="mt-4 h-[2px] w-20 bg-[#743e38]" />;
}

function FAQItem({ item, isOpen, onClick, index }) {
  const uid = useId();
  const buttonId = `faq-trigger-${uid}-${index}`;
  const panelId = `faq-panel-${uid}-${index}`;

  return (
    <article
      className={`border transition-colors duration-300 ${
        isOpen
          ? "border-[#743e38] bg-[#232323]"
          : "border-white/10 bg-[#232323] hover:border-[#743e38]"
      }`}
    >
      {/*
        The heading wraps the button, not the other way round.
        <button> only accepts phrasing content, so an <h3> inside it was
        invalid HTML — and it removed the question from the outline.
      */}
      <h3 className="m-0">
        <button
          type="button"
          id={buttonId}
          onClick={onClick}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="group flex min-h-[62px] w-full items-center justify-between gap-5 px-5 py-4 text-left font-play text-[14px] font-medium leading-6 text-white sm:px-6 sm:text-[15px]"
        >
          <span>{item.question}</span>

          <span
            aria-hidden="true"
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
              isOpen
                ? "border-[#743e38] bg-[#743e38] text-white"
                : "border-white/25 text-white group-hover:border-[#743e38]"
            }`}
          >
            {isOpen ? (
              <Minus size={14} strokeWidth={1.5} />
            ) : (
              <Plus size={14} strokeWidth={1.5} />
            )}
          </span>
        </button>
      </h3>

      {/*
        Answer is ALWAYS in the DOM — collapsed with CSS grid rows, never
        unmounted. Google permits accordion-hidden content; it does not index
        content that only exists after a click. Verify with View Source:
        all eight answers must appear in the raw server response.
      */}
      <div
        id={panelId}
        aria-labelledby={buttonId}
        className="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="border-t border-white/10 px-5 py-5 sm:px-6">
            <p className="max-w-[760px] font-play text-[13px] leading-6 text-white/70 sm:text-[14px]">
              {item.answer}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ContactFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // { ok: boolean, message: string }

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setStatus(null);

    try {
      const payload = {
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        subject: `Contact Form Enquiry - ${
          formData.service || "General Enquiry"
        }`,
        message:
          `Service: ${formData.service || "Not selected"}\n` +
          `Company: ${formData.company || "Not provided"}\n\n` +
          `Message:\n${formData.message || "No message provided"}`,
      };

      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.ok) {
        setStatus({ ok: true, message: "Message sent successfully." });

        setFormData({
          fullName: "",
          company: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        });
      } else {
        setStatus({
          ok: false,
          message: data.error || "Failed to send message.",
        });
      }
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus({
        ok: false,
        message: "Failed to send message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClasses =
    "h-12 w-full border border-white/15 bg-[#232323] px-4 font-play text-[13px] text-white outline-none transition-colors placeholder:text-white/40 focus:border-[#743e38]";

  // Visually hidden but announced by screen readers. Placeholders alone fail
  // WCAG 1.3.1 / 3.3.2 — they disappear on focus and aren't reliably announced.
  const labelClasses = "sr-only";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <section className="relative overflow-hidden bg-[#171717] text-white">
        {/* CONTACT FORM AND MAP */}
        <div className="mx-auto grid w-full max-w-[1400px] gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:px-14 lg:py-16">
          {/* CONTACT FORM */}
          <div className="flex items-center">
            <div className="w-full max-w-[540px]">
              <p className="mb-3 font-play text-[11px] font-medium uppercase tracking-[0.22em] text-[#743e38] sm:text-xs">
                Get in Touch
              </p>

              <h2 className="font-play text-[26px] font-semibold leading-[1.2] tracking-[0.01em] text-white sm:text-[31px] lg:text-[34px]">
                Let&apos;s Bring Your Vision to Life
              </h2>

              <SectionDivider />

              <p className="mt-5 max-w-[440px] font-play text-[14px] leading-6 text-white/70 sm:text-[15px]">
                Fill out the form and our team will contact you shortly to
                discuss your interior design or renovation project.
              </p>

              <form onSubmit={handleSubmit} className="mt-7">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-full-name" className={labelClasses}>
                      Full name
                    </label>
                    <input
                      id="contact-full-name"
                      type="text"
                      name="fullName"
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      placeholder="Full Name"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-company" className={labelClasses}>
                      Company (optional)
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      name="company"
                      autoComplete="organization"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Company"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className={labelClasses}>
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      inputMode="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Email Address"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className={labelClasses}>
                      Phone number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      inputMode="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="Phone Number"
                      className={inputClasses}
                    />
                  </div>
                </div>

                <label htmlFor="contact-service" className={labelClasses}>
                  Service required
                </label>
                <select
                  id="contact-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className={`mt-3 h-12 w-full appearance-none border border-white/15 bg-[#232323] px-4 font-play text-[13px] outline-none transition-colors focus:border-[#743e38] ${
                    formData.service ? "text-white" : "text-white/60"
                  }`}
                >
                  <option value="" disabled>
                    Select Service
                  </option>

                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service === "Custom Furniture and Joinery"
                        ? "Custom Furniture & Joinery"
                        : service}
                    </option>
                  ))}
                </select>

                <label htmlFor="contact-message" className={labelClasses}>
                  Your message (optional)
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows={4}
                  className="mt-3 w-full resize-none border border-white/15 bg-[#232323] px-4 py-3 font-play text-[13px] text-white outline-none transition-colors placeholder:text-white/40 focus:border-[#743e38]"
                />

                <button
                  type="submit"
                  disabled={loading}
                  aria-describedby="contact-form-status"
                  className="group mt-3 flex min-h-[48px] w-full items-center justify-center gap-4 border border-[#743e38] bg-transparent px-6 font-play text-[12px] font-medium uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-[#743e38] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>{loading ? "Sending..." : "Send Message"}</span>

                  <ArrowRight
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>

                {/* Live region is always present so submit results are announced. */}
                <p
                  id="contact-form-status"
                  role="status"
                  aria-live="polite"
                  className={`mt-3 min-h-[18px] text-center font-play text-[12px] ${
                    status && !status.ok ? "text-[#e29a90]" : "text-white/70"
                  }`}
                >
                  {status ? status.message : ""}
                </p>
              </form>
            </div>
          </div>

          {/* MAP */}
          <div className="relative min-h-[360px] overflow-hidden bg-[#232323] sm:min-h-[440px] lg:min-h-[520px]">
            {/*
              Display label in the !2s parameter now matches the current GBP name.
              It previously carried the old keyword-stuffed listing name.
              Confirm this still renders the correct pin after deploy — if the
              embed breaks, regenerate it from Google Maps > Share > Embed a map.
            */}
            <iframe
              title="Casa Kraft Interiors location in Al Quoz, Dubai"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3611.193365041701!2d55.232408974836254!3d25.162947933088116!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f694369e42fff%3A0x7d088a84ce75732a!2sCasa%20Kraft%20Interiors!5e0!3m2!1sen!2s!4v1779581674188!5m2!1sen!2s"
              className="h-full min-h-[360px] w-full border-0 sm:min-h-[440px] lg:min-h-[520px]"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* SEPARATOR */}
        <div aria-hidden="true" className="h-px w-full bg-white/10" />

        {/* FAQ SECTION */}
        <div className="mx-auto grid w-full max-w-[1400px] gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14 lg:px-14 lg:py-16">
          {/* FAQ INTRODUCTION */}
          <div>
            <div className="lg:sticky lg:top-32">
              <p className="mb-3 font-play text-[11px] font-medium uppercase tracking-[0.22em] text-[#743e38] sm:text-xs">
                FAQs
              </p>

              <h2 className="max-w-[480px] font-play text-[26px] font-semibold leading-[1.2] tracking-[0.01em] text-white sm:text-[31px] lg:text-[34px]">
                Frequently Asked Questions
              </h2>

              <SectionDivider />

              <p className="mt-6 max-w-[430px] font-play text-[14px] leading-7 text-white/70 sm:text-[15px]">
                Find clear answers to common questions about our interior
                design, renovation, fit-out and project management services in
                Dubai.
              </p>

              <p className="mt-4 max-w-[430px] font-play text-[13px] leading-6 text-white/45">
                Contact our team for questions specific to your property,
                requirements or budget.
              </p>
            </div>
          </div>

          {/* FAQ ITEMS */}
          <div className="space-y-3">
            {faqs.map((item, index) => (
              <FAQItem
                key={item.question}
                item={item}
                index={index}
                isOpen={openIndex === index}
                onClick={() =>
                  setOpenIndex((current) => (current === index ? null : index))
                }
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}