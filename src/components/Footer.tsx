// components/Footer.jsx
"use client";

import { Facebook, Twitter, Youtube, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white pt-12 pb-6 px-6 sm:px-10 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">AbroadCareers</h2>
          <p className="text-zinc-300 mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed velit
            tempore obcaecati excepturi, voluptatem, odio deserunt.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="bg-blue-600 p-2 rounded-full">
              <Facebook className="w-5 h-5 text-white" />
            </a>
            <a href="#" className="bg-gray-700 p-2 rounded-full">
              <Twitter className="w-5 h-5 text-white" />
            </a>
            <a href="#" className="bg-red-600 p-2 rounded-full">
              <Youtube className="w-5 h-5 text-white" />
            </a>
            <a href="#" className="bg-gray-500 p-2 rounded-full">
              <Instagram className="w-5 h-5 text-white" />
            </a>
          </div>
        </div>

        {/* About Us */}
        <div>
          <h3 className="text-xl font-semibold mb-4">About Us</h3>
          <ul className="space-y-2 text-zinc-400">
            <li>
              <a href="/jobs">Job</a>
            </li>
            <li>
              <a href=".postjob">Post Jobs</a>
            </li>
            <li>
              <a href="/privacy">Privacy & Police</a>
            </li>
            <li>
              <a href="/termscondition">Terms & Condition</a>
            </li>

            <li>
              <a href="/contact">Contact us</a>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        {/* <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li>
              <a href="#">All Job</a>
            </li>
            <li>
              <a href="#">Job Details</a>
            </li>
            <li>
              <a href="#">How To Apply</a>
            </li>
            <li>
              <a href="#">Resume</a>
            </li>
          </ul>
        </div> */}
        <div className="">
          <h4 className="text-xl font-semibold mb-2">Get in Touch</h4>
          <p className="text-zinc-400">+01234567</p>
          <p className="text-zinc-400">example@gmail.com</p>
          <p className="text-zinc-400">India</p>
        </div>
      </div>

      {/* Contact Section */}
      {/* <div className="mt-12 border-t border-gray-700 pt-6">
        <h4 className="text-xl font-semibold mb-2">Get in Touch</h4>
        <p className="text-gray-400">+01234567</p>
        <p className="text-gray-400">example@gmail.com</p>
        <p className="text-gray-400">India</p>
      </div> */}
    </footer>
  );
}
