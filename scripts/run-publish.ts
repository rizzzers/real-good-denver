/**
 * run-publish.ts
 *
 * Cron entry point. Finds the next pending post in the queue (respecting seasonal rules),
 * runs draft-post then publish-post end-to-end, logs everything.
 *
 * Usage: npx tsx scripts/run-publish.ts [--dry-run]
 */

import { execSync } from "child_process";
import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface QueueEntry {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  scheduledFor: string | null;
  status: "pending" | "published" | "failed";
  season: "spring" | "summer" | "fall" | "winter" | null;
  publishedAt?: string;
  /** Optional window (YYYY-MM-DD, inclusive, Denver dates) for timely posts. */
  notBefore?: string;
  notAfter?: string;
}

// ---------------------------------------------------------------------------
// Seasonal gate
// ---------------------------------------------------------------------------

function getCurrentSeason(date: Date): "spring" | "summer" | "fall" | "winter" {
  const month = date.getMonth(); // 0-indexed: Jan=0, Dec=11
  if (month >= 2 && month <= 4) return "spring";
  if (month >= 5 && month <= 7) return "summer";
  if (month >= 8 && month <= 10) return "fall";
  return "winter";
}

function denverDateStr(date: Date): string {
  // en-CA formats as YYYY-MM-DD
  return date.toLocaleDateString("en-CA", { timeZone: "America/Denver" });
}

function isEntrySchedulable(entry: QueueEntry, today: Date): boolean {
  const d = denverDateStr(today);
  if (entry.notBefore && d < entry.notBefore) return false;
  if (entry.notAfter && d > entry.notAfter) return false;
  if (!entry.season) return true; // non-seasonal: always eligible
  const season = getCurrentSeason(today);
  return entry.season === season;
}

/**
 * Pick order: entries with a date window that closes soonest go first (so a
 * holiday post never misses its window), then everything else in queue order.
 */
function eligibleEntries(queue: QueueEntry[], today: Date): QueueEntry[] {
  const eligible = queue.filter(
    (e) => e.status === "pending" && isEntrySchedulable(e, today)
  );
  const timed = eligible
    .filter((e) => e.notAfter)
    .sort((a, b) => a.notAfter!.localeCompare(b.notAfter!));
  const rest = eligible.filter((e) => !e.notAfter);
  return [...timed, ...rest];
}

const MAX_ATTEMPTS_PER_RUN = 3;

// ---------------------------------------------------------------------------
// Logging
// ---------------------------------------------------------------------------

function createLogger(slug: string): (msg: string) => void {
  const logsDir = path.join(__dirname, "logs");
  if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir, { recursive: true });

  const dateStr = new Date().toISOString().split("T")[0];
  const logFile = path.join(logsDir, `${dateStr}.log`);

  return (msg: string) => {
    const line = `[${new Date().toISOString()}] ${msg}`;
    console.log(line);
    fs.appendFileSync(logFile, line + "\n");
  };
}

// ---------------------------------------------------------------------------
// Exec with logging
// ---------------------------------------------------------------------------

function runScript(
  scriptName: string,
  args: string[],
  log: (msg: string) => void
): void {
  const scriptsDir = __dirname;
  const cmd = `npx tsx "${path.join(scriptsDir, scriptName)}" ${args.join(" ")}`;
  log(`Running: ${cmd}`);
  try {
    const output = execSync(cmd, {
      cwd: path.join(__dirname, ".."),
      env: { ...process.env },
      encoding: "utf-8",
    });
    output.split("\n").forEach((line) => line && log(`  ${line}`));
  } catch (err: any) {
    const msg = err?.stdout || err?.stderr || String(err);
    msg.split("\n").forEach((line: string) => line && log(`  ERROR: ${line}`));
    throw err;
  }
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  // Catch-up runs pass this so a second daily cron only publishes when the
  // primary run did not (e.g. GitHub dropped or badly delayed the first job).
  const skipIfPublishedToday = process.argv.includes("--skip-if-published-today");
  const today = new Date();

  const queuePath = path.join(__dirname, "best-of-denver-queue.json");
  const queue: QueueEntry[] = JSON.parse(fs.readFileSync(queuePath, "utf-8"));

  const log = createLogger("run");

  if (skipIfPublishedToday) {
    const todayStr = today.toISOString().split("T")[0];
    const already = queue.find(
      (e) => e.status === "published" && e.publishedAt?.split("T")[0] === todayStr
    );
    if (already) {
      log(
        `Catch-up run: "${already.title}" already published today ` +
          `(${already.publishedAt}). Nothing to do.`
      );
      process.exit(0);
    }
    log("Catch-up run: nothing published yet today. Proceeding with publish.");
  }

  const candidates = eligibleEntries(queue, today);

  if (candidates.length === 0) {
    const season = getCurrentSeason(today);
    log(
      `No eligible pending posts found. Current season: ${season}. ` +
        `Seasonal or date-windowed posts outside their window are skipped. Queue may be exhausted.`
    );
    process.exit(0);
  }

  if (dryRun) log("DRY RUN MODE: git push will be skipped.");

  // If one post fails (bad candidates, API hiccup), try the next eligible one
  // instead of leaving the whole schedule blocked behind it. Failed entries
  // stay "pending" so a transient error doesn't permanently skip them.
  for (const next of candidates.slice(0, MAX_ATTEMPTS_PER_RUN)) {
    log(
      `Selected: "${next.title}" (slug: ${next.slug}, season: ${next.season ?? "any"}` +
        `${next.notAfter ? `, window ends ${next.notAfter}` : ""})`
    );
    try {
      log("--- Step 1: Draft ---");
      runScript("draft-post.ts", [next.slug], log);

      log("--- Step 2: Publish ---");
      const publishArgs = [next.slug];
      if (dryRun) publishArgs.push("--dry-run");
      runScript("publish-post.ts", publishArgs, log);

      log(`--- Done: "${next.title}" published successfully. ---`);
      return;
    } catch {
      log(`--- FAILED: "${next.title}" encountered an error. See above. Trying next eligible post. ---`);
    }
  }

  log(`--- All attempted posts failed this run. ---`);
  process.exit(1);
}

main().catch((err) => {
  console.error("[run-publish] Fatal:", err);
  process.exit(1);
});
