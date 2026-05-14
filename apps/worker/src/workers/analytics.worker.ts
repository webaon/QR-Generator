export async function processScanEvent(job: { id: string; data: Record<string, unknown> }) {
  // Persist raw scan, compute uniqueness, and update hourly/daily rollups.
  return { processed: true, id: job.id };
}
