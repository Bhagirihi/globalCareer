"use client";

import { useEffect } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie"; // npm install js-cookie

import Button from "@/components/ui/button";
import { Accordion, AccordionItem } from "@/components/ui/accordion";

import { plans } from "@/utils/pricing_data";

import {
  Briefcase,
  Megaphone,
  Paintbrush,
  Code,
  Rocket,
  Headphones,
  HeartPulse,
  CarFront,
} from "lucide-react";

import illustration_jobs from "./assets/images/illustration_jobs.png";
import applicant from "./assets/images/applicant.png";
import { supabase } from "@/lib/supabaseClient";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    getIPLocation();
  }, []);

  async function getIPLocation() {
    try {
      const response = await fetch("https://ipapi.co/json/");
      if (!response.ok)
        throw new Error(`HTTP error! Status: ${response.status}`);
      const data = await response.json();

      const { data: ip_user, error } = await supabase
        .from("ip_locations")
        .upsert(
          [
            {
              ip: data.ip,
              city: data.city,
              region: data.region,
              country: data.country_name,
              postal: data.postal,
              latitude: data.latitude,
              longitude: data.longitude,
              timezone: data.timezone,
              org: data.org,
              currency: data.currency,
              country_calling_code: data.country_calling_code,
              country_code: data.country_code,
              updated_at: new Date(),
            },
          ],
          { onConflict: "ip" }
        )
        .select();

      if (!error && ip_user?.length > 0) {
        Cookies.set("ip_location", JSON.stringify(ip_user[0].id), {
          expires: 7,
        });
      }
    } catch (error) {
      console.error("Error fetching IP location:", error);
    }
  }

  const categories = [
    {
      title: "Accounting / Finance",
      icon: <Briefcase className="w-6 h-6" />,
      count: 2,
    },
    { title: "Marketing", icon: <Megaphone className="w-6 h-6" />, count: 86 },
    { title: "Design", icon: <Paintbrush className="w-6 h-6" />, count: 43 },
    { title: "Development", icon: <Code className="w-6 h-6" />, count: 12 },
    {
      title: "Project Management",
      icon: <Rocket className="w-6 h-6" />,
      count: 2,
    },
    {
      title: "Customer Service",
      icon: <Headphones className="w-6 h-6" />,
      count: 2,
    },
    {
      title: "Health and Care",
      icon: <HeartPulse className="w-6 h-6" />,
      count: 25,
    },
    {
      title: "Automotive Jobs",
      icon: <CarFront className="w-6 h-6" />,
      count: 92,
    },
  ];

  const companies = [
    {
      name: "Figma",
      location: "Dhaka, Bangladesh",
      positions: 40,
      logo: `https://logo.clearbit.com/Figma.com`,
    },
    {
      name: "Udemy",
      location: "London, UK",
      positions: 20,
      logo: `https://logo.clearbit.com/Udemy.com`,
    },
    {
      name: "Stripe",
      location: "Kolkata, India",
      positions: 30,
      logo: `https://logo.clearbit.com/Stripe.com`,
    },
    {
      name: "Dropbox",
      location: "Lahore, Pakistan",
      positions: 33,
      logo: `https://logo.clearbit.com/Dropbox.com`,
    },
  ];

  const faqs = [
    {
      question: "How does the platform work?",
      answer:
        "Our platform connects users with verified services and provides real-time tracking, reviews, and seamless transactions.",
    },
    {
      question: "Is there a free trial available?",
      answer:
        "Yes! We offer a 14-day free trial with access to all premium features. No credit card required.",
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer:
        "Absolutely. You can cancel your plan anytime from your account settings. Your data will remain safe.",
    },
    {
      question: "How can I contact support?",
      answer:
        "You can reach our support team via the live chat on the website or email us at support@example.com.",
    },
  ];

  return (
    <div className="text-gray-800">
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}</style>

      {/* Hero Section */}
      <section className="bg-white py-16 px-4 text-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2" data-aos="fade-right">
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4 text-blue-700">
              Join us & Explore <br /> Thousands of Jobs
            </h1>
            <p className="text-lg mb-6 text-gray-600">
              Find Jobs, Employment & Career Opportunities
            </p>

            <div className="flex flex-col sm:flex-row bg-gray-100 rounded-lg overflow-hidden">
              <div className="flex items-center flex-1 border-b sm:border-b-0 sm:border-r border-gray-300">
                <span className="px-4 text-gray-400">🔍</span>
                <input
                  type="text"
                  placeholder="Job title or company"
                  className="bg-transparent w-full py-3 px-2 text-gray-800 placeholder-gray-400 focus:outline-none"
                />
              </div>
              <div className="flex items-center flex-1 border-b sm:border-b-0 sm:border-r border-gray-300">
                <span className="px-4 text-gray-400">📍</span>
                <input
                  type="text"
                  placeholder="City or postcode"
                  className="bg-transparent w-full py-3 px-2 text-gray-800 placeholder-gray-400 focus:outline-none"
                />
              </div>
              <button className="bg-blue-500 hover:bg-blue-600 transition text-white font-semibold px-6 py-3">
                Find Jobs
              </button>
            </div>

            <p className="text-sm text-gray-600 py-4">
              <span className="font-semibold text-blue-700">
                Popular Searches:
              </span>{" "}
              Designer, Developer, Web, iOS, PHP, Senior, Engineer
            </p>
          </div>
          <div
            className="hidden lg:flex w-full lg:w-1/2 justify-center"
            data-aos="fade-left"
          >
            <Image
              src={illustration_jobs}
              alt="Job Search Illustration"
              className="w-full max-w-md"
            />
          </div>
        </div>
      </section>

      {/* Job Categories */}
      <section className="bg-[#F9FAFB] text-gray-900 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-2 text-blue-600">
            Popular Job Categories
          </h2>
          <p className="text-sm text-gray-500 mb-12">
            2020 jobs live - 293 added today.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.title}
                className="bg-white hover:bg-indigo-50 transition-all duration-300 rounded-lg shadow-md hover:shadow-lg p-6 text-center transform hover:-translate-y-1"
              >
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-blue-100 rounded-full p-4 text-blue-700">
                    {cat.icon}
                  </div>
                </div>
                <h3 className="font-medium text-gray-900 text-base">
                  {cat.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  ({cat.count} Open Position{cat.count > 1 ? "s" : ""})
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-white text-gray-900 py-8 ">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-8 text-blue-600">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              "Create an Account",
              "Receive a Workplan",
              "Track Your Progress",
            ].map((step, i) => (
              <div
                key={step}
                className="bg-blue-50 p-6 rounded-2xl shadow hover:shadow-lg transition-all duration-300"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <div className="text-blue-600 font-bold text-xl mb-2">
                  Step {i + 1}
                </div>
                <h3 className="font-semibold mb-2">{step}</h3>
                <p className="text-sm text-gray-600">
                  Learn what you need to get started on your journey.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Companies (Auto Scroll) */}
      <section className="bg-white text-gray-900 py-16 px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center" data-aos="fade-up">
          <h2 className="text-3xl font-semibold mb-2 text-blue-700">
            Top Companies Registered
          </h2>
          <p className="text-gray-600 mb-10">
            Some of the companies we’ve helped recruit excellent applicants over
            the years.
          </p>
          <div className="relative w-full overflow-hidden">
            <div
              className="flex animate-scroll gap-6"
              style={{ width: `${companies.length * 280}px` }}
            >
              {companies.concat(companies).map((company, i) => (
                <div
                  key={i}
                  className="bg-gradient-to-tr from-purple-50 to-blue-50 rounded-xl p-6 text-center shadow-md w-64 flex-shrink-0"
                >
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="w-14 h-14 mx-auto rounded-full bg-white shadow p-2 mb-4"
                  />
                  <h3 className="font-medium text-lg">{company.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    📍 {company.location}
                  </p>
                  <button className="mt-4 bg-gradient-to-r from-indigo-400 to-blue-600 text-white text-sm px-4 py-2 rounded-lg shadow hover:scale-105 transition">
                    {company.positions} Open Position
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-purple-50 via-white to-blue-50 text-gray-900 py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div data-aos="fade-right">
            <Image
              src={applicant}
              alt="Hire"
              className="w-full rounded-xl shadow-lg"
            />
          </div>
          <div data-aos="fade-left">
            <h2 className="text-3xl font-semibold mb-4 leading-snug text-blue-800">
              Get applications from the world’s best talents.
            </h2>
            <p className="text-gray-600 mb-6">
              Search all the open positions on the web. Get your own
              personalized salary estimate. Read reviews on over 600,000
              companies worldwide.
            </p>
            <ul className="text-gray-700 space-y-3">
              <li>✔ Bring to the table win-win survival</li>
              <li>✔ Capitalize on low hanging fruit to identify</li>
              <li>✔ But I must explain to you how all this</li>
            </ul>
            <Button
              onClick={() => router.push("/jobs")}
              className="mt-6 bg-gradient-to-r from-indigo-400 to-blue-600 px-5 py-2 rounded-lg text-white hover:scale-105 transition"
            >
              Post a Job
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-white text-gray-900 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center" data-aos="fade-up">
          <h2 className="text-3xl font-semibold mb-2 text-blue-700">
            Pricing Packages
          </h2>
          <p className="text-gray-600 mb-10">
            Choose a plan that works for your hiring needs.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <div
                key={plan.title}
                className={`rounded-xl p-6 bg-gradient-to-br from-blue-50 via-white to-indigo-50 shadow-md hover:shadow-lg transition relative ${
                  plan.recommended ? "border-2 border-blue-500" : "border"
                }`}
                data-aos="flip-left"
                data-aos-delay={i * 100}
              >
                {plan.recommended && (
                  <span className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                    Recommended
                  </span>
                )}
                <h3 className="text-lg font-medium mb-2 text-blue-900">
                  {plan.title}
                </h3>
                <p className="text-3xl font-semibold mb-4 text-blue-700">
                  {plan.price}{" "}
                  <span className="text-sm font-normal text-gray-500">
                    / monthly
                  </span>
                </p>
                <ul className="text-left space-y-2 mb-4 text-gray-700">
                  {plan.features.map((f, idx) => (
                    <li key={idx}>✔ {f}</li>
                  ))}
                </ul>
                <Button className="bg-gradient-to-r from-indigo-400 to-blue-600 text-white py-2 px-4 rounded-lg hover:scale-105 transition">
                  Get Started
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center text-blue-700">
            Frequently Asked Questions
          </h2>
          <Accordion>
            {faqs.map((item, index) => (
              <AccordionItem key={index} trigger={item.question}>
                {item.answer}
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
