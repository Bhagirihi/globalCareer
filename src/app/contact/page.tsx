"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  useEffect(() => {
    AOS.init({ once: true, duration: 800 });
  }, []);

  return (
    <main className="min-h-screen bg-white text-gray-900 px-6  flex items-center justify-center">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <section className="text-center mb-6">
          <h1
            data-aos="fade-down"
            className="text-4xl md:text-5xl font-bold text-indigo-700"
          >
            Contact Us
          </h1>
        </section>

        {/* Contact Form + Info Section */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-12">
          {/* Contact Form */}
          <form
            data-aos="fade-right"
            className="bg-gray-50 rounded-xl shadow-md p-8 space-y-6 border border-gray-200"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-md bg-white border border-gray-300 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-md bg-white border border-gray-300 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Number
              </label>
              <input
                type="tel"
                placeholder="91xxxxxxxxxx"
                className="w-full px-4 py-3 rounded-md bg-white border border-gray-300 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="Type your message here..."
                className="w-full px-4 py-3 rounded-md bg-white border border-gray-300 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-md transition"
            >
              Send Message
            </button>
          </form>

          {/* Contact Details */}
          <div
            data-aos="fade-left"
            className="bg-gray-50 rounded-xl shadow-md p-8 space-y-8 border border-gray-200"
          >
            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="text-gray-600 mt-4 max-w-2xl mx-auto"
            >
              Have a question, suggestion, or opportunity? Reach out and we'll
              get back to you as soon as possible.
            </p>

            <div className="border-b border-gray-200 pb-4">
              <div className="flex items-start space-x-4">
                <Mail className="text-indigo-500 mt-1" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">Email</h4>
                  <p className="text-gray-600">support@AbroadCareers.com</p>
                </div>
              </div>
            </div>

            <div className="border-b border-gray-200 pb-4">
              <div className="flex items-start space-x-4">
                <Phone className="text-pink-500 mt-1" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">Phone</h4>
                  <p className="text-gray-600">+91 98765 43210</p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start space-x-4">
                <MapPin className="text-green-500 mt-1" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">
                    Address
                  </h4>
                  <p className="text-gray-600">Ahmedabad, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
