"use client";

import { useState } from "react";
import { Bookmark, MapPin } from "lucide-react";
import Image from "next/image";

interface Job {
  id: number;
  logo?: string;
  company: string;
  date: string;
  title: string;
  tags: string[];
  salary: string;
  location: string;
  promotional?: boolean; // ✅ New field
}

interface JobGridProps {
  jobs: Job[];
  onSelect: (job: Job) => void;
  isSaved: boolean;
}

export default function JobsGrid({ jobs, onSelect, isSaved }: JobGridProps) {
  console.log("job Inside", jobs);
  // ✅ Sort so promotional jobs come first
  const sortedJobs = [...jobs].sort((a, b) => {
    if (a.promotional && !b.promotional) return -1;
    if (!a.promotional && b.promotional) return 1;
    return 0;
  });

  const formatSalary = (salary: string | number) => {
    if (!salary) return "";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(salary));
  };

  const initialSavedIds = isSaved ? jobs.map((job) => job.id) : [];
  const [savedJobs, setSavedJobs] = useState<number[]>(initialSavedIds);

  const toggleSave = (id: number) => {
    setSavedJobs((prev) =>
      prev.includes(id) ? prev.filter((jobId) => jobId !== id) : [...prev, id]
    );
  };

  const tagColors = [
    "bg-blue-100 text-blue-800",
    "bg-green-100 text-green-800",
    "bg-yellow-100 text-yellow-800",
    "bg-pink-100 text-pink-800",
    "bg-purple-100 text-purple-800",
    "bg-red-100 text-red-800",
  ];

  const Tag = ({ label, index }: { label: string; index: number }) => (
    <span
      className={`text-xs px-3 py-1 rounded-full ${
        tagColors[index % tagColors.length]
      }`}
    >
      {label}
    </span>
  );

  return (
    <div className="w-full">
      <div
        className={`grid grid-cols-1 gap-6 ${
          jobs.length > 1 ? "md:grid-cols-2 xl:grid-cols-2" : "md:grid-cols-1"
        }`}
      >
        {sortedJobs.map((job) => {
          const logoUrl =
            job.logo || `https://logo.clearbit.com/${job.company}.com`;

          // Dummy visa types for now
          const dummyVisaTypes = job.visa_types || [
            "H-1B",
            "O-1",
            "Green Card Sponsorship",
          ];

          return (
            <div
              key={job.id}
              className={`rounded-xl p-6  shadow-md hover:shadow-lg transition relative border-2 border-blue-200
              ${
                job.promotional
                  ? "border-2 border-yellow-400 bg-gradient-to-br from-orange-100 to-red-100"
                  : "border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50"
              }
            `}
            >
              {/* Promotional Badge */}
              {job.promotional && (
                <span className="absolute top-2 left-2  bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs px-2 py-1 rounded-full">
                  PROMOTED
                </span>
              )}

              {/* Save Button */}
              <button
                onClick={() => toggleSave(job.id)}
                className="absolute top-4 right-4 text-gray-400 hover:text-black"
                aria-label="Save job"
              >
                <Bookmark
                  size={18}
                  fill={savedJobs.includes(job.id) ? "#000" : "none"}
                />
              </button>

              {/* Logo + Company Info */}
              <div
                className={`mb-4 flex items-center gap-3 ${
                  job.promotional ? "mt-4" : "mt-0"
                }`}
              >
                <div className="bg-gray-100 relative w-12 h-12 rounded-full overflow-hidden">
                  <Image src={logoUrl} alt={job.company} fill unoptimized />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-black">
                    {job.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span className="font-medium text-black">
                      {job.company}
                    </span>
                    <MapPin size={14} /> {job.location}
                  </div>
                </div>
              </div>

              {/* Job Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {job.tags.map((tag, idx) => (
                  <Tag key={idx} label={tag} index={idx} />
                ))}
              </div>

              {/* Salary */}
              <p className="text-lg text-black font-semibold flex items-center gap-1 mb-3">
                {formatSalary(job.min_salary)} - {formatSalary(job.max_salary)}{" "}
                {job.salary}
              </p>

              {/* Job Sponsored (Visa Types) */}
              <div className="flex flex-wrap gap-2 mb-4">
                {dummyVisaTypes.map((visa, idx) => (
                  <Tag key={idx} label={visa} index={idx + 3} />
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => onSelect(job)}
                  className="w-1/2 bg-gray-200 text-black py-2 rounded-lg hover:bg-gray-300 transition text-sm"
                >
                  Details
                </button>
                <button className="w-1/2 bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition text-sm">
                  Apply now
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
