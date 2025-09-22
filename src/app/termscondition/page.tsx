"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function TermsAndConditionsPage() {
  useEffect(() => {
    AOS.init({ once: true, duration: 800 });
  }, []);

  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <h1
          className="text-4xl font-bold mb-6 text-white text-center"
          data-aos="fade-down"
        >
          Terms & Conditions
        </h1>
        <p
          className="text-gray-400 text-sm text-center mb-12"
          data-aos="fade-up"
        >
          Last updated: August 4, 2025
        </p>

        <section className="space-y-8 text-gray-300 text-sm leading-relaxed">
          {/* 1. Introduction */}
          <div data-aos="fade-up">
            <h2 className="text-xl font-semibold text-white mb-2">
              1. Introduction
            </h2>
            <p>
              Welcome to AbroadCareers ("we", "our", or "us"). By creating an
              account, subscribing, posting jobs, or using any part of our
              platform, you fully agree to these Terms & Conditions. If you do
              not agree, you must stop using our services immediately.
            </p>
          </div>

          {/* 2. Subscription & Refund Policy */}
          <div data-aos="fade-up" data-aos-delay="100">
            <h2 className="text-xl font-semibold text-white mb-2">
              2. Subscription & Refund Policy
            </h2>
            <p>
              Our premium features operate on a monthly subscription basis with
              upfront payment required before activation.
            </p>
            <p className="mt-2 font-bold text-red-400">
              All payments are strictly non-refundable under any circumstances,
              including but not limited to account suspension, voluntary
              cancellation, non-usage, or dissatisfaction.
            </p>
            <p className="mt-2">
              By subscribing, you agree to this{" "}
              <span className="font-bold">no-refund policy</span> and waive any
              right to dispute or chargeback the payment.
            </p>
          </div>

          {/* 3. Job Listings Visibility */}
          <div data-aos="fade-up" data-aos-delay="200">
            <h2 className="text-xl font-semibold text-white mb-2">
              3. Job Listings Visibility
            </h2>
            <p>
              Jobs posted on AbroadCareers are visible to all users and may be
              indexed by search engines, social media, or third-party websites.
            </p>
            <p className="mt-2 font-bold text-yellow-400">
              By posting a job, you grant us an irrevocable, worldwide license
              to publicly display, share, and promote your listing without
              restriction.
            </p>
            <p>
              We are not responsible for the reuse, republication, or
              distribution of publicly available job listings by third parties.
            </p>
          </div>

          {/* 4. User Responsibilities */}
          <div data-aos="fade-up" data-aos-delay="300">
            <h2 className="text-xl font-semibold text-white mb-2">
              4. User Responsibilities
            </h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>Provide accurate, lawful, and up-to-date information.</li>
              <li>Do not post misleading, fraudulent, or prohibited jobs.</li>
              <li>
                Ensure compliance with all local, state, and international
                hiring laws.
              </li>
              <li>
                Maintain account security; we are not liable for unauthorized
                access due to weak or compromised passwords.
              </li>
            </ul>
          </div>

          {/* 5. Liability Disclaimer */}
          <div data-aos="fade-up" data-aos-delay="400">
            <h2 className="text-xl font-semibold text-white mb-2">
              5. Liability Disclaimer
            </h2>
            <p>
              AbroadCareers acts solely as a platform connecting employers and
              job seekers. We do not verify each listing’s authenticity,
              guarantee employment, or endorse any employer or applicant.
            </p>
            <p className="mt-2 font-bold text-red-400">
              We are not liable for any loss, damage, fraud, misrepresentation,
              or employment disputes arising from interactions through our
              platform.
            </p>
          </div>

          {/* 6. Termination of Service */}
          <div data-aos="fade-up" data-aos-delay="500">
            <h2 className="text-xl font-semibold text-white mb-2">
              6. Termination of Service
            </h2>
            <p>
              We reserve the right to suspend or terminate any account,
              subscription, or job listing without notice if we suspect
              violations of these Terms or illegal activity.
            </p>
            <p className="mt-2 font-bold text-red-400">
              Termination does not entitle you to any refund, partial or full.
            </p>
          </div>

          {/* 7. Changes to These Terms */}
          <div data-aos="fade-up" data-aos-delay="600">
            <h2 className="text-xl font-semibold text-white mb-2">
              7. Changes to These Terms
            </h2>
            <p>
              We may update these Terms & Conditions at any time without prior
              notice. Continued use of the platform constitutes acceptance of
              the updated terms.
            </p>
          </div>

          {/* 8. Governing Law */}
          <div data-aos="fade-up" data-aos-delay="650">
            <h2 className="text-xl font-semibold text-white mb-2">
              8. Governing Law
            </h2>
            <p>
              These Terms & Conditions are governed by and construed in
              accordance with the laws of [Your Country/State], without regard
              to conflict of law principles.
            </p>
          </div>

          {/* 9. Contact Us */}
          <div data-aos="fade-up" data-aos-delay="700">
            <h2 className="text-xl font-semibold text-white mb-2">
              9. Contact Us
            </h2>
            <p>
              If you have any questions about these Terms & Conditions, please
              contact us at:
            </p>
            <p className="mt-2 text-blue-400">support@AbroadCareers.com</p>
          </div>
        </section>
      </div>
    </main>
  );
}
