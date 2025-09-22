export async function fetchJobs() {
  const res = await fetch("/api/jobs");
  return res.json();
}

export async function scraperJobs() {
  const res = await fetch("/api/fetcher");
  return res.json();
}
