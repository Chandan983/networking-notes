import fs from "node:fs";
import path from "node:path";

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
      opts.date = argv[i + 1];
      i += 1;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    }
  }
  return opts;
}

function getIstDateString() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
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

function updateDailyReadme(readmePath, dateStr, title, targetFilename) {
  const header = [
    "# Daily Networking Study Notes",
    "",
    "Daily notes covering core computer networking concepts, protocols, Linux/firewall basics, and practical commands.",
    "",
    "| Date | Topic | File |",
    "| --- | --- | --- |",
  ].join("\n");

  let content = fs.existsSync(readmePath)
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

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const today = opts.date || getIstDateString();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) {
    throw new Error(`Invalid date format: ${today} (expected YYYY-MM-DD)`);
  }

  const dailyDir = path.join(opts.repoRoot, "daily-notes");
  const upcomingDir = path.join(opts.repoRoot, "upcoming-notes");
  const readmePath = path.join(dailyDir, "README.md");

  fs.mkdirSync(dailyDir, { recursive: true });

  const existingToday = fs
    .readdirSync(dailyDir)
    .find((name) => name.startsWith(`${today}-`) && name.endsWith(".md"));

  if (existingToday) {
    console.log(`Daily note for ${today} already exists (${existingToday}). Skipping.`);
    setGithubOutput({ changed: "false" });
    return;
  }

  if (!fs.existsSync(upcomingDir)) {
    console.log("No upcoming-notes directory found. Skipping.");
    setGithubOutput({ changed: "false" });
    return;
  }

  const queuedFiles = fs
    .readdirSync(upcomingDir)
    .filter((name) => name.endsWith(".md") && name.toLowerCase() !== "readme.md")
    .sort((a, b) => a.localeCompare(b, "en"));

  if (queuedFiles.length === 0) {
    console.log("No upcoming notes remaining in upcoming-notes/. Skipping.");
    setGithubOutput({ changed: "false" });
    return;
  }

  const nextFile = queuedFiles[0];
  const srcPath = path.join(upcomingDir, nextFile);
  const slugName = nextFile.replace(/^\d+-/, "");
  const targetFilename = `${today}-${slugName}`;
  const targetPath = path.join(dailyDir, targetFilename);

  if (fs.existsSync(targetPath)) {
    console.log(`Target file ${targetFilename} already exists. Skipping.`);
    setGithubOutput({ changed: "false" });
    return;
  }

  const rawMarkdown = fs.readFileSync(srcPath, "utf8").replace(/\r\n/g, "\n");
  const title = extractTitle(rawMarkdown, slugName);
  const updatedMarkdown = rawMarkdown.replace(
    /^(\*\*Date:\*\*)\s*PENDING/m,
    `$1 ${today}`
  );
  const updatedReadme = updateDailyReadme(readmePath, today, title, targetFilename);

  if (!opts.dryRun) {
    fs.writeFileSync(targetPath, updatedMarkdown, "utf8");
    fs.writeFileSync(readmePath, updatedReadme, "utf8");
    fs.unlinkSync(srcPath);
  }

  console.log(`Prepared daily note: ${targetFilename} (${title})`);
  setGithubOutput({
    changed: "true",
    note_file: `daily-notes/${targetFilename}`,
    note_title: title,
    note_date: today,
  });
}

main();
