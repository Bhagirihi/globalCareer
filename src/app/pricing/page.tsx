"use client";
import Button from "@/components/ui/button";
import { motion } from "framer-motion";
import { plans } from "@/utils/pricing_data";

export default function PricingPlans() {
  return (
    <div className="bg-gradient-to-b from-white to-gray-50 text-gray-900 py-12">
      <div className="max-w-6xl mx-auto text-center">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold mb-2 text-gray-800"
        >
          Pricing Packages
        </motion.h2>
        <p className="text-gray-500 mb-12 text-lg">
          Choose the plan that best fits your needs — flexible, transparent &
          simple.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`rounded-2xl bg-white p-8 relative shadow-lg border hover:shadow-2xl transform transition-all hover:-translate-y-2 ${
                plan.recommended
                  ? "border-purple-500 ring-2 ring-purple-400"
                  : "border-gray-200"
              }`}
            >
              {/* Recommended Tag */}
              {plan.recommended && (
                <span className="absolute top-3 right-3 bg-purple-600 text-white text-xs font-medium px-3 py-1 rounded-full shadow-md">
                  Recommended
                </span>
              )}

              {/* Title & Price */}
              <h3 className="text-xl font-semibold mb-2 text-gray-800">
                {plan.title}
              </h3>
              <p className="text-4xl font-bold mb-6 text-purple-700">
                {plan.price}
                <span className="text-base font-medium text-gray-500 ml-1">
                  /month
                </span>
              </p>

              {/* Features */}
              <ul className="text-left space-y-3 text-gray-700 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <span className="mr-3 text-purple-500 font-bold">✔</span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Button */}
              <Button
                className={`w-full py-3 px-6 rounded-xl font-semibold shadow-md transition-all ${
                  plan.recommended
                    ? "bg-purple-600 text-white hover:bg-purple-700"
                    : "bg-gradient-to-r from-purple-400 to-pink-500 text-white hover:opacity-90"
                }`}
              >
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
