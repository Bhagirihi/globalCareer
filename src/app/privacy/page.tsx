"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function PrivacyPolicyPage() {
  useEffect(() => {
    AOS.init({ once: true, duration: 800 });
  }, []);

  return (
    <main className="min-h-screen bg-white text-gray-800 px-6 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <h1
          className="text-4xl font-bold mb-6 text-center text-indigo-700"
          data-aos="fade-down"
        >
          Privacy Policy
        </h1>

        {/* Last Updated */}
        <p
          className="text-gray-500 text-sm text-center mb-12"
          data-aos="fade-up"
        >
          Last updated: August 4, 2025
        </p>

        {/* Policy Sections */}
        <section className="space-y-10 text-sm leading-relaxed">
          <div data-aos="fade-up">
            <h2 className="text-xl font-semibold text-indigo-600 mb-2">
              1. Introduction
            </h2>
            <p>
              AbroadCareers ("we", "our", or "us") is committed to protecting
              your privacy. This Privacy Policy explains how we collect, use,
              disclose, and safeguard your information when you visit our
              website or use our services.
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="100">
            <h2 className="text-xl font-semibold text-indigo-600 mb-2">
              2. Information We Collect
            </h2>
            <p>
              We may collect personal information such as your name, email,
              phone number, resume data, IP address, location data, and browser
              metadata. We only collect what is necessary to operate and improve
              our services.
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="200">
            <h2 className="text-xl font-semibold text-indigo-600 mb-2">
              3. How We Use Your Information
            </h2>
            <ul className="list-disc ml-6 space-y-1 text-gray-700">
              <li>To provide and manage job listings and applications</li>
              <li>To communicate with you regarding services</li>
              <li>To send promotional and notification emails</li>
              <li>To improve the user experience and platform functionality</li>
            </ul>
          </div>

          <div data-aos="fade-up" data-aos-delay="300">
            <h2 className="text-xl font-semibold text-indigo-600 mb-2">
              4. Sharing Your Information
            </h2>
            <p>
              We do not sell or rent your personal data. We may share your
              information with trusted third parties like analytics providers,
              payment processors, or hiring companies — only when necessary.
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="400">
            <h2 className="text-xl font-semibold text-indigo-600 mb-2">
              5. Your Rights
            </h2>
            <p>
              You have the right to access, correct, or delete your personal
              data. You may also opt out of receiving promotional emails at any
              time.
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="500">
            <h2 className="text-xl font-semibold text-indigo-600 mb-2">
              6. Security
            </h2>
            <p>
              We use industry-standard security measures to protect your data.
              However, no electronic transmission is ever fully secure, and we
              cannot guarantee absolute safety.
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="600">
            <h2 className="text-xl font-semibold text-indigo-600 mb-2">
              7. Changes to This Policy
            </h2>
            <p>
              We may update this policy from time to time. Any changes will be
              posted on this page with an updated revision date.
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="700">
            <h2 className="text-xl font-semibold text-indigo-600 mb-2">
              8. Contact Us
            </h2>
            <p>
              If you have any questions or concerns about this Privacy Policy,
              please contact us at:
            </p>
            <p className="mt-2 text-indigo-600 font-medium">
              support@AbroadCareers.com
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
