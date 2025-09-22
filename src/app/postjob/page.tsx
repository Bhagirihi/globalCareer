"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import applicant from "../assets/images/applicant.png";
import AOS from "aos";
import "aos/dist/aos.css";
import JobsGrid from "@/components/ui/JobsGrid";

export default function Home() {
  const initialJobState = {
    title: "",
    company: "",
    location: "",
    min_salary: "",
    max_salary: "",
    description: "",
    tags: [],
    type: "",
    visa_sponsorship: "",
    currency: "",
    salary_period: "",
    visa_types: "",
    applyLink: "",
    date: new Date().toDateString(),
    jobEmail: "",
    jobphoneNumber: "",
    promotional: true,
  };

  const [job, setJob] = useState(initialJobState);

  const hasChanges = Object.keys(job).some((key) => {
    if (Array.isArray(job[key])) return job[key].length > 0;
    return job[key] !== initialJobState[key];
  });

  const [showModal, setShowModal] = useState(false);

  const Previewjobs = hasChanges
    ? [job]
    : [
        {
          id: 8,
          title: "Machine Learning Engineer",
          company: "Airbnb",
          location: "Bangalore, India",
          date: "Aug 01, 2025",
          description:
            "We are looking for a talented Machine Learning Engineer to help us build next-generation AI-powered solutions. You'll work with world-class engineers to solve complex problems at scale.",
          tags: ["Machine Learning", "AI", "Python", "Data Science"],
          min_salary: "120000",
          max_salary: "150000",
          type: "Part-time",
          remote: true,
          jobEmail: "hr@airbnb.com",
          jobphoneNumber: "+91 9876543210",
          promotional: true,
        },
      ];

  const handleInput = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    console.log(e.target, name, value, "0-00-");
    setJob((prev) => ({
      ...prev,
      [name]:
        name === "tags" || name === "visa_types"
          ? value.split(",").map((tag) => tag.trim())
          : name === "promotional"
          ? value === "true"
          : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowModal(true);
  };

  const closeModal = () => setShowModal(false);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="mb-16 px-4 w-full">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div data-aos="fade-right">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 text-indigo-700">
              Post Your Job & Hire the Right Talent
            </h1>
            <p className="text-lg text-gray-600">
              Fill out the form below and showcase your opportunity to thousands
              of skilled professionals. Make your job stand out with promotion
              options.
            </p>
          </div>
          {/* Image */}
          <div data-aos="fade-left" className="hidden md:block">
            <Image src={applicant} alt="Post a Job" className="w-full" />
          </div>
        </div>
      </section>

      {/* Form and Preview */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Form */}
          <div
            data-aos="fade-up"
            className="w-full lg:w-1/2 bg-white p-6 rounded-2xl shadow-lg border border-gray-200"
          >
            <h2 className="text-2xl font-bold mb-6 text-indigo-700">
              Job Posting Form
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                placeholder="Job Title"
                name="title"
                value={job.title}
                onChange={handleInput}
                className="bg-white border-gray-300 text-gray-800"
                required
              />
              <Input
                placeholder="Company Name"
                name="company"
                value={job.company}
                onChange={handleInput}
                className="bg-white border-gray-300 text-gray-800"
                required
              />

              {/* Promotional Option */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">
                  Do you want to promote this job?
                </label>
                <div className="flex gap-3">
                  {[
                    { key: "yes", value: true },
                    { key: "no", value: false },
                  ].map((option) => (
                    <label
                      key={option.key}
                      className={`flex items-center justify-center px-4 py-2 rounded-lg border cursor-pointer transition
                    ${
                      job.promotional === option.value
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-gray-100 text-gray-600 border-gray-300 hover:bg-gray-200"
                    }
                  `}
                    >
                      <input
                        type="radio"
                        name="promotional"
                        value={String(option.value)}
                        checked={job.promotional === option.value}
                        onChange={handleInput}
                        className="hidden"
                      />
                      <span className="capitalize">{option.key}</span>
                    </label>
                  ))}
                </div>
              </div>

              <Input
                placeholder="Contact Email"
                name="jobEmail"
                value={job.jobEmail}
                onChange={handleInput}
                className="bg-white border-gray-300 text-gray-800"
                required
              />
              <Input
                placeholder="Contact Phone"
                name="jobphoneNumber"
                value={job.jobphoneNumber}
                onChange={handleInput}
                className="bg-white border-gray-300 text-gray-800"
                required
              />
              <Input
                placeholder="Application Link"
                name="applyLink"
                value={job.applyLink}
                onChange={handleInput}
                className="bg-white border-gray-300 text-gray-800"
              />
              <Input
                placeholder="Location"
                name="location"
                value={job.location}
                onChange={handleInput}
                className="bg-white border-gray-300 text-gray-800"
                required
              />

              {/* Salary */}
              <div className="flex flex-wrap items-center gap-2">
                <select
                  name="currency"
                  value={job.currency || "INR"}
                  onChange={handleInput}
                  className="bg-white border-gray-300 text-gray-800 rounded px-2 py-2"
                >
                  <option value="INR">₹ INR</option>
                  <option value="USD">$ USD</option>
                  <option value="EUR">€ EUR</option>
                  <option value="GBP">£ GBP</option>
                  <option value="AUD">A$ AUD</option>
                </select>

                <Input
                  type="number"
                  placeholder="Min Salary"
                  name="min_salary"
                  value={job.min_salary}
                  onChange={handleInput}
                  className="bg-white border-gray-300 text-gray-800 flex-1"
                />

                <span className="text-gray-400">-</span>

                <Input
                  type="number"
                  placeholder="Max Salary"
                  name="max_salary"
                  value={job.max_salary}
                  onChange={handleInput}
                  className="bg-white border-gray-300 text-gray-800 flex-1"
                />

                <select
                  name="salary_period"
                  value={job.salary_period || "month"}
                  onChange={handleInput}
                  className="bg-white border-gray-300 text-gray-800 rounded px-2 py-2"
                >
                  <option value="month">/Month</option>
                  <option value="year">/Year</option>
                </select>
              </div>

              <Textarea
                placeholder="Job Description"
                name="description"
                value={job.description}
                onChange={handleInput}
                className="bg-white border-gray-300 text-gray-800"
                required
              />
              <select
                name="type"
                value={job.type}
                onChange={handleInput}
                className="bg-white border-gray-300 text-gray-800 w-full p-2 rounded"
              >
                <option value="">Select Job Type</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Remote">Remote</option>
              </select>

              <Input
                placeholder="Tags (comma separated)"
                name="tags"
                value={job.tags}
                type="text"
                onChange={handleInput}
                className="bg-white border-gray-300 text-gray-800"
              />

              {/* Visa Sponsorship */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">
                  Do you sponsor visas?
                </label>
                <div className="flex gap-3">
                  {["yes", "no"].map((option) => (
                    <label
                      key={option}
                      className={`flex items-center justify-center px-4 py-2 rounded-lg border cursor-pointer transition
                    ${
                      job.visa_sponsorship === option
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-gray-100 text-gray-600 border-gray-300 hover:bg-gray-200"
                    }
                  `}
                    >
                      <input
                        type="radio"
                        name="visa_sponsorship"
                        value={option}
                        checked={job.visa_sponsorship === option}
                        onChange={handleInput}
                        className="hidden"
                      />
                      <span className="capitalize">{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              {job.visa_sponsorship === "yes" && (
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Visa Types (comma separated)
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g. H-1B, Green Card, TN, F-1 OPT"
                    name="visa_types"
                    value={job.visa_types || ""}
                    onChange={handleInput}
                    className="bg-white border-gray-300 text-gray-800 w-full"
                  />
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                Preview Job
              </Button>
            </form>
          </div>

          {/* Preview */}
          <div
            data-aos="fade-left"
            className="w-full lg:w-1/2 flex flex-col items-start gap-3"
          >
            <p
              className={`px-3 py-1 rounded text-sm font-medium ${
                Previewjobs[0]?.promotional
                  ? "bg-yellow-400 text-black"
                  : "bg-indigo-100 text-indigo-700"
              }`}
            >
              {Previewjobs[0]?.promotional
                ? "🌟 Promotional Job Preview"
                : "Normal Job Preview"}
            </p>

            <JobsGrid jobs={Previewjobs} onSelect={() => setShowModal(true)} />
          </div>
        </div>
      </section>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white text-gray-800 rounded-xl max-w-2xl w-full p-6 relative shadow-xl">
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-2 text-indigo-700">
              {Previewjobs[0].title}
            </h2>
            <p className="text-gray-600 mb-2">
              {Previewjobs[0].company} - {Previewjobs[0].location} -{" "}
              {Previewjobs[0].type}
            </p>
            <p className="text-gray-600 mb-2">
              Contact: {Previewjobs[0].jobEmail} |{" "}
              {Previewjobs[0].jobphoneNumber}
            </p>
            <p className="mb-4">{Previewjobs[0].description}</p>
            <div className="flex gap-2 mt-4">
              <button
                onClick={closeModal}
                className="w-1/2 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition text-sm"
              >
                Close
              </button>
              <a
                href={Previewjobs[0].applyLink || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-1/2 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition text-sm text-center"
              >
                Apply Now
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
