"use client";
import React, { useEffect, useState } from "react";
import Head from "next/head";
import AOS from "aos";
import "aos/dist/aos.css";
import { Inter } from "next/font/google";
import { savedJobsData } from "@/utils/saved_jobs_data";
import JobGrid from "@/components/ui/JobsGrid";
import { motion } from "framer-motion";

const inter = Inter({ subsets: ["latin"] });

export default function SavedJobs() {
  const [visibleCount] = useState(12);
  const [displayCount, setDisplayCount] = useState(0);
  const [savedJobs, setSavedJobs] = useState(savedJobsData);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedJob, setSelectedJob] = useState<any | null>(null);

  const totalPages = Math.ceil(savedJobs.length / visibleCount);
  const startIndex = (currentPage - 1) * visibleCount;
  const endIndex = startIndex + visibleCount;
  const paginatedJobs = savedJobs.slice(startIndex, endIndex);

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  useEffect(() => {
    const target = savedJobs.slice(0, visibleCount).length;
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
  }, [visibleCount, savedJobs]);

  const scrollToTop = () => {
    const duration = 1000;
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

  return (
    <div className="bg-gradient-to-br from-white via-gray-50 to-blue-50 text-gray-900 min-h-screen">
      <Head>
        <title>Saved Jobs | CareerHub</title>
        <meta name="theme-color" content="#ffffff" />
        <meta name="color-scheme" content="light" />
      </Head>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 p-6">
        <div className="container mx-auto text-center">
          <h1 className="text-3xl font-bold text-gray-800">⭐ Saved Jobs</h1>
          <p className="text-gray-500 mt-1">
            Review and manage your favorite opportunities
          </p>
        </div>
      </header>

      {/* Main */}
      <main className="container mx-auto px-4 py-10">
        <h1 className="mb-8 text-lg font-semibold text-gray-700">
          Saved Jobs ({displayCount}/{savedJobs.length})
        </h1>

        {isLoading ? (
          <div className="text-center text-gray-500">Loading saved jobs...</div>
        ) : (
          paginatedJobs.length > 0 && (
            <JobGrid
              jobs={paginatedJobs}
              onSelect={(job) => setSelectedJob(job)}
              isSaved={true}
            />
          )
        )}

        {paginatedJobs.length === 0 && !isLoading && (
          <div className="text-center text-gray-500 py-10">
            ❌ No saved jobs. Start exploring and save your favorites!
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-6 flex-wrap">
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

        {/* Scroll to top button */}
        {currentPage > 1 && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 bg-blue-600 p-3 rounded-full shadow-lg text-white hover:bg-blue-700 transition"
          >
            ↑
          </button>
        )}

        {/* Modal */}
        {selectedJob && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="bg-white text-gray-800 rounded-2xl max-w-2xl w-full p-8 relative shadow-2xl"
            >
              <button
                onClick={() => setSelectedJob(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl"
              >
                ✕
              </button>
              <h2 className="text-2xl font-bold mb-2 text-blue-700">
                {selectedJob.title}
              </h2>
              <p className="text-gray-600 mb-4">
                {selectedJob.company} • {selectedJob.location}
              </p>
              <p className="text-gray-700 leading-relaxed">
                {selectedJob.description}
              </p>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}
