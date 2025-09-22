// generate-jobboard-structure.js
const fs = require("fs");
const path = require("path");

const folders = [
  "src/app",
  "src/app/jobs",
  "src/app/jobs/[slug]",
  "src/app/login",
  "src/app/register",
  "src/app/dashboard",
  "src/app/dashboard/new",
  "src/app/api/auth",
  "src/app/api/jobs",
  "src/components",
  "src/lib",
  "public",
  "styles",
];

const files = {
  "src/app/layout.tsx": `
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
  `,
  "src/app/page.tsx": `
export default function HomePage() {
  return <main>Welcome to the Job Listing Site</main>;
}
  `,
  "src/app/jobs/page.tsx": `
export default function JobListPage() {
  return <div>All Jobs</div>;
}
  `,
  "src/app/jobs/[slug]/page.tsx": `
export default function JobDetailPage({ params }) {
  return <div>Job Detail: {params.slug}</div>;
}
  `,
  "src/app/login/page.tsx": `
export default function LoginPage() {
  return <div>Login Page</div>;
}
  `,
  "src/app/register/page.tsx": `
export default function RegisterPage() {
  return <div>Register Page</div>;
}
  `,
  "src/app/dashboard/page.tsx": `
export default function DashboardPage() {
  return <div>Employer Dashboard</div>;
}
  `,
  "src/app/dashboard/new/page.tsx": `
export default function PostJobPage() {
  return <div>Post a New Job</div>;
}
  `,
  "src/app/api/jobs/route.js": `
export async function GET() {
  return new Response(JSON.stringify({ jobs: [] }), { status: 200 });
}

export async function POST(req) {
  const data = await req.json();
  return new Response(JSON.stringify({ success: true, job: data }), { status: 201 });
}
  `,
  "src/components/JobCard.tsx": `
export default function JobCard({ title, company }) {
  return (
    <div className="border p-4 rounded shadow">
      <h2 className="text-xl font-bold">{title}</h2>
      <p>{company}</p>
    </div>
  );
}
  `,
  "src/lib/api.js": `
export async function fetchJobs() {
  const res = await fetch("/api/jobs");
  return res.json();
}
  `,
  "styles/globals.css": `
@tailwind base;
@tailwind components;
@tailwind utilities;
  `,
};

// Create folders
folders.forEach((folder) => {
  fs.mkdirSync(folder, { recursive: true });
});

// Create files
Object.entries(files).forEach(([filePath, content]) => {
  fs.writeFileSync(filePath, content.trim());
});

console.log("✅ Project structure created.");
