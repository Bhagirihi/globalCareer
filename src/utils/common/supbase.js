import { supabase } from "@/lib/supabaseClient";

const getCurrentUser = async () => {
  try {
    // Step 1: Get authenticated user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError) throw authError;
    if (!user) return null;

    // Step 2: Get profile from "profiles" table
    const { data: userProfile, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("email", user.email)
      .maybeSingle();

    if (profileError) throw profileError;
    if (!userProfile) return [null, null];

    // Step 3: Get IP location from "ip_locations" table (if ip_id exists)
    let ipLocation = null;
    if (userProfile.ip_id) {
      const { data: ipData, error: ipError } = await supabase
        .from("ip_locations")
        .select("*")
        .eq("id", userProfile.ip_id)
        .maybeSingle();

      if (ipError) throw ipError;
      ipLocation = ipData || null;
    }

    return {
      ...userProfile,
      ...ipLocation,
    };
  } catch (error) {
    console.error("Error fetching current user details:", error.message);
    return [null, null];
  }
};

export default getCurrentUser;
