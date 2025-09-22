// "use client";

// import React, { useState, useEffect } from "react";
// import Head from "next/head";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import { Inter } from "next/font/google";
// import { JobData } from "@/utils/jobs_data";
// import JobGrid from "@/components/ui/JobsGrid";
// import Button from "@/components/ui/button";
// import { ArrowUp } from "lucide-react";
// import { motion, useAnimation } from "framer-motion";

// const inter = Inter({ subsets: ["latin"] });

// // Dummy Data
// const companies = [
//   "Google",
//   "Microsoft",
//   "Apple",
//   "Amazon",
//   "Meta",
//   "Netflix",
//   "Tesla",
//   "Adobe",
//   "IBM",
//   "Salesforce",
// ];
// const jobTypes = [
//   "Full time",
//   "Part time",
//   "Internship",
//   "Project work",
//   "Volunteering",
// ];
// const allVisaTypes = ["H1B", "L1", "F1 OPT", "Green Card", "Remote Visa"];
// const industries = [
//   "Tech",
//   "Finance",
//   "Healthcare",
//   "Education",
//   "Marketing",
//   "Construction",
// ];

// export default function Home() {
//   const [isVisible, setIsVisible] = useState(false);
//   const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
//   const [searchTitle, setSearchTitle] = useState("");
//   const [searchLocation, setSearchLocation] = useState("");
//   const [iniJobs, setIniJobs] = useState(JobData);
//   const [isLoading, setIsLoading] = useState(false);
//   const [mobileFiltersVisible, setMobileFiltersVisible] = useState(false);

//   const [minSalary, setMinSalary] = useState(20000);
//   const [maxSalary, setMaxSalary] = useState(150000);

//   const [selectedJob, setSelectedJob] = useState<any | null>(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const jobsPerPage = 6; // Change to how many jobs you want per page
//   const totalPages = Math.ceil(iniJobs.length / jobsPerPage);
//   const [displayCount, setDisplayCount] = useState(0);
//   const controls = useAnimation();

//   useEffect(() => {
//     AOS.init({ duration: 800 });
//     const toggleVisibility = () => {
//       setIsVisible(window.scrollY > 200);
//     };
//     window.addEventListener("scroll", toggleVisibility);
//     return () => window.removeEventListener("scroll", toggleVisibility);
//   }, []);

//   useEffect(() => {
//     let start = 0;
//     const duration = 500; // 1.5 second
//     const stepTime = Math.abs(Math.floor(duration / iniJobs.length));

//     const timer = setInterval(() => {
//       start += 1;
//       setDisplayCount(start);
//       if (start === iniJobs.length) {
//         clearInterval(timer);
//       }
//     }, stepTime);

//     return () => clearInterval(timer);
//   }, [iniJobs.length]);

//   const toggleType = (type: string) => {
//     setSelectedTypes((prev) =>
//       prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
//     );
//   };

//   const searchedJobs = async () => {
//     setIsLoading(true);
//     const results = await Promise.all(
//       JobData.map(async (job) => {
//         const matchType =
//           selectedTypes.length === 0 ||
//           job.tags.some((tag) => selectedTypes.includes(tag));
//         const matchTitle =
//           searchTitle.trim() === "" ||
//           job.title.toLowerCase().includes(searchTitle.toLowerCase()) ||
//           job.company.toLowerCase().includes(searchTitle.toLowerCase());
//         const matchLocation =
//           searchLocation.trim() === "" ||
//           job.location.toLowerCase().includes(searchLocation.toLowerCase());
//         return matchType && matchTitle && matchLocation ? job : null;
//       })
//     );
//     // Store all filtered jobs
//     const filteredJobs = results.filter(Boolean);

//     // Store paginated jobs
//     const paginatedJobs = filteredJobs.slice(
//       (currentPage - 1) * jobsPerPage,
//       currentPage * jobsPerPage
//     );

//     // Debug logs
//     console.log("All filtered jobs:", filteredJobs);
//     console.log("Current page jobs:", paginatedJobs);
//     setIniJobs(filteredJobs);
//     setIsLoading(false);
//   };

//   const clearFilters = () => {
//     setSelectedTypes([]);
//     setSearchTitle("");
//     setSearchLocation("");
//     setIniJobs(JobData);
//     setMinSalary(20000);
//     setMaxSalary(150000);
//   };

//   return (
//     <div className="bg-[#0d1117] text-white min-h-screen">
//       <Head>
//         <title>Job Board | Dark Theme</title>
//         <meta name="theme-color" content="#0d1117" />
//       </Head>

//       {/* Header */}
//       <header className=" top-0 z-50 bg-gradient-to-r from-gray-900 to-black p-6 shadow-md">
//         <div className="container mx-auto text-center">
//           <h1 className="text-4xl font-bold">Find Your Dream Job</h1>
//           <p className="text-gray-400 mt-1">
//             Search thousands of opportunities
//           </p>
//         </div>
//       </header>

//       {/* Main */}
//       <main className="container mx-auto flex flex-col lg:flex-row gap-8 px-4 py-8">
//         {/* Filters Sidebar */}
//         <aside className="w-full lg:w-1/4">
//           <button
//             onClick={() => setMobileFiltersVisible(!mobileFiltersVisible)}
//             className="lg:hidden text-sm mb-4 text-blue-400 underline"
//           >
//             {mobileFiltersVisible ? "Hide Filters" : "Show Filters"}
//           </button>

//           <div
//             className={`space-y-6 p-4 bg-gray-900 text-white rounded-lg shadow-lg max-w-lg mx-auto lg:block ${
//               mobileFiltersVisible ? "block" : "hidden"
//             }`}
//           >
//             {/* Companies */}

//             <div>
//               <h2 className="text-lg font-semibold mb-3">Salary Range</h2>
//               <div className="flex items-center justify-between text-gray-300 text-sm mb-2">
//                 <span>₹{minSalary.toLocaleString()}</span>
//                 <span>₹{maxSalary.toLocaleString()}</span>
//               </div>
//               <input
//                 type="range"
//                 min="0"
//                 max="200000"
//                 value={minSalary}
//                 step="5000"
//                 className="w-full accent-blue-600"
//                 onChange={(e) => setMinSalary(Number(e.target.value))}
//               />
//               <input
//                 type="range"
//                 min="0"
//                 max="200000"
//                 value={maxSalary}
//                 step="5000"
//                 className="w-full accent-blue-600 mt-2"
//                 onChange={(e) => setMaxSalary(Number(e.target.value))}
//               />
//             </div>

//             <div>
//               <h2 className="text-lg font-semibold mb-3">Companies</h2>
//               <div className="grid grid-cols-2 sm:grid-cols-2 gap-2">
//                 {companies.map((type) => (
//                   <div
//                     key={type}
//                     className={`cursor-pointer border rounded-lg p-2 text-center transition ${
//                       selectedTypes.includes(type)
//                         ? "bg-blue-600 border-blue-500 text-white"
//                         : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
//                     }`}
//                     onClick={() => toggleType(type)}
//                   >
//                     {type}
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Job Type */}
//             <div>
//               <h2 className="text-lg font-semibold mb-3">Job Type</h2>
//               <div className="grid grid-cols-2 sm:grid-cols-2 gap-2">
//                 {jobTypes.map((type) => (
//                   <div
//                     key={type}
//                     className={`cursor-pointer border rounded-lg p-2 text-center transition ${
//                       selectedTypes.includes(type)
//                         ? "bg-blue-600 border-blue-500 text-white"
//                         : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
//                     }`}
//                     onClick={() => toggleType(type)}
//                   >
//                     {type}
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Visa Type */}
//             <div>
//               <h2 className="text-lg font-semibold mb-3">Visa Type</h2>
//               <div className="grid grid-cols-2 sm:grid-cols-2 gap-2">
//                 {allVisaTypes.map((type) => (
//                   <div
//                     key={type}
//                     className={`cursor-pointer border rounded-lg p-2 text-center transition ${
//                       selectedTypes.includes(type)
//                         ? "bg-blue-600 border-blue-500 text-white"
//                         : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
//                     }`}
//                     onClick={() => toggleType(type)}
//                   >
//                     {type}
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Industries */}
//             <div>
//               <h2 className="text-lg font-semibold mb-3">Industries</h2>
//               <div className="grid grid-cols-2 sm:grid-cols-2 gap-2">
//                 {industries.map((type) => (
//                   <div
//                     key={type}
//                     className={`cursor-pointer border rounded-lg p-2 text-center transition ${
//                       selectedTypes.includes(type)
//                         ? "bg-blue-600 border-blue-500 text-white"
//                         : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
//                     }`}
//                     onClick={() => toggleType(type)}
//                   >
//                     {type}
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Salary Slider */}
//           </div>
//         </aside>

//         {/* Jobs Section */}
//         <section className="w-full lg:w-3/4">
//           {isLoading ? (
//             <div className="text-center text-gray-400">Loading jobs...</div>
//           ) : (
//             <>
//               <div className="flex flex-col md:flex-row gap-4 py-2 justify-start">
//                 <input
//                   className="bg-gray-800 text-white px-6 py-3 rounded w-full md:w-1/3"
//                   placeholder="Job Title/Keyword"
//                   value={searchTitle}
//                   onChange={(e) => setSearchTitle(e.target.value)}
//                 />
//                 <input
//                   className="bg-gray-800 text-white px-6 py-3 rounded w-full md:w-1/3"
//                   placeholder="City or Country"
//                   value={searchLocation}
//                   onChange={(e) => setSearchLocation(e.target.value)}
//                 />
//                 <Button
//                   onClick={searchedJobs}
//                   className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full font-semibold"
//                 >
//                   Search
//                 </Button>
//                 <Button
//                   onClick={clearFilters}
//                   className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-full font-semibold"
//                 >
//                   Clear
//                 </Button>
//               </div>
//               {/* Recommended Jobs Count */}
//               <div className="py-4 text-xl text-gray-400">
//                 <motion.span
//                   key={displayCount}
//                   animate={controls}
//                   className="text-white font-semibold text-xl"
//                 >
//                   {displayCount}
//                 </motion.span>{" "}
//                 Openings Found
//               </div>

//               {/* Jobs Grid */}
//               <JobGrid
//                 jobs={iniJobs.slice(
//                   (currentPage - 1) * jobsPerPage,
//                   currentPage * jobsPerPage
//                 )}
//                 onSelect={(job) => setSelectedJob(job)}
//               />

//               {/* Pagination */}
//               {totalPages > 1 && (
//                 <div className="flex justify-center mt-6 gap-2">
//                   <button
//                     onClick={() =>
//                       setCurrentPage((prev) => Math.max(prev - 1, 1))
//                     }
//                     disabled={currentPage === 1}
//                     className="px-3 py-1 rounded bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-50"
//                   >
//                     Prev
//                   </button>

//                   {Array.from({ length: totalPages }, (_, idx) => (
//                     <button
//                       key={idx}
//                       onClick={() => setCurrentPage(idx + 1)}
//                       className={`px-3 py-1 rounded ${
//                         currentPage === idx + 1
//                           ? "bg-blue-600 text-white"
//                           : "bg-gray-800 text-gray-300 hover:bg-gray-700"
//                       }`}
//                     >
//                       {idx + 1}
//                     </button>
//                   ))}

//                   <button
//                     onClick={() =>
//                       setCurrentPage((prev) => Math.min(prev + 1, totalPages))
//                     }
//                     disabled={currentPage === totalPages}
//                     className="px-3 py-1 rounded bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-50"
//                   >
//                     Next
//                   </button>
//                 </div>
//               )}
//             </>
//           )}
//           {selectedJob && (
//             <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
//               {" "}
//               <div className="bg-white text-black rounded-xl max-w-2xl w-full p-6 relative">
//                 {" "}
//                 <button
//                   onClick={() => setSelectedJob(null)}
//                   className="absolute top-3 right-3 text-gray-500 hover:text-black"
//                 >
//                   {" "}
//                   ✕{" "}
//                 </button>{" "}
//                 <h2 className="text-2xl font-bold mb-2">
//                   {selectedJob.title}
//                 </h2>{" "}
//                 <p className="text-gray-700 mb-4">
//                   {" "}
//                   {selectedJob.company} - {selectedJob.location} -{" "}
//                   {selectedJob.type}{" "}
//                 </p>{" "}
//                 <p className="text-gray-700 mb-4">
//                   {" "}
//                   {selectedJob.jobEmail} - {selectedJob.jobphoneNumber}{" "}
//                 </p>{" "}
//                 <p>{selectedJob.description}</p>{" "}
//                 {selectedJob.applyLink && (
//                   <div className="flex gap-2 mt-4">
//                     {" "}
//                     <button
//                       onClick={() => setSelectedJob(null)}
//                       className="w-1/2 bg-gray-200 text-black py-2 rounded-lg hover:bg-gray-300 transition text-sm"
//                     >
//                       {" "}
//                       Close it{" "}
//                     </button>{" "}
//                     <button className="w-1/2 bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition text-sm">
//                       {" "}
//                       Apply now{" "}
//                     </button>{" "}
//                   </div>
//                 )}{" "}
//               </div>{" "}
//             </div>
//           )}
//         </section>
//       </main>

//       {/* Scroll to top */}
//       {isVisible && (
//         <button
//           onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//           className="fixed bottom-6 right-6 p-3 rounded-full bg-blue-600 text-white shadow-lg"
//         >
//           <ArrowUp size={20} />
//         </button>
//       )}
//     </div>
//   );
// }

"use client";
import React, { useEffect, useState } from "react";
import Head from "next/head";
import AOS from "aos";
import "aos/dist/aos.css";
import { Inter } from "next/font/google";
import { JobData } from "@/utils/jobs_data";
import jobs from "@/utils/jobs.json";
import JobGrid from "@/components/ui/JobsGrid";
import { motion, useAnimation } from "framer-motion";
import getCurrentUser from "@/utils/common/supbase";
import Button from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });
const filterOptions = {
  jobTypes: [
    "Full time",
    "Part time",
    "Internship",
    "Project work",
    "Volunteering",
  ],
  experienceLevels: ["Entry level", "Intermediate", "Expert"],
};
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
  const controls = useAnimation();

  // Dummy Data
  const companies = [
    "Google",
    "Microsoft",
    "Apple",
    "Amazon",
    "Meta",
    "Netflix",
    "Tesla",
    "Adobe",
    "IBM",
    "Salesforce",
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
    const toggleVisibility = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  useEffect(() => {
    const target = iniJobs.slice(0, visibleCount).length;
    let current = 0;
    const interval = setInterval(() => {
      if (current < target) {
        current += 1;
        setDisplayCount(current);
      } else {
        clearInterval(interval);
      }
    }, 20);
    return () => clearInterval(interval);
  }, [visibleCount, iniJobs]);

  const toggleFilter = (value: string, setFn: Function, current: string[]) => {
    setFn(
      current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value]
    );
  };

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const scrollToTop = () => {
    const duration = 2000;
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
    setIsLoading(false);
  };
  return (
    <div className="bg-[#0d1117] text-white min-h-screen">
      {" "}
      <Head>
        {" "}
        <title>Job Board | Dark Theme</title>{" "}
        <meta name="theme-color" content="#0d1117" />{" "}
        <meta name="color-scheme" content="dark" />{" "}
      </Head>{" "}
      {/* Sticky Header */}{" "}
      <header className="md:sticky md:top-0 z-50 bg-gradient-to-r from-gray-900 to-black p-6 shadow-md">
        {" "}
        <div className="container mx-auto text-center">
          {" "}
          <h1 className="text-4xl font-bold">Find Your Dream Job</h1>{" "}
          <p className="text-gray-400 mt-1">
            {" "}
            Search thousands of opportunities{" "}
          </p>{" "}
        </div>{" "}
      </header>{" "}
      {/* Main */}{" "}
      <main className="container mx-auto flex flex-col lg:flex-row gap-8 px-4 py-8">
        {" "}
        {/* Filters */}{" "}
        {/* <aside className="w-full lg:w-1/4">
          {" "}
          <button
            onClick={() => setMobileFiltersVisible(!mobileFiltersVisible)}
            className="lg:hidden text-sm mb-4 text-blue-400 underline"
          >
            {" "}
            {mobileFiltersVisible ? "Hide Filters" : "Show Filters"}{" "}
          </button>{" "}
          <div
            className={`space-y-8 bg-[#161b22] p-6 rounded-xl shadow lg:block ${
              mobileFiltersVisible ? "block" : "hidden"
            }`}
          >
            {" "}
            <div>
              {" "}
              <h2 className="text-xl font-semibold mb-3">Job Type</h2>{" "}
              {filterOptions.jobTypes.map((type) => (
                <div key={type} className="flex items-center gap-2 mb-2">
                  {" "}
                  <input
                    type="checkbox"
                    checked={selectedTypes.includes(type)}
                    onChange={() =>
                      toggleFilter(type, setSelectedTypes, selectedTypes)
                    }
                    className="accent-blue-600"
                  />{" "}
                  <label>{type}</label>{" "}
                </div>
              ))}{" "}
            </div>{" "}
            <div>
              {" "}
              <h2 className="text-xl font-semibold mb-3">Experience</h2>{" "}
              {filterOptions.experienceLevels.map((level) => (
                <div key={level} className="flex items-center gap-2 mb-2">
                  {" "}
                  <input
                    type="checkbox"
                    checked={selectedLevels.includes(level)}
                    onChange={() =>
                      toggleFilter(level, setSelectedLevels, selectedLevels)
                    }
                    className="accent-blue-600"
                  />{" "}
                  <label>{level}</label>{" "}
                </div>
              ))}{" "}
            </div>{" "}
          </div>{" "}
        </aside> */}
        <aside className="w-full lg:w-1/4">
          <button
            onClick={() => setMobileFiltersVisible(!mobileFiltersVisible)}
            className="lg:hidden text-sm mb-4 text-blue-400 underline"
          >
            {mobileFiltersVisible ? "Hide Filters" : "Show Filters"}
          </button>

          <div
            className={`space-y-6 p-4 bg-gray-900 text-white rounded-lg shadow-lg max-w-lg mx-auto lg:block ${
              mobileFiltersVisible ? "block" : "hidden"
            }`}
          >
            {/* Companies */}

            <div>
              <h2 className="text-lg font-semibold mb-3">Salary Range</h2>
              <div className="flex items-center justify-between text-gray-300 text-sm mb-2">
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

            <div>
              <h2 className="text-lg font-semibold mb-3">Companies</h2>
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-2">
                {companies.map((type) => (
                  <div
                    key={type}
                    className={`cursor-pointer border rounded-lg p-2 text-center transition ${
                      selectedTypes.includes(type)
                        ? "bg-blue-600 border-blue-500 text-white"
                        : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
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
              <h2 className="text-lg font-semibold mb-3">Job Type</h2>
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-2">
                {jobTypes.map((type) => (
                  <div
                    key={type}
                    className={`cursor-pointer border rounded-lg p-2 text-center transition ${
                      selectedTypes.includes(type)
                        ? "bg-blue-600 border-blue-500 text-white"
                        : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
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
              <h2 className="text-lg font-semibold mb-3">Visa Type</h2>
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-2">
                {allVisaTypes.map((type) => (
                  <div
                    key={type}
                    className={`cursor-pointer border rounded-lg p-2 text-center transition ${
                      selectedTypes.includes(type)
                        ? "bg-blue-600 border-blue-500 text-white"
                        : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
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
              <h2 className="text-lg font-semibold mb-3">Industries</h2>
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-2">
                {industries.map((type) => (
                  <div
                    key={type}
                    className={`cursor-pointer border rounded-lg p-2 text-center transition ${
                      selectedTypes.includes(type)
                        ? "bg-blue-600 border-blue-500 text-white"
                        : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                    }`}
                    onClick={() => toggleType(type)}
                  >
                    {type}
                  </div>
                ))}
              </div>
            </div>

            {/* Salary Slider */}
          </div>
        </aside>
        {/* Job Cards Section */}{" "}
        <section className="w-full lg:w-3/4">
          {" "}
          <div className="flex flex-col gap-4 mt-6 justify-start w-full md:flex-row">
            {" "}
            <div className="flex flex-row gap-4 w-full md:w-auto">
              {" "}
              <input
                className="bg-gray-800 text-white placeholder-gray-400 px-6 py-3 rounded w-full  focus:outline-none"
                placeholder="Job Title/Keyword"
                value={searchTitle}
                onChange={(e) => setSearchTitle(e.target.value)}
              />{" "}
              <input
                className="bg-gray-800 text-white placeholder-gray-400 px-6 py-3 rounded w-full  focus:outline-none"
                placeholder="City or Country"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
              />{" "}
            </div>{" "}
            <div className="flex flex-row gap-4 w-full md:w-auto">
              {" "}
              <Button
                onClick={searchedJobs}
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full font-semibold flex-1 md:flex-none"
              >
                {" "}
                Search{" "}
              </Button>{" "}
              <Button
                onClick={clearFilters}
                className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-full font-semibold flex-1 md:flex-none"
              >
                {" "}
                Clear{" "}
              </Button>{" "}
            </div>{" "}
          </div>{" "}
          <h1 className="py-8 text-xl font-bold text-gray-800 dark:text-white">
            {" "}
            Recommended Jobs ({displayCount}/{iniJobs.length}){" "}
          </h1>{" "}
          {isLoading ? (
            <div className="text-center text-gray-400">Loading jobs...</div>
          ) : (
            paginatedJobs.length > 0 && (
              <JobGrid
                jobs={paginatedJobs}
                onSelect={(job) => setSelectedJob(job)}
              />
            )
          )}{" "}
          {paginatedJobs.length === 0 && !isLoading && (
            <div className="text-center text-gray-400 py-10">
              {" "}
              ❌ No jobs found. Try changing your filters.{" "}
            </div>
          )}{" "}
          {/* Pagination */}{" "}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-4 flex-wrap">
              {" "}
              <button
                className="px-4 py-2 rounded-md bg-gray-700 text-white disabled:opacity-50"
                onClick={() => {
                  setCurrentPage((prev) => Math.max(prev - 1, 1));
                  scrollToTop();
                }}
                disabled={currentPage === 1}
              >
                {" "}
                Previous{" "}
              </button>{" "}
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  className={`px-4 py-2 rounded-md ${
                    currentPage === i + 1
                      ? "bg-white text-black"
                      : "bg-gray-800 text-white"
                  }`}
                  onClick={() => {
                    setCurrentPage(i + 1);
                    scrollToTop();
                  }}
                >
                  {" "}
                  {i + 1}{" "}
                </button>
              ))}{" "}
              <button
                className="px-4 py-2 rounded-md bg-gray-700 text-white disabled:opacity-50"
                onClick={() => {
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages));
                  scrollToTop();
                }}
                disabled={currentPage === totalPages}
              >
                {" "}
                Next{" "}
              </button>{" "}
            </div>
          )}{" "}
          {/* Back to Top */}{" "}
          {currentPage > 1 && (
            <button
              onClick={scrollToTop}
              className="fixed bottom-4 right-4 bg-blue-600 p-3 rounded-full shadow-lg text-white"
            >
              {" "}
              ↑{" "}
            </button>
          )}{" "}
          {/* Job Modal */}{" "}
          {selectedJob && (
            <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
              {" "}
              <div className="bg-white text-black rounded-xl max-w-2xl w-full p-6 relative">
                {" "}
                <button
                  onClick={() => setSelectedJob(null)}
                  className="absolute top-3 right-3 text-gray-500 hover:text-black"
                >
                  {" "}
                  ✕{" "}
                </button>{" "}
                <h2 className="text-2xl font-bold mb-2">
                  {selectedJob.title}
                </h2>{" "}
                <p className="text-gray-700 mb-4">
                  {" "}
                  {selectedJob.company} - {selectedJob.location} -{" "}
                  {selectedJob.type}{" "}
                </p>{" "}
                <p className="text-gray-700 mb-4">
                  {" "}
                  {selectedJob.jobEmail} - {selectedJob.jobphoneNumber}{" "}
                </p>{" "}
                <p>{selectedJob.description}</p>{" "}
                {selectedJob.applyLink && (
                  <div className="flex gap-2 mt-4">
                    {" "}
                    <button
                      onClick={() => setSelectedJob(null)}
                      className="w-1/2 bg-gray-200 text-black py-2 rounded-lg hover:bg-gray-300 transition text-sm"
                    >
                      {" "}
                      Close it{" "}
                    </button>{" "}
                    <button className="w-1/2 bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition text-sm">
                      {" "}
                      Apply now{" "}
                    </button>{" "}
                  </div>
                )}{" "}
              </div>{" "}
            </div>
          )}{" "}
        </section>{" "}
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-blue-600 text-white shadow-lg md:hidden"
        >
          {" "}
          <ArrowUp size={20} />{" "}
        </button>{" "}
      </main>{" "}
    </div>
  );
}
