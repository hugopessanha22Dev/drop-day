export async function register() {
  // Only run the background job in the Node.js server runtime
  if (process.env.NEXT_RUNTIME === "edge") return;

  const { startRefreshJob } = await import("./jobs/refresh-releases");
  startRefreshJob();
}
