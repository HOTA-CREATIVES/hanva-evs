import { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { TbArrowUpRight } from "react-icons/tb";
import { createInquiry } from "../services/cmsService";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.service) return;

    await createInquiry(formData);

    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", service: "", message: "" });
  };

  return (
    <div>
      <div className="relative bg-[url('/image/about.jpg')] bg-center bg-cover min-h-[300px] lg:min-h-[380px] flex items-center">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" />
        <div className="container relative z-10 py-16 text-center lg:text-left">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-orion-orange block mb-2">
            CONSULTATION &amp; INQUIRY
          </span>
          <h1 className="text-4xl lg:text-6xl font-bold tracking-widest text-white">
            CONTACT US
          </h1>
        </div>
      </div>

      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Office Information */}
          <div className="lg:col-span-5 bg-zinc-50 border border-zinc-200 rounded-2xl p-8 lg:p-10 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-orion-orange block mb-2">
                OFFICE &amp; STUDIO
              </span>
              <h2 className="text-2xl font-bold text-zinc-900 mb-4">
                Haanav Eviors Concierge
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed mb-8">
                Visit or call our design office for personal walk-throughs, floor plan assessments, and wedding date reservations.
              </p>

              <div className="space-y-6 text-sm text-zinc-700">
                <div className="flex items-start gap-4">
                  <FaMapMarkerAlt className="text-orion-orange text-lg shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-zinc-900">Address</h3>
                    <p className="text-zinc-600 text-xs mt-0.5">Bhimavaram, Andhra Pradesh, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaPhoneAlt className="text-orion-orange text-lg shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-zinc-900">Phone</h3>
                    <a href="tel:8179114167" className="text-zinc-600 hover:text-orion-orange text-xs mt-0.5 block">
                      +91 81791 14167
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaEnvelope className="text-orion-orange text-lg shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-zinc-900">Email</h3>
                    <a href="mailto:haanaveviors@gmail.com" className="text-zinc-600 hover:text-orion-orange text-xs mt-0.5 block">
                      haanaveviors@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-zinc-200">
              <a
                href="https://wa.me/918179114167?text=Hello%20Haanav%20Eviors%20Team%2C%20I%20would%20like%20to%20inquire%20about..."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold tracking-wider uppercase rounded-full shadow transition-all hover:scale-105"
              >
                <FaWhatsapp className="text-green-400 text-base" /> WhatsApp Concierge
              </a>
            </div>
          </div>

          {/* Right: Submission Form */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-8 lg:p-10 shadow-lg">
            <h2 className="text-2xl font-bold text-zinc-900 mb-2">Send an Inquiry</h2>
            <p className="text-xs text-zinc-500 mb-8">
              Fill in your contact and project details and we will get back to you within 24 business hours.
            </p>

            {submitted && (
              <div className="p-4 bg-green-50 border border-green-300 text-green-800 text-xs rounded-lg mb-6">
                Thank you! Your message has been received. Our team will contact you shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-zinc-700 mb-2">
                  Client Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className="w-full px-4 py-3 bg-zinc-50 border border-zinc-300 rounded-lg text-xs focus:outline-none focus:border-orion-orange"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-zinc-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@domain.com"
                    required
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-300 rounded-lg text-xs focus:outline-none focus:border-orion-orange"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-zinc-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-300 rounded-lg text-xs focus:outline-none focus:border-orion-orange"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-zinc-700 mb-2">
                  Service Domain *
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-zinc-50 border border-zinc-300 rounded-lg text-xs focus:outline-none focus:border-orion-orange"
                >
                  <option value="" disabled>Select a domain</option>
                  <option value="Residential Interiors">Residential Interiors</option>
                  <option value="Commercial Interiors">Commercial Interiors</option>
                  <option value="Bespoke Weddings">Bespoke Weddings</option>
                  <option value="Corporate Events">Corporate Events</option>
                  <option value="Renovation Projects">Renovation Projects</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-zinc-700 mb-2">
                  Project Details / Requirements
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us about the project dimensions, location, and dates..."
                  className="w-full px-4 py-3 bg-zinc-50 border border-zinc-300 rounded-lg text-xs focus:outline-none focus:border-orion-orange"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 text-xs font-bold tracking-wider uppercase text-white rounded-full bg-zinc-950 hover:bg-zinc-800 transition-all shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                Submit Consultation Request <TbArrowUpRight className="text-lg" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
