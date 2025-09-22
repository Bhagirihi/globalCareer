"use client";

import React, { useState, useEffect } from "react";
import Head from "next/head";
import { Inter } from "next/font/google";
import { useRouter } from "next/navigation";
import { CircleUserRound, CreditCard, UserCog } from "lucide-react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import getCurrentUser from "@/utils/common/supbase";
import Button from "@/components/ui/button";

const inter = Inter({ subsets: ["latin"] });

export default function Profile() {
  const router = useRouter();
  const supabase = createClientComponentClient();

  const [user, setUser] = useState({
    full_name: "",
    email: "",
    role: "",
    country: "",
    avatar: "",
    subscription: "Pro",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentUserData();
  }, []);

  const getCurrentUserData = async () => {
    try {
      const currentUser = await getCurrentUser();
      if (!currentUser) {
        router.replace("/");
        return;
      }
      setUser({
        full_name: currentUser.full_name || "",
        email: currentUser.email || "",
        role: currentUser.role || "",
        country: currentUser.country || "",
        avatar: currentUser.avatar || "",
        subscription: currentUser.subscription || "Free",
      });
    } catch (error) {
      console.error("[Profile] Error fetching user:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: user.full_name,
          role: user.role,
          avatar: user.avatar,
        })
        .eq("email", user.email);

      if (error) throw error;
      setIsEditing(false);
    } catch (error) {
      console.error("[Profile] Error saving data:", error);
    }
  };

  const handleSubscriptionRedirect = () => {
    router.push("/pricing");
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-600 text-lg sm:text-xl">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-white via-purple-50 to-pink-50 min-h-screen text-gray-900">
      <Head>
        <title>User Profile</title>
        <meta name="theme-color" content="#ffffff" />
        <meta name="color-scheme" content="light" />
      </Head>

      <main className="container mx-auto px-4 sm:px-6 py-12 max-w-4xl">
        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 sm:p-10">
          {/* Header */}
          <div className="flex items-center gap-6">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt="User Avatar"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-purple-200 shadow-md"
              />
            ) : (
              <div className="p-[3px] rounded-full bg-gradient-to-tr from-purple-400 to-pink-400">
                <CircleUserRound
                  size={96}
                  className="rounded-full bg-white p-2 text-purple-500"
                />
              </div>
            )}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
                {user.full_name || "Enter Your Name"}
              </h2>
              <p className="text-gray-500">{user.email}</p>
              <p className="text-gray-500">{user.country}</p>
            </div>
          </div>

          {/* Account Details */}
          <div className="mt-10">
            <div className="flex items-center gap-2 mb-6">
              <UserCog className="text-purple-500" />
              <h3 className="text-xl font-semibold text-gray-800">
                Account Details
              </h3>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-gray-600 text-sm">Full Name</label>
                <input
                  name="full_name"
                  type="text"
                  value={user.full_name}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full bg-gray-50 border border-gray-200 mt-1 px-4 py-2.5 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-300 disabled:opacity-70"
                />
              </div>
              <div>
                <label className="text-gray-600 text-sm">Email</label>
                <input
                  name="email"
                  type="email"
                  value={user.email}
                  disabled
                  className="w-full bg-gray-100 border border-gray-200 mt-1 px-4 py-2.5 rounded-lg text-gray-500 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="text-gray-600 text-sm">Role</label>
                <input
                  name="role"
                  type="text"
                  value={user.role}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full bg-gray-50 border border-gray-200 mt-1 px-4 py-2.5 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-300 disabled:opacity-70"
                />
              </div>
              <div>
                <label className="text-gray-600 text-sm">Location</label>
                <input
                  name="country"
                  type="text"
                  value={user.country}
                  disabled
                  className="w-full bg-gray-100 border border-gray-200 mt-1 px-4 py-2.5 rounded-lg text-gray-500 cursor-not-allowed"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-8">
              {isEditing ? (
                <>
                  <Button
                    onClick={handleSave}
                    className="bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white px-6 py-2 rounded-xl font-semibold shadow-md"
                  >
                    Save
                  </Button>
                  <Button
                    onClick={() => setIsEditing(false)}
                    className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-2 rounded-xl font-semibold shadow-md"
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <Button
                  onClick={() => setIsEditing(true)}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-2 rounded-xl font-semibold shadow-md"
                >
                  Edit Profile
                </Button>
              )}
            </div>
          </div>

          {/* Subscription Section */}
          <div className="mt-12">
            <div className="flex items-center gap-2 mb-6">
              <CreditCard className="text-pink-500" />
              <h3 className="text-xl font-semibold text-gray-800">
                Subscription
              </h3>
            </div>

            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-inner border border-purple-200">
              <div>
                <p className="text-lg font-semibold text-gray-800">
                  Plan:{" "}
                  <span className="text-purple-600 font-bold">
                    {user.subscription}
                  </span>
                </p>
                <p className="text-gray-600 text-sm">
                  Enjoy exclusive premium features with your plan
                </p>
              </div>
              <Button
                onClick={handleSubscriptionRedirect}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-2 rounded-xl font-semibold shadow-md"
              >
                Manage Subscription
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
