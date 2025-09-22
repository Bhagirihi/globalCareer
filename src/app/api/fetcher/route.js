// src/app/api/jobs/route.js
import fs from "fs";
import path from "path";
import { HttpsProxyAgent } from "https-proxy-agent";

const API_URL = "https://migratemate.co/api/search";
const FILE_PATH = path.join(process.cwd(), "src/utils/jobs.json");
const PROXY_FILE = path.join(
  process.cwd(),
  "src/app/api/fetcher/Free_Proxy_List.json"
);

// Load proxies once
const proxies = JSON.parse(fs.readFileSync(PROXY_FILE, "utf-8"));

function getRandomProxy() {
  const proxy = proxies[Math.floor(Math.random() * proxies.length)];
  return `${proxy.protocols[0]}://${proxy.ip}:${proxy.port}`;
}

async function fetchJobsFromAPI(page = 0, hitsPerPage = 50, retries = 5) {
  const payload = {
    query: "*",
    context: "demo",
    hitsPerPage,
    page,
    facetFilters: [["intern_y_n:NO"]],
  };

  for (let attempt = 1; attempt <= retries; attempt++) {
    const proxyUrl = getRandomProxy();
    const agent = new HttpsProxyAgent(proxyUrl);
    console.log(`📡 Using proxy ${proxyUrl} for page ${page}`); // <-- log here

    console.log(
      `Fetching page ${page} using proxy: ${proxyUrl} (Attempt ${attempt})`
    );

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        cache: "no-store",
        agent,
      });

      if (!response.ok) throw new Error(`Status: ${response.status}`);

      return await response.json();
    } catch (err) {
      console.warn(`Proxy ${proxyUrl} failed: ${err.message}`);
      if (attempt === retries)
        throw new Error(`All proxies failed for page ${page}`);
    }
  }
}

async function fetchAllJobs() {
  let page = 0;
  let allJobs = [];
  let hasMore = true;

  while (hasMore) {
    const data = await fetchJobsFromAPI(page);
    console.log("hits", data.hits.length, page, data);
    if (!data.hits || data.hits.length === 0) break;

    allJobs.push(...data.hits);
    page++;
    hasMore = page < data.nbPages;
  }

  return allJobs;
}

function loadExistingJobs() {
  if (fs.existsSync(FILE_PATH)) {
    return JSON.parse(fs.readFileSync(FILE_PATH, "utf-8"));
  }
  return [];
}

function saveJobs(jobs) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(jobs, null, 2), "utf-8");
}

export async function GET() {
  try {
    const existingJobs = loadExistingJobs();
    const newJobs = await fetchAllJobs();

    // Merge old + new without duplicates
    const mergedJobs = [
      ...existingJobs,
      ...newJobs.filter(
        (job) =>
          !existingJobs.some((oldJob) => oldJob.objectID === job.objectID)
      ),
    ];

    saveJobs(mergedJobs);

    return new Response(
      JSON.stringify({
        message: "Jobs fetched & stored successfully",
        total: mergedJobs.length,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
