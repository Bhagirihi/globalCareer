import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";

export async function middleware(req: NextRequest) {
    const res = NextResponse.next();
    const supabase = createMiddlewareClient({ req, res });

    const {
        data: { session },
    } = await supabase.auth.getSession();

    const protectedRoutes = ["/jobs", "/profile", "/savedjobs", "/postjob", "/adminDashboard"];
    const path = req.nextUrl.pathname;

    const isProtected = protectedRoutes.some(
        (route) => path === route || path.startsWith(`${route}/`)
    );

    // if (isProtected && !session) {
    //     const redirectUrl = req.nextUrl.clone();
    //     redirectUrl.pathname = "/pricing";
    //     return NextResponse.redirect(redirectUrl);
    // }

    return res;
}

export const config = {
    matcher: [
        "/jobs",
        "/jobs/:path*",
        "/profile",
        "/profile/:path*",
        "/savedjobs",
        "/savedjobs/:path*",
        "/postjob",
        "/postjob/:path*",
        "/adminDashboard",
        "/adminDashboard/:path*"
    ],
};
