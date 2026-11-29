/**
 * dev-server.mjs
 * Lightweight, zero-dependency Node.js development server for PathPilot AI.
 * Serves static assets and runs the career-plan Netlify function locally.
 */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { executeCareerPlan } from "./netlify/functions/career-plan.mjs";
import { executeAiAssist } from "./netlify/functions/ai-assist.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Simple .env parser to avoid third-party dependencies
function loadEnv() {
  const possiblePaths = [
    path.join(__dirname, ".env"),
    path.join(__dirname, "..", ".env"),
    path.join(process.cwd(), ".env"),
    path.join(process.cwd(), "PATHPILOT-AI", ".env")
  ];
  for (const envPath of possiblePaths) {
    if (fs.existsSync(envPath)) {
      try {
        const content = fs.readFileSync(envPath, "utf-8");
        content.split("\n").forEach((line) => {
          const trimmed = line.trim();
          if (trimmed && !trimmed.startsWith("#") && trimmed.includes("=")) {
            const [key, ...values] = trimmed.split("=");
            const val = values.join("=").trim().replace(/^['"]|['"]$/g, "");
            if (!process.env[key.trim()]) {
              process.env[key.trim()] = val;
            }
          }
        });
      } catch (e) {
        // Silently continue
      }
    }
  }
}

loadEnv();

const DEFAULT_PORT = Number(process.env.PORT) || 3000;
let currentPort = DEFAULT_PORT;
let attempts = 0;
const MAX_ATTEMPTS = 5;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

const server = http.createServer(async (req, res) => {
  // Common CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  // API endpoint routing
  if (pathname === "/api/career-plan" || pathname === "/.netlify/functions/career-plan") {
    if (req.method !== "POST") {
      res.writeHead(405, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Method not allowed. Use POST." }));
      return;
    }

    const maxBodyBytes = 50 * 1024;
    const declaredLength = Number(req.headers["content-length"] || 0);
    if (declaredLength > maxBodyBytes) {
      res.writeHead(413, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "PAYLOAD_TOO_LARGE", message: "Request body exceeds 50KB." }));
      return;
    }

    const chunks = [];
    let receivedBytes = 0;
    let tooLarge = false;
    req.on("data", (chunk) => {
      receivedBytes += chunk.length;
      if (receivedBytes > maxBodyBytes) {
        tooLarge = true;
        chunks.length = 0;
        if (!res.headersSent) {
          res.writeHead(413, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "PAYLOAD_TOO_LARGE", message: "Request body exceeds 50KB." }));
        }
        return;
      }
      if (!tooLarge) chunks.push(chunk);
    });

    req.on("end", async () => {
      if (tooLarge || res.writableEnded) return;
      try {
        const body = Buffer.concat(chunks).toString("utf8");
        const parsed = JSON.parse(body || "{}");
        const result = await executeCareerPlan(parsed);
        res.writeHead(result.status, { "Content-Type": "application/json" });
        res.end(JSON.stringify(result.data));
      } catch (err) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "INVALID_JSON", message: "Request body must be valid JSON." }));
      }
    });
    req.on("error", () => {
      if (!res.headersSent) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "REQUEST_ERROR", message: "Unable to read request body." }));
      }
    });
    return;
  }

  // AI Assist endpoint routing
  if (pathname === "/api/ai-assist" || pathname === "/.netlify/functions/ai-assist") {
    if (req.method !== "POST") {
      res.writeHead(405, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Method not allowed. Use POST." }));
      return;
    }

    const maxBodyBytes = 50 * 1024;
    const declaredLength = Number(req.headers["content-length"] || 0);
    if (declaredLength > maxBodyBytes) {
      res.writeHead(413, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "PAYLOAD_TOO_LARGE", message: "Request body exceeds 50KB." }));
      return;
    }

    const chunks = [];
    let receivedBytes = 0;
    let tooLarge = false;
    req.on("data", (chunk) => {
      receivedBytes += chunk.length;
      if (receivedBytes > maxBodyBytes) {
        tooLarge = true;
        chunks.length = 0;
        if (!res.headersSent) {
          res.writeHead(413, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "PAYLOAD_TOO_LARGE", message: "Request body exceeds 50KB." }));
        }
        return;
      }
      if (!tooLarge) chunks.push(chunk);
    });

    req.on("end", async () => {
      if (tooLarge || res.writableEnded) return;
      try {
        const body = Buffer.concat(chunks).toString("utf8");
        const parsed = JSON.parse(body || "{}");
        const result = await executeAiAssist(parsed);
        res.writeHead(result.status, { "Content-Type": "application/json" });
        res.end(JSON.stringify(result.data));
      } catch (err) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "INVALID_JSON", message: "Request body must be valid JSON." }));
      }
    });
    req.on("error", () => {
      if (!res.headersSent) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "REQUEST_ERROR", message: "Unable to read request body." }));
      }
    });
    return;
  }

  // Health / API status check
  if (pathname === "/api/status") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      status: "online",
      mode: "preview",
      label: "Personalized Roadmap Preview (Rule-based)",
      timestamp: new Date().toISOString()
    }));
    return;
  }

  // Static file serving with decoded, root-confined paths.
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad Request");
    return;
  }

  const relativePath = decodedPath === "/" ? "index.html" : decodedPath.replace(/^\/+/, "");
  let filePath = path.resolve(__dirname, relativePath);
  const rootPrefix = __dirname.endsWith(path.sep) ? __dirname : `${__dirname}${path.sep}`;
  if (filePath !== __dirname && !filePath.startsWith(rootPrefix)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // If file not found, fall back to index.html for SPA routing if HTML requested
      const ext = path.extname(pathname);
      if (!ext) {
        filePath = path.join(__dirname, "index.html");
      } else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 Not Found: " + pathname);
        return;
      }
    }

    const ext = path.extname(filePath);
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Server Error: " + readErr.message);
        return;
      }
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content);
    });
  });
});

function announceServer(port) {
  console.log(`\n======================================================`);
  console.log(`🚀 PATHPILOT AI running at: http://localhost:${port}`);
  console.log(`📋 MODE: Personalized Roadmap Preview (Rule-based, not AI-generated)`);
  console.log(`ℹ️  No API key is required for the current preview mode.`);
  console.log(`======================================================\n`);
}

// Announce only after a successful bind. A single `listening` event handler
// avoids printing a false URL if the initial port is busy and the server retries.
server.on("listening", () => {
  const address = server.address();
  const boundPort = address && typeof address === "object" ? address.port : currentPort;
  announceServer(boundPort);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE" && attempts < MAX_ATTEMPTS) {
    attempts++;
    const nextPort = currentPort + 1;
    console.warn(`Port ${currentPort} is already in use. Retrying on port ${nextPort}...`);
    currentPort = nextPort;
    server.listen(currentPort);
    return;
  }
  console.error(`Could not start PathPilot AI server: ${error.message}`);
  if (error.code === "EADDRINUSE") {
    console.error(`Ports ${DEFAULT_PORT} through ${currentPort} are in use.`);
    console.error(`Specify a custom port using: $env:PORT=3010; npm start`);
  }
  process.exitCode = 1;
});

server.listen(currentPort);
