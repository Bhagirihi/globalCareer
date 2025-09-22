"use client";
import React, { useEffect, useState } from "react";
import Head from "next/head";
import AOS from "aos";
import "aos/dist/aos.css";
import Image from "next/image";

import { Inter } from "next/font/google";
import { JobData } from "@/utils/jobs_data";
import jobs from "@/utils/jobs.json";
import JobGrid from "@/components/ui/JobsGrid";
import Button from "@/components/ui/button";
import { ArrowUp } from "lucide-react";
import illustration_jobs_search from "../assets/images/illustration_jobs_search.png";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [searchTitle, setSearchTitle] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [visibleCount] = useState(12);
  const [displayCount, setDisplayCount] = useState(0);
  const [mobileFiltersVisible, setMobileFiltersVisible] = useState(false);
  const [iniJobs, setIniJobs] = useState(JobData);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedJob, setSelectedJob] = useState<any | null>(null);
  const totalPages = Math.ceil(iniJobs.length / visibleCount);
  const startIndex = (currentPage - 1) * visibleCount;
  const endIndex = startIndex + visibleCount;
  const paginatedJobs = iniJobs.slice(startIndex, endIndex);
  const [minSalary, setMinSalary] = useState(20000);
  const [maxSalary, setMaxSalary] = useState(150000);

  // Dummy Data
  const companies = [
    "Google",
    "Microsoft",
    "Apple",
    "Amazon",
    "Meta",
    "Netflix",
  ];
  const jobTypes = [
    "Full time",
    "Part time",
    "Internship",
    "Project work",
    "Volunteering",
  ];
  const allVisaTypes = ["H1B", "L1", "F1 OPT", "Green Card", "Remote Visa"];
  const industries = [
    "Tech",
    "Finance",
    "Healthcare",
    "Education",
    "Marketing",
    "Construction",
  ];

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);
  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 200);
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);
  useEffect(() => {
    const target = iniJobs.slice(0, visibleCount).length;
    let current = 0;
    const interval = setInterval(() => {
      if (current < target) {
        current++;
        setDisplayCount(current);
      } else clearInterval(interval);
    }, 20);
    return () => clearInterval(interval);
  }, [visibleCount, iniJobs]);

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const scrollToTop = () => {
    const duration = 800;
    const start = window.scrollY;
    const startTime = performance.now();
    const animateScroll = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      window.scrollTo(0, start * (1 - ease));
      if (progress < 1) requestAnimationFrame(animateScroll);
    };
    requestAnimationFrame(animateScroll);
  };

  const searchedJobs = async () => {
    setIsLoading(true);
    const results = await Promise.all(
      JobData.map(async (job) => {
        const matchType =
          selectedTypes.length === 0 ||
          job.tags.some((tag) => selectedTypes.includes(tag));
        const matchLevel =
          selectedLevels.length === 0 ||
          job.tags.some((tag) => selectedLevels.includes(tag));
        const matchTitle =
          searchTitle.trim() === "" ||
          job.title.toLowerCase().includes(searchTitle.toLowerCase()) ||
          job.company.toLowerCase().includes(searchTitle.toLowerCase());
        const matchLocation =
          searchLocation.trim() === "" ||
          job.location.toLowerCase().includes(searchLocation.toLowerCase());
        return matchType && matchLevel && matchTitle && matchLocation
          ? job
          : null;
      })
    );
    setIniJobs(results.filter(Boolean));
    setCurrentPage(1);
    setIsLoading(false);
  };

  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedLevels([]);
    setSearchTitle("");
    setSearchLocation("");
    setIniJobs(JobData);
    setCurrentPage(1);
  };

  return (
    <div className="bg-gradient-to-br from-white via-gray-50 to-blue-50 text-gray-900 min-h-screen">
      <Head>
        <title>Job Board | CareerHub</title>
        <meta name="theme-color" content="#ffffff" />
        <meta name="color-scheme" content="light" />
      </Head>

      {/* Header */}
      <header className="relative overflow-hidden bg-gradient-to-r from-indigo-500 via-indigo-400 to-indigo-600 text-white  shadow-md">
        <div className="container mx-auto px-6  flex flex-col md:flex-row items-center justify-between">
          {/* Left Content */}
          <div className="md:w-1/2 text-center md:text-left">
            <h1 className="text-4xl  leading-tight">
              Welcome Back, <br />
              <span className="text-amber-300 text-4xl font-bold">
                Find jobs made for you.
              </span>
            </h1>
            <p className="mt-4 text-indigo-100 text-lg">
              Browse over <span className="font-semibold">130K+ jobs</span> at
              top companies and fast growing startups.
            </p>
          </div>

          {/* Right Illustration */}
          <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
            <Image
              src={illustration_jobs_search} // place your illustration in public/illustrations/
              alt="Job Search Illustration"
              width={400}
              height={400}
              className="drop-shadow-lg"
            />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="container mx-auto flex flex-col lg:flex-row gap-8 px-4 py-8">
        <aside className="w-full lg:w-1/4">
          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileFiltersVisible(!mobileFiltersVisible)}
            className="lg:hidden text-sm mb-4 text-blue-600 underline"
          >
            {mobileFiltersVisible ? "Hide Filters" : "Show Filters"}
          </button>

          <div
            className={`space-y-8 p-5 bg-white rounded-2xl shadow-md border border-gray-200 max-w-lg mx-auto lg:block ${
              mobileFiltersVisible ? "block" : "hidden"
            }`}
          >
            {/* Salary */}
            <div>
              <h2 className="flex items-center text-lg font-semibold mb-3 text-gray-900">
                🪙 <span className="ml-2">Salary Range</span>
              </h2>
              <div className="flex justify-between text-gray-600 text-sm mb-2">
                <span>₹{minSalary.toLocaleString()}</span>
                <span>₹{maxSalary.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="0"
                max="200000"
                value={minSalary}
                step="5000"
                className="w-full accent-blue-600"
                onChange={(e) => setMinSalary(Number(e.target.value))}
              />
              <input
                type="range"
                min="0"
                max="200000"
                value={maxSalary}
                step="5000"
                className="w-full accent-blue-600 mt-2"
                onChange={(e) => setMaxSalary(Number(e.target.value))}
              />
            </div>

            {/* Companies */}
            <div>
              <h2 className="flex items-center text-lg font-semibold mb-3 text-gray-900">
                🏢 <span className="ml-2">Companies</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {companies.map((type) => (
                  <div
                    key={type}
                    className={`px-3 py-1 rounded-full text-sm cursor-pointer border transition ${
                      selectedTypes.includes(type)
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                    }`}
                    onClick={() => toggleType(type)}
                  >
                    {type}
                  </div>
                ))}
              </div>
            </div>

            {/* Job Type */}
            <div>
              <h2 className="flex items-center text-lg font-semibold mb-3 text-gray-900">
                💼 <span className="ml-2">Job Type</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {jobTypes.map((type) => (
                  <div
                    key={type}
                    className={`px-3 py-1 rounded-full text-sm cursor-pointer border transition ${
                      selectedTypes.includes(type)
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                    }`}
                    onClick={() => toggleType(type)}
                  >
                    {type}
                  </div>
                ))}
              </div>
            </div>

            {/* Visa Type */}
            <div>
              <h2 className="flex items-center text-lg font-semibold mb-3 text-gray-900">
                🛂 <span className="ml-2">Visa Type</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {allVisaTypes.map((type) => (
                  <div
                    key={type}
                    className={`px-3 py-1 rounded-full text-sm cursor-pointer border transition ${
                      selectedTypes.includes(type)
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                    }`}
                    onClick={() => toggleType(type)}
                  >
                    {type}
                  </div>
                ))}
              </div>
            </div>

            {/* Industries */}
            <div>
              <h2 className="flex items-center text-lg font-semibold mb-3 text-gray-900">
                🏭 <span className="ml-2">Industries</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {industries.map((type) => (
                  <div
                    key={type}
                    className={`px-3 py-1 rounded-full text-sm cursor-pointer border transition ${
                      selectedTypes.includes(type)
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                    }`}
                    onClick={() => toggleType(type)}
                  >
                    {type}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Jobs Section */}
        <section className="w-full lg:w-3/4">
          {/* Search Bar */}
          {/* Search Bar */}
          <div className="flex flex-col md:flex-row gap-3 md:gap-4 mt-6 w-full items-start md:items-center">
            <div className="flex flex-col md:flex-row gap-3 w-full">
              <input
                className="bg-gray-50 border border-gray-300 text-gray-900 placeholder-gray-500 px-6 py-3 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Job Title / Keyword"
                value={searchTitle}
                onChange={(e) => setSearchTitle(e.target.value)}
              />
              <input
                className="bg-gray-50 border border-gray-300 text-gray-900 placeholder-gray-500 px-6 py-3 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="City or Country"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
              />
            </div>

            <div className="flex flex-row gap-3 md:gap-4 w-full md:w-auto">
              <Button
                onClick={searchedJobs}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 px-6 py-3 rounded-2xl font-semibold text-white shadow-md transition-transform hover:scale-105"
              >
                Search
              </Button>
              <Button
                onClick={clearFilters}
                className="bg-black hover:bg-gray-700 px-6 py-3 rounded-2xl font-semibold text-gray-700 transition-colors"
              >
                Clear
              </Button>
            </div>
          </div>

          {/* Results */}
          <h1 className="py-8 text-xl font-semibold text-gray-800">
            Recommended Jobs ({displayCount}/{iniJobs.length})
          </h1>

          {isLoading ? (
            <div className="text-center text-gray-500">Loading jobs...</div>
          ) : paginatedJobs.length > 0 ? (
            <JobGrid
              isSaved={false}
              jobs={paginatedJobs}
              onSelect={(job) => setSelectedJob(job)}
            />
          ) : (
            <div className="text-center text-gray-500 py-10">
              ❌ No jobs found. Try changing your filters.
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 py-6 flex-wrap">
              <button
                className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50"
                onClick={() => {
                  setCurrentPage((prev) => Math.max(prev - 1, 1));
                  scrollToTop();
                }}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  className={`px-4 py-2 rounded-lg ${
                    currentPage === i + 1
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                  onClick={() => {
                    setCurrentPage(i + 1);
                    scrollToTop();
                  }}
                >
                  {i + 1}
                </button>
              ))}
              <button
                className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50"
                onClick={() => {
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages));
                  scrollToTop();
                }}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          )}

          {/* Job Modal */}
          {selectedJob && (
            <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
              <div className="bg-white text-gray-900 rounded-xl max-w-2xl w-full p-6 relative shadow-xl">
                <button
                  onClick={() => setSelectedJob(null)}
                  className="absolute top-3 right-3 text-gray-400 hover:text-gray-700"
                >
                  ✕
                </button>
                <h2 className="text-2xl font-bold mb-2 text-blue-700">
                  {selectedJob.title}
                </h2>
                <p className="text-gray-600 mb-4">
                  {selectedJob.company} • {selectedJob.location} •{" "}
                  {selectedJob.type}
                </p>
                <p className="text-gray-600 mb-4">
                  {selectedJob.jobEmail} • {selectedJob.jobphoneNumber}
                </p>
                <p className="text-gray-700 leading-relaxed">
                  {selectedJob.description}
                </p>
                {selectedJob.applyLink && (
                  <div className="flex gap-2 mt-6">
                    <button
                      onClick={() => setSelectedJob(null)}
                      className="w-1/2 bg-gray-100 text-gray-800 py-2 rounded-lg hover:bg-gray-200 transition text-sm"
                    >
                      Close
                    </button>
                    <a
                      href={selectedJob.applyLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-1/2 text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition text-sm"
                    >
                      Apply Now
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Back to Top */}
        {isVisible && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 p-3 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition"
          >
            <ArrowUp size={20} />
          </button>
        )}
      </main>
    </div>
  );
}
