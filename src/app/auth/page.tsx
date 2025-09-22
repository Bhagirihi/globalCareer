"use client";

import { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Linkedin, CircleUser } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function LoginPage() {
  const [step, setStep] = useState<"login" | "otp">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [full_name, setFull_name] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState<{
    email?: string;
    password?: string;
    otp?: string;
    full_name?: string;
    role?: string;
  }>({});
  const router = useRouter();

  const otpDigits = 6;
  const otpRefs = Array.from({ length: otpDigits }, () =>
    useRef<HTMLInputElement>(null)
  );
  const [otpValues, setOtpValues] = useState<string[]>(
    Array(otpDigits).fill("")
  );

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // ===== OTP Handling =====
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otpValues];
    newOtp[index] = value;
    setOtpValues(newOtp);
    if (value && index < otpDigits - 1) otpRefs[index + 1].current?.focus();
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otpValues[index] && index > 0) {
      otpRefs[index - 1].current?.focus();
    }
  };

  // ===== Login Step =====
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});
    setLoading(true);

    // Email validation
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormErrors((prev) => ({ ...prev, email: "Enter a valid email." }));
      setLoading(false);
      return;
    }
    // Password validation
    if (!password.trim() || password.length < 8) {
      setFormErrors((prev) => ({
        ...prev,
        password: "Password must be at least 8 characters.",
      }));
      setLoading(false);
      return;
    }

    // Check if user exists
    const { data: userCheck, error: checkError } = await supabase
      .from("profiles")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (checkError) {
      setFormErrors((prev) => ({ ...prev, email: checkError.message }));
      setLoading(false);
      return;
    }
    console.log("userCheck", userCheck ? true : false);
    let authError;
    if (userCheck) {
      // Existing user → login directly
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      authError = error;

      // Login success
      return router.push("/jobs");
    } else {
      // New user → signup then OTP
      const { error } = await supabase.auth.signUp({ email, password });
      authError = error;

      // 2. Wait 500ms before sending OTP
      setTimeout(async () => {
        const { error: otpError } = await supabase.auth.signInWithOtp({
          email,
          options: { shouldCreateUser: true },
          type: "email",
        });

        if (otpError) {
          setFormErrors((prev) => ({ ...prev, email: otpError.message }));
          setLoading(false);
          return;
        }

        // 3. Show OTP step
        setStep("otp");
        setLoading(false);
      }, 500);
    }

    if (authError) {
      setFormErrors((prev) => ({ ...prev, email: authError.message }));
      setLoading(false);
      return;
    }

    setLoading(false);
  };

  // ===== OTP Step =====
  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});

    // Validate full name
    if (!full_name.trim() || full_name.length < 2) {
      setFormErrors((prev) => ({
        ...prev,
        full_name: "Enter a valid full name.",
      }));
      return;
    }

    // Validate role
    if (!role.trim() || role.length < 2) {
      setFormErrors((prev) => ({ ...prev, role: "Enter a valid role." }));
      return;
    }

    // Validate OTP
    const cleanedOtp = otpValues.join("").trim();
    if (cleanedOtp.length !== otpDigits) {
      setFormErrors((prev) => ({
        ...prev,
        otp: "Enter a valid 6-digit OTP.",
      }));
      return;
    }

    const ipData = Cookies.get("ip_location");
    let parsedIp = "";
    if (ipData) {
      try {
        const parsed = JSON.parse(ipData);
        parsedIp = parsed?.id || "";
      } catch {}
    }

    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: cleanedOtp,
      type: "email",
    });

    if (error) {
      setFormErrors((prev) => ({ ...prev, otp: error.message }));
      return;
    }
    if (!error && data?.user) {
      await supabase
        .from("profiles")
        .update({
          full_name,
          role,
          ip_id: parsedIp,
        })
        .eq("id", data.user.id); // Make sure `profiles.id` matches `auth.users.id`
    }

    router.push("/jobs");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-900 text-white px-4 py-16 flex justify-center items-center">
      <div className="max-w-md w-full bg-gray-900 p-8 rounded-xl shadow-lg space-y-8">
        <h2
          data-aos="fade-down"
          className="text-3xl font-bold text-center text-white"
        >
          {step === "login" ? "Welcome to AbroadCareers" : "Verify OTP"}
        </h2>

        {step === "login" ? (
          <form
            data-aos="fade-up"
            onSubmit={handleLoginSubmit}
            className="space-y-6"
          >
            {/* Email */}
            <div>
              <label className="block mb-2 text-sm text-gray-300">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@AbroadCareers.career"
                className="w-full px-4 py-3 rounded-md bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
              {formErrors.email && (
                <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 text-sm text-gray-300">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-md bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                minLength={8}
              />
              {formErrors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {formErrors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition"
              disabled={loading}
            >
              {loading ? "Processing..." : "Continue"}
            </button>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <div className="flex-grow border-t border-gray-600" /> or{" "}
              <div className="flex-grow border-t border-gray-600" />
            </div>

            <div className="grid gap-4">
              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 bg-white text-black font-medium py-3 px-6 rounded-md transition hover:opacity-90"
              >
                <CircleUser className="text-xl" /> Continue with Google
              </button>
              {typeof window !== "undefined" &&
                window.location.hostname !== "localhost" && (
                  <button
                    type="button"
                    className="w-full flex items-center justify-center gap-2 bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition hover:bg-blue-800"
                  >
                    <Linkedin className="text-xl" /> Continue with LinkedIn
                  </button>
                )}
            </div>
          </form>
        ) : (
          <form
            data-aos="fade-up"
            onSubmit={handleOtpSubmit}
            className="space-y-6"
          >
            {/* Full Name */}
            <div>
              <label className="block mb-2 text-sm text-gray-300">Name</label>
              <input
                type="text"
                value={full_name}
                onChange={(e) => setFull_name(e.target.value)}
                placeholder="User"
                className="w-full px-4 py-3 rounded-md bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
              {formErrors.full_name && (
                <p className="text-red-500 text-sm mt-1">
                  {formErrors.full_name}
                </p>
              )}
            </div>

            {/* Role */}
            <div>
              <label className="block mb-2 text-sm text-gray-300">Role</label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Role"
                className="w-full px-4 py-3 rounded-md bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
              {formErrors.role && (
                <p className="text-red-500 text-sm mt-1">{formErrors.role}</p>
              )}
            </div>

            {/* OTP */}
            <div>
              <label className="block mb-3 text-sm text-gray-300">
                Enter OTP
              </label>
              <div className="flex space-x-3 justify-center">
                {otpValues.map((digit, index) => (
                  <input
                    key={index}
                    ref={otpRefs[index]}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-12 h-12 text-center text-xl font-semibold rounded-md bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                ))}
              </div>
              {formErrors.otp && (
                <p className="text-red-500 text-sm mt-2">{formErrors.otp}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition"
            >
              Verify & Continue
            </button>

            <button
              type="button"
              onClick={() => {
                setPassword("");
                setStep("login");
              }}
              className="w-full text-center text-gray-400 text-sm hover:underline"
            >
              Go back to login
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
