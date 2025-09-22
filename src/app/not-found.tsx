// src/app/not-found.tsx

"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center bg-gray-100 text-gray-800 p-6">
      <div className="text-center max-w-xl">
        <h1 className="text-7xl font-bold text-blue-600 mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-2">Job Not Found</h2>
        <p className="text-lg text-gray-600 mb-6">
          Oops! The page you’re looking for doesn’t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center px-5 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </Link>
      </div>
      <div className="mt-10">
        <img
          src="https://illustrations.popsy.co/gray/job-hunt.svg"
          alt="404 Illustration"
          className="max-w-md w-full"
        />
      </div>
    </main>
  );
}
