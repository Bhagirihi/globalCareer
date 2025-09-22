// src/app/api/jobs/route.js
/**
 * MigrateMate full scraper API route (Next.js App Router)
 * - Rotates proxies
 * - Iterates all filter combinations (visa x education x intern)
 * - Resumes exactly from last (visa, edu, intern, page) via progress.json
 * - Saves incrementally to jobs.json
 * - Deduplicates by objectID
 */

import fs from "fs";
import path from "path";
import { HttpsProxyAgent } from "https-proxy-agent";

// -----------------------------
// Paths & constants
// -----------------------------
const API_URL = "https://migratemate.co/api/search";

const DATA_DIR = path.join(process.cwd(), "src/utils");
const FILE_PATH = path.join(DATA_DIR, "jobs.json");
const PROGRESS_FILE = path.join(DATA_DIR, "progress.json");

// Adjust if your proxy file lives elsewhere
const PROXY_FILE = path.join(
  process.cwd(),
  "src/app/api/fetcher/Free_Proxy_List.json"
);

// Ensure data dir exists
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// Load proxies (expects array like: [{ ip, port, protocols: ["http"|"https"] }, ...])
const proxies = fs.existsSync(PROXY_FILE)
  ? JSON.parse(fs.readFileSync(PROXY_FILE, "utf-8"))
  : [];

// -----------------------------
// Scrape configuration (tune as needed)
// -----------------------------
const HITS_PER_PAGE = Number(process.env.SCRAPER_HITS_PER_PAGE || 50);
const RETRIES_PER_REQUEST = Number(process.env.SCRAPER_RETRIES || 6);
const PAGE_DELAY_MS = Number(process.env.SCRAPER_PAGE_DELAY_MS || 1500);
const COMBO_DELAY_MS = Number(process.env.SCRAPER_COMBO_DELAY_MS || 3000);

// You can limit the run (useful for testing)
const MAX_COMBOS_PER_RUN = process.env.SCRAPER_MAX_COMBOS
  ? Number(process.env.SCRAPER_MAX_COMBOS)
  : Infinity;

// Facet values (expand if you discover more)
const visaTypes = [
  "H-1B | Global",
  "Green Card",
  "E-3",
  "TN",
  "H-1B1 | Singapore",
  "H-1B1 | Chile",
  "OPT",
  "CPT",
  "J-1",
];

const educationLevels = [
  "High School",
  "Associate's",
  "Bachelor's",
  "Master's",
  "Doctorate",
  "Other",
];

const internships = ["YES", "NO"];

// -----------------------------
// Utilities
// -----------------------------
function getRandomProxy() {
  if (!proxies || proxies.length === 0) return null; // fall back to direct
  const proxy = proxies[Math.floor(Math.random() * proxies.length)];
  const protocol = proxy.protocols?.[0] || "http";
  return `${protocol}://${proxy.ip}:${proxy.port}`;
}

function delay(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

function loadJson(file, fallback) {
  try {
    if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, "utf-8"));
  } catch (e) {
    console.warn(`Failed to read ${file}:`, e.message);
  }
  return fallback;
}

function saveJson(file, data) {
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf-8");
  } catch (e) {
    console.warn(`Failed to write ${file}:`, e.message);
  }
}

function loadExistingJobs() {
  return loadJson(FILE_PATH, []);
}

function saveJobs(jobs) {
  saveJson(FILE_PATH, jobs);
}

function loadProgress() {
  return loadJson(PROGRESS_FILE, {
    visaIndex: 0,
    eduIndex: 0,
    internIndex: 0,
    page: 0,
    combosDone: 0,
  });
}

function saveProgress(progress) {
  saveJson(PROGRESS_FILE, progress);
}

// Simple in-memory set to speed up duplicate detection in current run
const seenIds = new Set();

// Initialize seenIds from existing file to avoid O(n^2) merging
function bootstrapSeenIds(jobs) {
  for (const j of jobs) {
    if (j?.objectID) seenIds.add(String(j.objectID));
  }
}

// -----------------------------
// Core fetch
// -----------------------------
async function fetchJobsFromAPI(
  facetFilters,
  page,
  retries = RETRIES_PER_REQUEST
) {
  const payload = {
    query: "*",
    context: "demo",
    hitsPerPage: HITS_PER_PAGE,
    page,
    facetFilters,
  };

  let lastErr;
  for (let attempt = 1; attempt <= retries; attempt++) {
    const proxyUrl = getRandomProxy();
    const agent = proxyUrl ? new HttpsProxyAgent(proxyUrl) : undefined;

    console.log(
      `🔎 Fetch page=${page} attempt=${attempt}/${retries} via ${
        proxyUrl || "DIRECT"
      } | filters=${JSON.stringify(facetFilters)}`
    );

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        cache: "no-store",
        agent,
      });

      if (!res.ok) {
        // Handle common throttling codes with retry
        if ([408, 425, 429, 500, 502, 503, 504].includes(res.status)) {
          lastErr = new Error(`HTTP ${res.status}`);
        } else {
          // Non-retryable (e.g., 4xx other than 429)
          const text = await res.text().catch(() => "");
          throw new Error(`HTTP ${res.status}: ${text}`);
        }
      } else {
        const json = await res.json();
        return json;
      }
    } catch (err) {
      lastErr = err;
      console.warn(
        `⚠️ Attempt ${attempt}/${retries} failed (${proxyUrl || "DIRECT"}): ${
          err.message
        }`
      );
    }

    // backoff between attempts
    await delay(800 + Math.floor(Math.random() * 600));
  }

  throw lastErr || new Error("Unknown fetch error");
}

// -----------------------------
// Main loop (with resume)
// -----------------------------
async function fetchAllWithResume() {
  let allJobs = loadExistingJobs();
  bootstrapSeenIds(allJobs);

  let progress = loadProgress();

  let combosProcessedThisRun = 0;

  for (let v = progress.visaIndex; v < visaTypes.length; v++) {
    for (
      let e = v === progress.visaIndex ? progress.eduIndex : 0;
      e < educationLevels.length;
      e++
    ) {
      for (
        let i =
          v === progress.visaIndex && e === progress.eduIndex
            ? progress.internIndex
            : 0;
        i < internships.length;
        i++
      ) {
        // Stop early if caller limited combos for this run
        if (combosProcessedThisRun >= MAX_COMBOS_PER_RUN) {
          console.log(
            `⏹️ Reached SCRAPER_MAX_COMBOS (${MAX_COMBOS_PER_RUN}) for this run.`
          );
          saveProgress({
            visaIndex: v,
            eduIndex: e,
            internIndex: i,
            page: progress.page ?? 0,
            combosDone: progress.combosDone + combosProcessedThisRun,
          });
          return { allJobs, stoppedEarly: true };
        }

        const filters = [
          [`visa_types_sponsored:${visaTypes[v]}`],
          [`education_required:${educationLevels[e]}`],
          [`intern_y_n:${internships[i]}`],
        ];

        let page =
          v === progress.visaIndex &&
          e === progress.eduIndex &&
          i === progress.internIndex
            ? progress.page || 0
            : 0;

        console.log(
          `\n🚀 Combination: visa="${visaTypes[v]}", edu="${educationLevels[e]}", intern="${internships[i]}" (start page ${page})`
        );

        // paginate within this combination
        while (true) {
          const data = await fetchJobsFromAPI(filters, page);

          // Defensive checks for Algolia-like response
          const hits = Array.isArray(data?.hits) ? data.hits : [];
          const nbPages =
            typeof data?.nbPages === "number" ? data.nbPages : page + 1;

          if (hits.length === 0) {
            console.log(
              `🧭 No hits on page=${page}; ending this combination. nbPages=${nbPages}`
            );
            break;
          }

          // Deduplicate & append
          let newCount = 0;
          for (const job of hits) {
            const id = String(job.objectID ?? "");
            if (!id) continue;
            if (!seenIds.has(id)) {
              seenIds.add(id);
              allJobs.push(job);
              newCount++;
            }
          }

          if (newCount > 0) {
            saveJobs(allJobs); // incremental save
            console.log(
              `✅ Page ${page}: saved ${newCount} new (total: ${allJobs.length})`
            );
          } else {
            console.log(`ℹ️ Page ${page}: all ${hits.length} were duplicates`);
          }

          page++;

          // Update resume point after each page
          saveProgress({
            visaIndex: v,
            eduIndex: e,
            internIndex: i,
            page,
            combosDone: progress.combosDone + combosProcessedThisRun,
          });

          // Stop paging if we reached last page for this combo
          if (page >= nbPages) break;

          await delay(PAGE_DELAY_MS + Math.floor(Math.random() * 700));
        }

        // Move to next intern option
        combosProcessedThisRun++;
        saveProgress({
          visaIndex: v,
          eduIndex: e,
          internIndex: i + 1,
          page: 0,
          combosDone: progress.combosDone + combosProcessedThisRun,
        });

        await delay(COMBO_DELAY_MS + Math.floor(Math.random() * 800));
      }

      // Move to next education
      saveProgress({
        visaIndex: v,
        eduIndex: e + 1,
        internIndex: 0,
        page: 0,
        combosDone: progress.combosDone + combosProcessedThisRun,
      });
    }

    // Move to next visa
    saveProgress({
      visaIndex: v + 1,
      eduIndex: 0,
      internIndex: 0,
      page: 0,
      combosDone: progress.combosDone + combosProcessedThisRun,
    });
  }

  // Completed all combos
  return { allJobs, stoppedEarly: false };
}

// -----------------------------
// Next.js App Router handler
// -----------------------------
export async function GET() {
  try {
    const start = Date.now();
    const { allJobs, stoppedEarly } = await fetchAllWithResume();
    const durationSec = Math.round((Date.now() - start) / 1000);

    const progress = loadProgress();

    return new Response(
      JSON.stringify(
        {
          message: stoppedEarly
            ? "Run completed (stopped early due to SCRAPER_MAX_COMBOS). Resume later to continue."
            : "All combinations completed.",
          totalSaved: allJobs.length,
          progress,
          runSeconds: durationSec,
          hitsPerPage: HITS_PER_PAGE,
        },
        null,
        2
      ),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    console.error("❌ GET /api/jobs error:", err);
    return new Response(
      JSON.stringify({ error: err.message || String(err) }, null, 2),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
