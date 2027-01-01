import fs from "node:fs";
import path from "node:path";

const IST_OFFSET_MS = 330 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const EVENING_CUTOFF_MINUTES = 19 * 60;
const MAX_CATCHUP_DAYS = 3;

function parseArgs(argv) {
  const opts = {
    repoRoot: process.cwd(),
    date: null,
    dryRun: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--repo-root" && argv[i + 1]) {
      opts.repoRoot = path.resolve(argv[i + 1]);
      i += 1;
    } else if (arg === "--date" && argv[i + 1]) {
      opts.date = argv[i + 1].trim() || null;
      i += 1;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    }
  }
  return opts;
}

function formatUtcDate(utcMs) {
  const d = new Date(utcMs);
  const y = String(d.getUTCFullYear()).padStart(4, "0");
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseDateToUtcMs(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    throw new Error(`Invalid date format: ${dateStr} (expected YYYY-MM-DD)`);
  }
  const [y, m, d] = dateStr.split("-").map(Number);
  const ms = Date.UTC(y, m - 1, d);
  if (formatUtcDate(ms) !== dateStr) {
    throw new Error(`Invalid calendar date: ${dateStr}`);
  }
  return ms;
}

/** Return calendar dates and time-of-day in Asia/Kolkata (UTC+05:30, no DST). */
function getIstContext(now = new Date()) {
  const ist = new Date(now.getTime() + IST_OFFSET_MS);
  const todayMs = Date.UTC(
    ist.getUTCFullYear(),
    ist.getUTCMonth(),
    ist.getUTCDate()
  );

  return {
    today: formatUtcDate(todayMs),
    yesterday: formatUtcDate(todayMs - DAY_MS),
    minutesOfDay: ist.getUTCHours() * 60 + ist.getUTCMinutes(),
  };
}

function setGithubOutput(values) {
  const outputFile = process.env.GITHUB_OUTPUT;
  if (!outputFile) return;
  const lines = Object.entries(values).map(([k, v]) => {
    const clean = String(v).replace(/[\r\n]+/g, " ").trim();
    return `${k}=${clean}`;
  });
  fs.appendFileSync(outputFile, `${lines.join("\n")}\n`, "utf8");
}

function extractTitle(markdown, fallbackSlug) {
  const match = markdown.match(/^#\s+(.+)$/m);
  if (match) return match[1].trim();
  return fallbackSlug
    .replace(/\.md$/i, "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function getExistingNoteDates(dailyDir) {
  if (!fs.existsSync(dailyDir)) return [];
  const dates = new Set();
  for (const name of fs.readdirSync(dailyDir)) {
    const match = name.match(/^(\d{4}-\d{2}-\d{2})-.+\.md$/);
    if (match) dates.add(match[1]);
  }
  return Array.from(dates).sort();
}

function getQueuedFiles(upcomingDir) {
  if (!fs.existsSync(upcomingDir)) return [];
  return fs
    .readdirSync(upcomingDir)
    .filter((name) => name.endsWith(".md") && name.toLowerCase() !== "readme.md")
    .sort((a, b) => {
      const numA = parseInt(a, 10);
      const numB = parseInt(b, 10);
      if (!Number.isNaN(numA) && !Number.isNaN(numB) && numA !== numB) {
        return numA - numB;
      }
      return a.localeCompare(b, "en");
    });
}

/**
 * Determine which IST date(s) should be published.
 * Before 19:00 IST on scheduled runs, target at most yesterday so a cron delayed
 * past IST midnight (18:30 UTC) credits yesterday instead of stealing today's slot.
 */
function resolveTargetDates({ dailyDir, explicitDate, eventName }) {
  if (explicitDate) {
    parseDateToUtcMs(explicitDate);
    return [explicitDate];
  }

  const ist = getIstContext();
  const isScheduled = eventName === "schedule";
  const endDate =
    isScheduled && ist.minutesOfDay < EVENING_CUTOFF_MINUTES
      ? ist.yesterday
      : ist.today;

  const existingDates = getExistingNoteDates(dailyDir);
  if (existingDates.length === 0) {
    return [endDate];
  }

  const latestDate = existingDates[existingDates.length - 1];
  if (endDate <= latestDate) {
    return [];
  }

  const startMs = Math.max(
    parseDateToUtcMs(latestDate) + DAY_MS,
    parseDateToUtcMs(endDate) - (MAX_CATCHUP_DAYS - 1) * DAY_MS
  );
  const endMs = parseDateToUtcMs(endDate);
  const targets = [];

  for (let ms = startMs; ms <= endMs; ms += DAY_MS) {
    targets.push(formatUtcDate(ms));
  }
  return targets;
}

function updateDailyReadme(readmePath, dateStr, title, targetFilename) {
  const header = [
    "# Daily Networking Study Notes",
    "",
    "Daily notes covering core computer networking concepts, protocols, Linux/firewall basics, and practical commands.",
    "",
    "| Date | Topic | File |",
    "| --- | --- | --- |",
  ].join("\n");

  const content = fs.existsSync(readmePath)
    ? fs.readFileSync(readmePath, "utf8")
    : `${header}\n`;

  const lines = content
    .replace(/\r\n/g, "\n")
    .split("\n")
    .filter(
      (line) =>
        !line.includes("*(Upcoming daily entries will be added here)*")
    );

  const row = `| ${dateStr} | ${title} | [${targetFilename}](./${targetFilename}) |`;
  const alreadyLinked = lines.some(
    (line) => line.includes(`./${targetFilename}`) || line.startsWith(`| ${dateStr} |`)
  );

  if (!alreadyLinked) {
    while (lines.length > 0 && lines[lines.length - 1].trim() === "") {
      lines.pop();
    }
    lines.push(row);
  }

  return `${lines.join("\n")}\n`;
}

function publishForDate({
  dailyDir,
  upcomingDir,
  readmePath,
  targetDate,
  dryRun,
  dryRunUsed,
}) {
  const existing = fs
    .readdirSync(dailyDir)
    .find((name) => name.startsWith(`${targetDate}-`) && name.endsWith(".md"));

  if (existing) {
    console.log(`Daily note for ${targetDate} already exists (${existing}). Skipping.`);
    return null;
  }

  const queuedFiles = getQueuedFiles(upcomingDir).filter(
    (name) => !dryRunUsed.has(name)
  );
  if (queuedFiles.length === 0) {
    console.log("No upcoming notes remaining in upcoming-notes/. Skipping.");
    return null;
  }

  const nextFile = queuedFiles[0];
  const srcPath = path.join(upcomingDir, nextFile);
  const slugName = nextFile.replace(/^\d+-/, "");
  const targetFilename = `${targetDate}-${slugName}`;
  const targetPath = path.join(dailyDir, targetFilename);

  if (fs.existsSync(targetPath)) {
    console.log(`Target file ${targetFilename} already exists. Skipping.`);
    return null;
  }

  const rawMarkdown = fs.readFileSync(srcPath, "utf8").replace(/\r\n/g, "\n");
  const title = extractTitle(rawMarkdown, slugName);
  const updatedMarkdown = rawMarkdown.replace(
    /^(\*\*Date:\*\*)\s*PENDING/m,
    `$1 ${targetDate}`
  );

  if (!dryRun) {
    const updatedReadme = updateDailyReadme(
      readmePath,
      targetDate,
      title,
      targetFilename
    );
    fs.writeFileSync(targetPath, updatedMarkdown, "utf8");
    fs.writeFileSync(readmePath, updatedReadme, "utf8");
    fs.unlinkSync(srcPath);
  } else {
    dryRunUsed.add(nextFile);
  }

  console.log(`Prepared daily note: ${targetFilename} (${title})`);
  return {
    file: `daily-notes/${targetFilename}`,
    title,
    date: targetDate,
  };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const dailyDir = path.join(opts.repoRoot, "daily-notes");
  const upcomingDir = path.join(opts.repoRoot, "upcoming-notes");
  const readmePath = path.join(dailyDir, "README.md");

  fs.mkdirSync(dailyDir, { recursive: true });

  if (!fs.existsSync(upcomingDir)) {
    console.log("No upcoming-notes directory found. Skipping.");
    setGithubOutput({ changed: "false" });
    return;
  }

  const eventName = process.env.GITHUB_EVENT_NAME || "manual";
  const targetDates = resolveTargetDates({
    dailyDir,
    explicitDate: opts.date,
    eventName,
  });

  if (targetDates.length === 0) {
    console.log("Daily notes are already up to date. Skipping.");
    setGithubOutput({ changed: "false" });
    return;
  }

  const dryRunUsed = new Set();
  const published = [];

  for (const targetDate of targetDates) {
    const entry = publishForDate({
      dailyDir,
      upcomingDir,
      readmePath,
      targetDate,
      dryRun: opts.dryRun,
      dryRunUsed,
    });
    if (entry) published.push(entry);
  }

  if (published.length === 0) {
    setGithubOutput({ changed: "false" });
    return;
  }

  const latest = published[published.length - 1];
  const commitMessage =
    published.length === 1
      ? `Add daily networking note: ${latest.title} (${latest.date})`
      : `Add daily networking notes (${published[0].date} to ${latest.date})`;

  setGithubOutput({
    changed: "true",
    note_file: latest.file,
    note_title: latest.title,
    note_date: latest.date,
    commit_message: commitMessage,
  });
}

main();
