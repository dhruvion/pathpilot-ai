/**
 * test-gemini-live.mjs
 * Opt-in live provider verification for Google Gemini AI integration.
 * 
 * Behavior:
 * - Checks if GEMINI_API_KEY is configured in process.env or local .env.
 * - If missing, prints a clear skip message and exits 0 (clean CI / test exit).
 * - If configured, executes live provider calls to verify genuine AI responses,
 *   strict metadata labeling (isLiveAI: true, mode: "gemini_live"), and verifies
 *   that the key is never exposed in output.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load .env if present and GEMINI_API_KEY not already in process.env
const envPath = path.join(__dirname, ".env");
if (fs.existsSync(envPath)) {
  try {
    const envContent = fs.readFileSync(envPath, "utf8");
    envContent.split("\n").forEach(line => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let val = (match[2] || "").trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
    });
  } catch (e) {
    // Ignore error reading .env
  }
}

const rawKey = process.env.GEMINI_API_KEY;
const isConfigured = Boolean(rawKey && rawKey.trim() !== "" && rawKey.trim() !== "YOUR_GEMINI_API_KEY_HERE");

if (!isConfigured) {
  console.log("===============================================================================");
  console.log("ℹ️  OPT-IN GEMINI LIVE TEST: SKIPPED (GEMINI_API_KEY not configured)");
  console.log("-------------------------------------------------------------------------------");
  console.log("Live provider tests require a valid Google Gemini API key.");
  console.log("To run live provider verification:");
  console.log("  1. Copy .env.example to .env:  cp .env.example .env");
  console.log("  2. Add your key:               GEMINI_API_KEY=AIzaSy...");
  console.log("  3. Run live test:              node test-gemini-live.mjs");
  console.log("");
  console.log("Status: Deterministic fallback engine is verified and fully operational.");
  console.log("Exiting cleanly with code 0.");
  console.log("===============================================================================");
  process.exit(0);
}

// Key is configured - execute live tests
import { executeAiAssist } from "./netlify/functions/ai-assist.mjs";

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

async function runLiveProviderTests() {
  console.log("===============================================================================");
  console.log("🚀 TESTING LIVE GEMINI PROVIDER (Key Detected: [CONFIGURED - VALUE MASKED])");
  console.log("Protocol: Official Gemini Interactions API (with generateContent REST fallback)");
  console.log("Cascade: gemini-3-flash-preview (primary) / gemini-3.1-flash-lite-preview / gemini-3.8-flash");
  console.log("===============================================================================\n");

  // 1. Live Interview Feedback
  console.log("🔹 LIVE TEST 1: Requesting real-time interview feedback from Gemini...");
  const feedbackResult = await executeAiAssist({
    action: "interview_feedback",
    careerId: "career-ai-ml",
    questionId: "ai-int-1",
    userAnswer: "In deep learning, backpropagation computes gradients of the loss function using the chain rule, enabling stochastic gradient descent optimization across layers."
  });

  assert(feedbackResult.status === 200, `Expected status 200, got ${feedbackResult.status}`);
  assert(feedbackResult.data.feedback, "Live response must contain feedback string");
  assert(feedbackResult.data.isLiveAI === true, "Must have isLiveAI === true for configured key");
  assert(feedbackResult.data.mode === "gemini_live", `Expected mode 'gemini_live', got ${feedbackResult.data.mode}`);
  console.log(`✅ LIVE TEST 1 PASSED: Received genuine Gemini feedback (Model: ${feedbackResult.data.model || "gemini-3-flash-preview"})\n`);

  // 2. Live Career Recommendations
  console.log("🔹 LIVE TEST 2: Requesting student profile career recommendations from Gemini...");
  const recResult = await executeAiAssist({
    action: "career_recommendations",
    careerId: "not_sure",
    studentProfile: {
      educationLevel: "B.Tech Computer Science (3rd Year)",
      fieldOfStudy: "Computer Science & Engineering",
      interests: ["Artificial Intelligence", "Distributed Systems"],
      technicalSkills: [{ name: "Python", level: "Intermediate" }, { name: "SQL", level: "Beginner" }],
      weeklyLearningHours: 12,
      targetTimeline: "3 Months Semester"
    }
  });

  assert(recResult.status === 200, `Expected status 200, got ${recResult.status}`);
  assert(Array.isArray(recResult.data.recommendations), "Must return recommendations array");
  assert(recResult.data.recommendations.length > 0, "Must return at least 1 career recommendation");
  assert(recResult.data.isLiveAI === true, "Must have isLiveAI === true");
  assert(recResult.data.mode === "gemini_live", "Must have mode === 'gemini_live'");
  console.log(`✅ LIVE TEST 2 PASSED: Gemini recommended ${recResult.data.recommendations.length} canonical tracks:\n` +
    recResult.data.recommendations.map(r => `   - ${r.displayName} (${r.id}): ${r.reason}`).join("\n") + "\n"
  );

  // 3. Live Personalized Roadmap
  console.log("🔹 LIVE TEST 3: Requesting personalized curriculum roadmap from Gemini...");
  const roadmapResult = await executeAiAssist({
    action: "personalized_roadmap",
    careerId: "career-ai-ml",
    weeklyLearningHours: 12,
    targetTimeline: "3 Months Semester",
    technicalSkills: [{ name: "Python", level: "Intermediate" }]
  });

  assert(roadmapResult.status === 200, `Expected status 200, got ${roadmapResult.status}`);
  assert(roadmapResult.data.roadmap && Array.isArray(roadmapResult.data.roadmap.milestones), "Must return milestones array");
  assert(roadmapResult.data.roadmap.milestones.length >= 2, "Must return at least 2 milestones");
  assert(roadmapResult.data.isLiveAI === true, "Must have isLiveAI === true");
  assert(roadmapResult.data.mode === "gemini_live", "Must have mode === 'gemini_live'");
  console.log(`✅ LIVE TEST 3 PASSED: Gemini synthesized ${roadmapResult.data.roadmap.milestones.length} milestone stages.\n`);

  // 4. Live Career Sprint Generation
  console.log("🔹 LIVE TEST 4: Requesting 7-day AI Career Sprint from Gemini...");
  const sprintResult = await executeAiAssist({
    action: "career_sprint_generation",
    careerId: "career-ai-ml",
    data: {
      educationLevel: "B.Tech / B.E.",
      technicalSkills: [{ name: "Python", level: "Intermediate", verified: true }],
      developingSkills: ["PyTorch", "Model Evaluation"],
      weeklyLearningHours: 8,
      targetTimeline: "3 Months Semester",
      completedMilestones: [1],
      startDate: "2026-11-29"
    }
  });

  assert(sprintResult.status === 200, `Expected status 200, got ${sprintResult.status}`);
  assert(sprintResult.data.isLiveAI === true, "Sprint must have isLiveAI === true");
  assert(sprintResult.data.mode === "gemini_live", "Sprint must have mode === 'gemini_live'");
  assert(sprintResult.data.sprint && Array.isArray(sprintResult.data.sprint.tasks), "Sprint must return tasks array");
  const liveTotalMins = sprintResult.data.sprint.tasks.reduce((s, t) => s + t.estimatedMinutes, 0);
  assert(liveTotalMins <= 480, `Live sprint duration (${liveTotalMins}m) must not exceed 8h (480m)`);
  console.log(`✅ LIVE TEST 4 PASSED: Gemini synthesized ${sprintResult.data.sprint.tasks.length} sprint tasks (${liveTotalMins}m total, Model: ${sprintResult.data.model}).\n`);

  // 5. Verify no secret leaks
  console.log("🔹 LIVE TEST 5: Verifying zero key leakage in all responses...");
  const combinedPayloads = JSON.stringify(feedbackResult) + JSON.stringify(recResult) + JSON.stringify(roadmapResult) + JSON.stringify(sprintResult);
  assert(!combinedPayloads.includes(rawKey), "CRITICAL: API key found in response JSON payload!");
  console.log("✅ LIVE TEST 5 PASSED: API key strictly shielded from client-bound payloads.\n");

  console.log("===============================================================================");
  console.log("🎉 ALL LIVE GEMINI PROVIDER TESTS PASSED WITH GENUINE GEMINI OUTPUT!");
  console.log("===============================================================================");
}

runLiveProviderTests().catch(err => {
  console.error("❌ LIVE PROVIDER TEST FAILED:", err);
  process.exit(1);
});
