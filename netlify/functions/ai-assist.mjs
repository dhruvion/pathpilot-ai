/**
 * netlify/functions/ai-assist.mjs
 * PATHPILOT AI — Genuine AI Assistant & Deterministic Fallback Engine
 * 
 * Provides server-side AI assistance for:
 * 1. AI Career Recommendations (matching against canonical tracks)
 * 2. AI Personalized Roadmap Generation (adapting grounded curriculum to student hours & timeline)
 * 3. Personalized career explanations
 * 4. Career-specific interview feedback
 * 5. Project implementation guidance
 * 6. Personalized resume improvement suggestions
 * 7. Skill-gap learning recommendations
 * 
 * Integration Details:
 * - Uses Google Gemini API with fallback:
 *   Primary: Gemini Interactions API (POST https://generativelanguage.googleapis.com/v1beta/interactions)
 *   Fallback: Gemini generateContent REST API (POST https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent)
 * - Preferred Model: gemini-3.8-flash (with runtime fallback to gemini-2.5-flash / gemini-1.5-flash)
 * - Auth Header: x-goog-api-key (server-side only via process.env.GEMINI_API_KEY)
 * - Strict 50KB payload guard & 15-second timeout with AbortController
 * - Comprehensive server-side output validation for canonical career IDs and structures
 * - Truthful metadata labeling: isLiveAI: true / false, mode: "gemini_live" / "deterministic_fallback"
 */

import { PREP_DATA } from "../../js/career-prep-data.js";
import { CAREER_DATABASE, PreviewEngine } from "../../js/preview-engine.js";

const MAX_PAYLOAD_SIZE = 50 * 1024;
const PREFERRED_MODEL = "gemini-3-flash-preview";
const FALLBACK_MODELS = [
  "gemini-3.1-flash-lite-preview",
  "gemini-3.8-flash",
  "gemini-flash-latest"
];

const ALLOWED_ACTIONS = [
  "career_recommendations",
  "personalized_roadmap",
  "career_explanation",
  "interview_feedback",
  "project_guidance",
  "resume_suggestions",
  "skill_gap_recommendation",
  "career_comparison",
  "career_sprint_generation"
];

const SPRINT_CATEGORIES = [
  "Learning",
  "Practical Exercise",
  "Project Work",
  "Interview Preparation",
  "Portfolio Improvement",
  "Career Preparation"
];

function computeSprintDateWindow(startDateInput) {
  let start = startDateInput ? new Date(startDateInput) : new Date();
  if (Number.isNaN(start.getTime())) start = new Date();
  // Normalize to YYYY-MM-DD UTC
  const startIso = start.toISOString().slice(0, 10);
  const baseUtc = new Date(`${startIso}T00:00:00.000Z`);
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(baseUtc.getTime() + i * 86400000);
    dates.push(d.toISOString().slice(0, 10));
  }
  return { startDate: dates[0], endDate: dates[6], dates };
}

function buildGroundedSprintContext(careerId, data = {}) {
  const career = CAREER_DATABASE.find(c => c.id === careerId) || CAREER_DATABASE[0];
  const resolvedId = career.id;
  const prep = PREP_DATA[resolvedId] || {};
  const curriculum = Array.isArray(career.curriculum) ? career.curriculum : [];
  const projects = Array.isArray(prep.projects) ? prep.projects : [];
  const interviews = Array.isArray(prep.interviews) ? prep.interviews : [];
  const resources = Array.isArray(prep.resources) ? prep.resources : [];

  const completedMilestones = Array.isArray(data.completedMilestones) ? data.completedMilestones.map(Number) : [];
  const incompleteMilestones = curriculum.filter(m => !completedMilestones.includes(Number(m.week)));
  const targetMilestone = incompleteMilestones[0] || curriculum[0] || { week: 1, title: "Core Foundations", deliverable: "Hands-on exercise" };

  const weeklyHours = Math.max(1, Math.min(60, Number(data.weeklyLearningHours) || 10));
  const maxMinutes = Math.round(weeklyHours * 60);
  const { startDate, endDate, dates } = computeSprintDateWindow(data.startDate);

  return {
    career,
    resolvedId,
    curriculum,
    incompleteMilestones,
    targetMilestone,
    projects,
    interviews,
    resources,
    weeklyHours,
    maxMinutes,
    startDate,
    endDate,
    dates
  };
}

function normalizeAndCapSprintTasks(rawTasks, ctx) {
  const validWeeks = new Set(ctx.curriculum.map(m => Number(m.week)));
  const validProjectIds = new Set(ctx.projects.map(p => p.id));
  const sanitizeStr = (v, fallback, maxLen = 240) => {
    const cleaned = String(v || "").replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "").trim();
    return (cleaned || fallback).slice(0, maxLen);
  };

  let tasks = rawTasks.slice(0, 7).map((t, idx) => {
    const rawDay = Math.round(Number(t.day) || (idx + 1));
    const day = Math.max(1, Math.min(7, rawDay));
    const date = ctx.dates[day - 1];
    const matchedCat = SPRINT_CATEGORIES.find(c => c.toLowerCase() === String(t.category || "").trim().toLowerCase()) || "Learning";
    const priority = ["High", "Medium", "Low"].includes(t.priority) ? t.priority : (idx < 2 ? "High" : "Medium");

    let mins = Math.round((Number(t.estimatedMinutes) || 45) / 5) * 5;
    mins = Math.max(15, Math.min(240, mins));

    const reqWeek = t.relatedMilestoneWeek !== null && t.relatedMilestoneWeek !== undefined ? Number(t.relatedMilestoneWeek) : null;
    const relatedMilestoneWeek = reqWeek && validWeeks.has(reqWeek) ? reqWeek : null;

    const reqProjId = t.relatedProjectId ? String(t.relatedProjectId).trim() : null;
    const relatedProjectId = reqProjId && validProjectIds.has(reqProjId) ? reqProjId : null;

    // Ground resource strictly to existing PREP_DATA resources
    let resourceTitle = null;
    let resourceUrl = null;
    if (ctx.resources.length > 0) {
      const matchedRes = ctx.resources.find(r =>
        (t.resourceUrl && r.url === t.resourceUrl) ||
        (t.resourceTitle && r.title.toLowerCase().includes(String(t.resourceTitle).toLowerCase()))
      ) || (matchedCat === "Learning" ? ctx.resources[idx % ctx.resources.length] : null);
      if (matchedRes) {
        resourceTitle = matchedRes.title;
        resourceUrl = matchedRes.url;
      }
    }

    return {
      id: `sprint-task-${idx + 1}`,
      day,
      date,
      title: sanitizeStr(t.title, `Sprint Task ${idx + 1}`, 120),
      description: sanitizeStr(t.description, "Complete this focused engineering activity.", 300),
      category: matchedCat,
      priority,
      estimatedMinutes: mins,
      learningObjective: sanitizeStr(t.learningObjective, "Build practical competency for your target role.", 200),
      completionCriteria: sanitizeStr(t.completionCriteria, "Documented output or working code verified locally.", 200),
      relatedSkill: sanitizeStr(t.relatedSkill, "Core Engineering", 80),
      relatedMilestoneWeek,
      relatedProjectId,
      resourceTitle,
      resourceUrl,
      completed: false
    };
  });

  // Enforce total duration <= maxMinutes
  let totalMins = tasks.reduce((s, t) => s + t.estimatedMinutes, 0);
  if (totalMins > ctx.maxMinutes) {
    const scale = ctx.maxMinutes / totalMins;
    tasks = tasks.map(t => ({
      ...t,
      estimatedMinutes: Math.max(15, Math.floor((t.estimatedMinutes * scale) / 5) * 5)
    }));
    totalMins = tasks.reduce((s, t) => s + t.estimatedMinutes, 0);
    while (totalMins > ctx.maxMinutes && tasks.length > 4) {
      tasks.pop();
      totalMins = tasks.reduce((s, t) => s + t.estimatedMinutes, 0);
    }
    if (totalMins > ctx.maxMinutes) {
      let excess = totalMins - ctx.maxMinutes;
      for (let i = tasks.length - 1; i >= 0 && excess > 0; i--) {
        const reducible = Math.max(0, tasks[i].estimatedMinutes - 15);
        const cut = Math.min(reducible, excess);
        tasks[i].estimatedMinutes -= cut;
        excess -= cut;
      }
    }
  }

  return tasks.sort((a, b) => a.day - b.day);
}

/**
 * Execute AI assist request
 */
export async function executeAiAssist(body) {
  if (!body || typeof body !== "object") {
    return { status: 400, data: { error: "INVALID_REQUEST", message: "Request body must be a JSON object." } };
  }

  const action = String(body.action || "").trim();
  const inputData = body.data || body;
  const careerId = String(body.careerId || (Array.isArray(inputData.careerIds) ? inputData.careerIds[0] : "") || "").trim();

  if (!ALLOWED_ACTIONS.includes(action)) {
    return {
      status: 400,
      data: {
        error: "INVALID_ACTION",
        message: `Supported actions: ${ALLOWED_ACTIONS.join(", ")}`
      }
    };
  }

  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  const careerMeta = PREP_DATA[careerId] || CAREER_DATABASE.find(c => c.id === careerId) || null;
  const careerName = careerMeta ? (careerMeta.displayName || careerMeta.title) : "Technology Engineer";

  // If live API key is present, attempt live provider call with timeout
  if (apiKey) {
    try {
      const prompt = buildPromptForAction(action, careerName, careerId, inputData);
      const liveResult = await callGeminiProvider(apiKey, prompt, action);
      if (liveResult && liveResult.text) {
        const validatedOutput = validateAndFormatOutput(action, liveResult.text, careerId, inputData);
        if (validatedOutput.valid) {
          return {
            status: 200,
            data: {
              success: true,
              isLiveAI: true,
              mode: "gemini_live",
              provider: "Google Gemini",
              model: liveResult.model || PREFERRED_MODEL,
              action,
              career: careerName,
              feedback: validatedOutput.feedback || liveResult.text,
              recommendations: validatedOutput.recommendations || null,
              roadmap: validatedOutput.roadmap || null,
              comparison: validatedOutput.comparison || null,
              comparativeVerdict: validatedOutput.comparativeVerdict || null,
              bestFitCareerId: validatedOutput.bestFitCareerId || null,
              sprint: validatedOutput.sprint || null,
              starExamples: PREP_DATA[careerId]?.resumeGuidance?.bulletTemplates || [],
              generatedAt: new Date().toISOString()
            }
          };
        }
      }
    } catch (apiErr) {
      console.warn("Gemini API call or validation failed, falling back to deterministic engine.");
    }
  }

  // Graceful deterministic fallback
  const fallbackData = generateDeterministicFallback(action, careerName, careerId, inputData);
  return {
    status: 200,
    data: {
      success: true,
      isLiveAI: false,
      mode: "deterministic_fallback",
      notice: apiKey
        ? "AI provider temporarily unavailable; served via verified rules engine."
        : "Deterministic rules-based assistant preview. Set GEMINI_API_KEY in .env for live AI inference.",
      action,
      career: careerName,
      feedback: fallbackData.feedback,
      recommendations: fallbackData.recommendations || null,
      roadmap: fallbackData.roadmap || null,
      comparison: fallbackData.comparison || null,
      comparativeVerdict: fallbackData.comparativeVerdict || null,
      bestFitCareerId: fallbackData.bestFitCareerId || null,
      sprint: fallbackData.sprint || null,
      starExamples: PREP_DATA[careerId]?.resumeGuidance?.bulletTemplates || [],
      generatedAt: new Date().toISOString()
    }
  };
}

/**
 * Call Gemini Provider with bounded timeout (15s) and multiple endpoint support
 */
async function callGeminiProvider(apiKey, prompt, action) {
  const timeoutMs = 15000;
  const candidateModels = [
    PREFERRED_MODEL,
    ...FALLBACK_MODELS
  ];

  // 1. Try Gemini Interactions API first with top supported models
  for (const model of [candidateModels[0], candidateModels[1]]) {
    try {
      const interactionsUrl = "https://generativelanguage.googleapis.com/v1beta/interactions";
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), timeoutMs);

      const response = await fetch(interactionsUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        signal: controller.signal,
        body: JSON.stringify({
          model,
          input: prompt,
          store: false
        })
      });
      clearTimeout(timeout);

      if (response.ok) {
        const json = await response.json();
        const text = extractTextFromInteraction(json);
        if (text) {
          return { text, model, protocol: "interactions" };
        } else {
          console.warn(`[Gemini Diagnostics] Model ${model} on Interactions API responded HTTP 200 but status was not 'completed' or content was empty.`);
        }
      } else {
        const errJson = await response.json().catch(() => ({}));
        const errStatus = errJson?.error?.status || "ERROR";
        const errMsg = String(errJson?.error?.message || response.statusText || "").slice(0, 150);
        console.warn(`[Gemini Diagnostics] Interactions API failed for model ${model}: HTTP ${response.status} (${errStatus}: ${errMsg}).`);
      }
    } catch (e) {
      console.warn(`[Gemini Diagnostics] Interactions API error for model ${model}: ${e.name === "AbortError" ? "Request timed out (15s)" : e.message}.`);
    }
  }

  // 2. Fallback to standard generateContent REST endpoint
  for (const model of candidateModels) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), timeoutMs);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 1200
          }
        })
      });
      clearTimeout(timeout);

      if (response.ok) {
        const json = await response.json();
        const candidateText = json.candidates?.[0]?.content?.parts?.[0]?.text;
        if (candidateText && candidateText.trim()) {
          return { text: candidateText.trim(), model, protocol: "generateContent" };
        } else {
          console.warn(`[Gemini Diagnostics] Model ${model} on generateContent returned empty candidate output.`);
        }
      } else {
        const errJson = await response.json().catch(() => ({}));
        const errStatus = errJson?.error?.status || "ERROR";
        const errMsg = String(errJson?.error?.message || response.statusText || "").slice(0, 150);
        console.warn(`[Gemini Diagnostics] generateContent API failed for model ${model}: HTTP ${response.status} (${errStatus}: ${errMsg}).`);
      }
    } catch (err) {
      console.warn(`[Gemini Diagnostics] generateContent error for model ${model}: ${err.name === "AbortError" ? "Request timed out (15s)" : err.message}.`);
    }
  }

  console.warn("[Gemini Diagnostics] All Gemini models and endpoints exhausted. Falling back to deterministic engine.");
  return null;
}

/**
 * Extract text from Gemini Interactions API response
 */
function extractTextFromInteraction(json) {
  if (!json) return null;
  // Ensure interaction status is completed (do not accept incomplete/errored outputs)
  if (json.status && json.status !== "completed") return null;

  // Extract from steps[].content[] (official Interactions structure for model_output)
  if (Array.isArray(json.steps)) {
    const texts = [];
    for (const step of json.steps) {
      if (step.type === "model_output" && Array.isArray(step.content)) {
        for (const item of step.content) {
          if (item && typeof item.text === "string") {
            texts.push(item.text);
          }
        }
      } else if (Array.isArray(step.content)) {
        for (const item of step.content) {
          if (item && typeof item.text === "string" && item.type === "text") {
            texts.push(item.text);
          }
        }
      } else if (step.output && typeof step.output.text === "string") {
        texts.push(step.output.text);
      }
    }
    if (texts.length > 0) return texts.join("\n").trim();
  }

  // Direct output fields if present
  if (typeof json.output === "string") return json.output.trim();
  if (Array.isArray(json.outputs)) {
    const texts = json.outputs.map(o => o.text || (o.content && o.content.text)).filter(Boolean);
    if (texts.length > 0) return texts.join("\n").trim();
  }

  return null;
}

/**
 * Build structured prompt tailored to each action
 */
function buildPromptForAction(action, careerName, careerId, data) {
  const canonicalIds = CAREER_DATABASE.map(c => c.id).join(", ");

  switch (action) {
    case "career_recommendations":
      return `You are PathPilot AI, a student career advisor. Analyze this student profile:
- Education: "${data.educationLevel || 'B.Tech / B.E.'}"
- Major: "${data.fieldOfStudy || 'Computer Science'}"
- Technical Interests: "${(data.interests || []).join(', ')}"
- Current Skills: "${(data.technicalSkills || data.skills || []).map(s => s.name || s).join(', ')}"

Recommend up to 3 career tracks chosen ONLY from these exact canonical IDs: [${canonicalIds}].
Return valid JSON ONLY in this format, with no markdown code blocks:
{
  "recommendations": [
    {
      "careerId": "canonical-id-here",
      "displayName": "Career Name",
      "reason": "Clear explanation of aptitude match",
      "strengths": ["existing skill or concept 1", "existing skill or concept 2"],
      "skillsToDevelop": ["high priority skill 1", "high priority skill 2"],
      "nextAction": "Concrete next step to start learning"
    }
  ]
}`;

    case "personalized_roadmap":
      return `You are PathPilot AI curriculum architect. Create a personalized learning roadmap for:
- Target Role: "${careerName}" (ID: ${careerId})
- Current Skills: "${(data.technicalSkills || data.skills || []).map(s => s.name || s).join(', ')}"
- Weekly Learning Hours: ${data.weeklyLearningHours || 10} hours/week
- Target Timeline: "${data.targetTimeline || '3 Months Semester'}"

Adapt the curriculum into 4 to 8 milestone stages that realistically fit their weekly study hours.
Return valid JSON ONLY in this format, with no markdown code blocks:
{
  "milestones": [
    {
      "week": 1,
      "title": "Clear Technical Stage Title",
      "summary": "Core technical objective of this stage",
      "practicalActivities": ["Hands-on activity 1", "Hands-on activity 2"],
      "estimatedHours": 10,
      "deliverable": "Tangible artifact (e.g., GitHub PR, tested script, deployed container)",
      "checkpoint": "Self-test criteria to verify mastery"
    }
  ]
}`;

    case "career_explanation":
      return `Act as a senior technology mentor. In 3 concise paragraphs, explain why the career path "${careerName}" matches a student with education in "${data.fieldOfStudy || 'Computer Science'}", interests in "${(data.interests || []).join(', ')}", and skills in "${(data.skills || []).map(s => s.name || s).join(', ')}". Focus on architectural crossover, industry expectations, and realistic growth.`;

    case "interview_feedback":
      return `Act as a principal ${careerName} interviewer. A student was asked:
Question: "${data.question || 'Explain your technical approach.'}"
Expected concepts: "${(data.keyConcepts || []).join('; ')}"
Student's practice answer: "${data.userAnswer || 'No answer provided.'}"

Evaluate the student's answer in concise markdown with:
1. Strengths identified (1-2 sentences)
2. Missing technical nuances or edge cases (1-2 bullet points)
3. Suggested refined response structure (STAR or architectural outline)
Disclose that this is an AI coaching evaluation, not an accredited examination.`;

    case "project_guidance":
      return `Act as a lead software architect. A student is building the project "${data.projectTitle}" for "${careerName}".
Provide 3 architecture tips, 2 critical pitfalls to avoid, and guidance on documenting the GitHub README with diagrams and testing steps. Under 250 words.`;

    case "resume_suggestions":
      return `Act as a senior tech recruiter and engineering manager. The student is targeting a "${careerName}" role with skills "${(data.skills || []).join(', ')}" and project "${data.projectTitle || 'Portfolio Project'}".
Provide 3 high-impact, quantified STAR-format resume bullet points. Do not invent unearned degrees or work history; focus on project impact.`;

    case "skill_gap_recommendation":
      return `Act as an engineering curriculum director. The student is targeting "${careerName}" and needs to bridge the critical skill gap "${data.skillName}".
Provide a focused 3-step learning strategy over 2-3 weeks, recommending hands-on project milestones rather than passive reading.`;

    case "career_comparison": {
      const selectedIds = Array.isArray(data.careerIds) && data.careerIds.length > 0 ? data.careerIds.slice(0, 3) : [careerId];
      const careersToCompare = selectedIds.map(id => {
        const c = CAREER_DATABASE.find(item => item.id === id);
        return c ? `${c.displayName} (ID: ${c.id})` : id;
      }).join("; ");

      return `You are PathPilot AI, a senior technical career advisor. Compare these careers for the student:
Careers to compare: ${careersToCompare}

Student Profile:
- Education: "${data.educationLevel || 'B.Tech / B.E.'}"
- Major: "${data.fieldOfStudy || 'Computer Science'}"
- Technical Interests: "${(data.interests || []).join(', ')}"
- Current Skills: "${(data.technicalSkills || data.skills || []).map(s => s.name || s).join(', ')}"
- Weekly Hours: ${data.weeklyLearningHours || 10} hours/week

Compare each career on:
1. Alignment with student's current strengths
2. Critical missing skills
3. Realistic learning curve (estimated weeks)
4. Recommended starting project
5. Comparative verdict: which track offers the highest near-term leverage vs long-term growth.

Return valid JSON ONLY in this exact format, with no markdown code fences:
{
  "comparison": [
    {
      "careerId": "canonical-id",
      "displayName": "Career Title",
      "fitSummary": "1-2 sentences on profile alignment",
      "strengthsAligned": ["strength 1", "strength 2"],
      "criticalGaps": ["gap 1", "gap 2"],
      "estimatedWeeks": 12,
      "recommendedStartingProject": "Project Name"
    }
  ],
  "comparativeVerdict": "Clear 2-3 sentence strategic advice on which path to prioritize and why.",
  "bestFitCareerId": "canonical-id"
}`;
    }

    case "career_sprint_generation": {
      const ctx = buildGroundedSprintContext(careerId, data);
      const skillsText = (data.technicalSkills || []).map(s => `${s.name} (${s.level}${s.verified ? ", Verified" : ""})`).join(", ") || "Foundational";
      const missingText = (data.developingSkills || []).join(", ") || "Core role competencies";
      const milestonesText = ctx.incompleteMilestones.slice(0, 3).map(m => `Week ${m.week}: ${m.title}`).join(" | ") || "Week 1: Core Foundations";
      const projectsText = ctx.projects.map(p => `${p.id}: ${p.title}`).join(" | ");
      const interviewText = ctx.interviews.slice(0, 2).map(i => `${i.id}: ${i.topic}`).join(" | ");
      const resourcesText = ctx.resources.map(r => `${r.title} (${r.url})`).join(" | ");
      const prevSummary = data.previousSprintSummary
        ? `Previous Sprint: ${data.previousSprintSummary.completedTasks}/${data.previousSprintSummary.totalTasks} completed (${data.previousSprintSummary.completionPct}%).`
        : "No previous sprint yet.";

      return `You are a Senior Technical Career Architect creating a practical 7-day Career Sprint ("Your Next 7 Days") for a student targeting "${ctx.career.displayName}" (${ctx.resolvedId}).
Do NOT promise guaranteed placement, hiring, or employment. Do NOT fabricate URLs, project IDs, or roadmap weeks.

Student Context (minimum necessary):
- Education: ${data.educationLevel || "B.Tech / B.E."} (${data.experienceLevel || "Student"})
- Existing Skills: ${skillsText}
- Priority Developing Skills / Gaps: ${missingText}
- Available Weekly Study Hours: ${ctx.weeklyHours} hours (STRICT MAX ${ctx.maxMinutes} minutes total across all tasks)
- Target Timeline: ${data.targetTimeline || "3 Months Semester"}
- Incomplete Roadmap Milestones: ${milestonesText}
- Available Project Studio IDs: ${projectsText}
- Interview Practice Topics: ${interviewText}
- Portfolio Evidence Attached: ${Number(data.portfolioEvidenceCount) || 0} project(s)
- Official Grounded Resources: ${resourcesText}
- ${prevSummary}
- Date Window: ${ctx.startDate} to ${ctx.endDate}

Generate ${ctx.weeklyHours <= 3 ? "4" : "5 to 6"} concrete, non-duplicate tasks spread across Days 1 to 7.
The sum of estimatedMinutes across all tasks MUST NOT exceed ${ctx.maxMinutes} minutes.
Allowed categories: ${SPRINT_CATEGORIES.join(", ")}.
Only use relatedMilestoneWeek from [${ctx.curriculum.map(m => m.week).join(", ")}] (or null), and relatedProjectId from [${ctx.projects.map(p => p.id).join(", ")}] (or null).

Return valid JSON ONLY in this exact format, with no markdown fences:
{
  "weeklyOutcome": "1 concrete, achievable outcome by Day 7",
  "tasks": [
    {
      "day": 1,
      "title": "Actionable task title",
      "description": "Short practical description",
      "category": "Learning",
      "priority": "High",
      "estimatedMinutes": 60,
      "learningObjective": "Specific concept or skill practiced",
      "completionCriteria": "Verifiable output when done",
      "relatedSkill": "Skill name",
      "relatedMilestoneWeek": 1,
      "relatedProjectId": null,
      "resourceTitle": "Optional matching resource title"
    }
  ]
}`;
    }

    default:
      return `Provide professional engineering guidance for ${careerName}.`;
  }
}

/**
 * Validate and format model output before returning to client
 */
export function validateAndFormatOutput(action, rawText, careerId, data) {
  if (!rawText) return { valid: false };

  // For structured JSON actions: career_recommendations & personalized_roadmap
  if (action === "career_recommendations") {
    try {
      const cleanJson = extractJsonFromString(rawText);
      const parsed = JSON.parse(cleanJson);
      const recs = Array.isArray(parsed.recommendations) ? parsed.recommendations : [];
      const canonicalIds = new Set(CAREER_DATABASE.map(c => c.id));
      
      const validRecs = recs
        .filter(r => r && canonicalIds.has(r.careerId))
        .slice(0, 3)
        .map(r => {
          const matched = CAREER_DATABASE.find(c => c.id === r.careerId);
          return {
            id: r.careerId,
            displayName: matched?.displayName || r.displayName,
            reason: String(r.reason || "Recommended based on profile alignment.").slice(0, 300),
            strengths: Array.isArray(r.strengths) ? r.strengths.slice(0, 4) : [],
            skillsToDevelop: Array.isArray(r.skillsToDevelop) ? r.skillsToDevelop.slice(0, 4) : [],
            nextAction: String(r.nextAction || "Review core skills in Career Explorer.").slice(0, 200)
          };
        });

      if (validRecs.length > 0) {
        return { valid: true, recommendations: validRecs, feedback: "AI career recommendations synthesized." };
      }
    } catch (e) {
      // JSON parse failed, fall back
    }
    return { valid: false };
  }

  if (action === "personalized_roadmap") {
    try {
      const cleanJson = extractJsonFromString(rawText);
      const parsed = JSON.parse(cleanJson);
      const milestones = Array.isArray(parsed.milestones) ? parsed.milestones : [];

      if (milestones.length >= 2 && milestones.length <= 16) {
        const validatedMilestones = milestones.map((m, idx) => ({
          week: Number(m.week) || idx + 1,
          title: String(m.title || `Stage ${idx + 1}`).slice(0, 120),
          summary: String(m.summary || "Core milestone technical objectives.").slice(0, 300),
          practicalActivities: Array.isArray(m.practicalActivities) ? m.practicalActivities.map(a => String(a).slice(0, 200)).slice(0, 4) : ["Implement core module"],
          estimatedHours: Number(m.estimatedHours) || 10,
          deliverable: String(m.deliverable || "Tested milestone artifact").slice(0, 200),
          checkpoint: String(m.checkpoint || "Milestone completed").slice(0, 200)
        }));

        return {
          valid: true,
          roadmap: { milestones: validatedMilestones },
          feedback: "Personalized AI roadmap generated."
        };
      }
    } catch (e) {
      // Fall through
    }
    return { valid: false };
  }

  if (action === "career_comparison") {
    try {
      const cleanJson = extractJsonFromString(rawText);
      const parsed = JSON.parse(cleanJson);
      const compList = Array.isArray(parsed.comparison) ? parsed.comparison : [];
      const canonicalIds = new Set(CAREER_DATABASE.map(c => c.id));

      const validComparison = compList
        .filter(c => c && canonicalIds.has(c.careerId))
        .map(c => {
          const matched = CAREER_DATABASE.find(item => item.id === c.careerId);
          return {
            careerId: c.careerId,
            displayName: matched?.displayName || c.displayName,
            fitSummary: String(c.fitSummary || "Profile alignment analyzed.").slice(0, 300),
            strengthsAligned: Array.isArray(c.strengthsAligned) ? c.strengthsAligned.slice(0, 4) : [],
            criticalGaps: Array.isArray(c.criticalGaps) ? c.criticalGaps.slice(0, 4) : [],
            estimatedWeeks: Number(c.estimatedWeeks) || 12,
            recommendedStartingProject: String(c.recommendedStartingProject || "Starter Project").slice(0, 150)
          };
        });

      if (validComparison.length > 0) {
        const bestFit = canonicalIds.has(parsed.bestFitCareerId) ? parsed.bestFitCareerId : validComparison[0].careerId;
        return {
          valid: true,
          comparison: validComparison,
          comparativeVerdict: String(parsed.comparativeVerdict || "Strategic comparative analysis generated.").slice(0, 600),
          bestFitCareerId: bestFit,
          feedback: "Career path comparison synthesized."
        };
      }
    } catch (e) {
      // JSON parse failed
    }
    return { valid: false };
  }

  if (action === "career_sprint_generation") {
    try {
      const cleanJson = extractJsonFromString(rawText);
      const parsed = JSON.parse(cleanJson);
      const rawTasks = Array.isArray(parsed.tasks) ? parsed.tasks : [];
      if (rawTasks.length < 4) return { valid: false };

      const ctx = buildGroundedSprintContext(careerId, data);
      const tasks = normalizeAndCapSprintTasks(rawTasks, ctx);
      if (tasks.length < 4) return { valid: false };

      const weeklyOutcome = String(parsed.weeklyOutcome || `Complete ${tasks.length} focused ${ctx.career.displayName} sprint activities within ${ctx.weeklyHours}h.`).trim().slice(0, 260);
      return {
        valid: true,
        feedback: weeklyOutcome,
        sprint: {
          sprintId: `sprint-${ctx.startDate}-${ctx.resolvedId}`,
          careerId: ctx.resolvedId,
          startDate: ctx.startDate,
          endDate: ctx.endDate,
          weeklyHours: ctx.weeklyHours,
          weeklyOutcome,
          tasks
        }
      };
    } catch (e) {
      // JSON parse failed
    }
    return { valid: false };
  }

  // Text/Markdown actions: sanitize and bound
  const sanitized = String(rawText)
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .trim()
    .slice(0, 5000);

  return { valid: Boolean(sanitized), feedback: sanitized };
}

/**
 * Helper to strip markdown code fences from JSON strings
 */
function extractJsonFromString(str) {
  const match = str.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  if (match) return match[1].trim();
  const firstBrace = str.indexOf("{");
  const lastBrace = str.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    return str.slice(firstBrace, lastBrace + 1);
  }
  return str.trim();
}

/**
 * High-quality deterministic fallback engine
 */
function generateDeterministicFallback(action, careerName, careerId, data) {
  switch (action) {
    case "career_recommendations": {
      const profile = {
        educationLevel: data.educationLevel || "B.Tech / B.E.",
        fieldOfStudy: data.fieldOfStudy || "Computer Science",
        interests: data.interests || ["Distributed Systems"],
        technicalSkills: data.technicalSkills || data.skills || [{ name: "Python", level: "Intermediate" }]
      };
      const plan = PreviewEngine.generatePreviewPlan(profile);
      const recs = (plan.recommendedCareers || []).slice(0, 3).map(c => ({
        id: c.id,
        displayName: c.displayName,
        reason: c.whyRecommended || "Strong alignment with educational background and interests.",
        strengths: ["Foundational Computing", "Algorithm Design"],
        skillsToDevelop: c.requiredSkills?.slice(0, 3) || [],
        nextAction: `Explore ${c.displayName} roadmap and skill gaps.`
      }));
      return { feedback: "Career recommendations calculated via rule-based preview engine.", recommendations: recs };
    }

    case "personalized_roadmap": {
      const career = PreviewEngine.getCareerById(careerId) || CAREER_DATABASE[0];
      const hours = Number(data.weeklyLearningHours) || 10;
      const timeline = data.targetTimeline || "3 Months Semester";
      const totalWeeks = timeline.includes("1 Month") ? 4 : (timeline.includes("2 Months") ? 8 : (timeline.includes("6 Months") ? 16 : 12));
      const milestones = (career.curriculum || []).slice(0, totalWeeks).map((m, idx) => ({
        week: idx + 1,
        title: m.title,
        summary: m.summary,
        practicalActivities: m.practicalActivities || [],
        estimatedHours: hours,
        deliverable: m.deliverable,
        checkpoint: m.checkpoint
      }));
      return { feedback: "Personalized roadmap generated from grounded curriculum.", roadmap: { milestones } };
    }

    case "career_explanation":
      return {
        feedback: `### Why ${careerName} Aligns With Your Profile\n\n` +
          `1. **Academic & Conceptual Synergy:** Your background in **${data.fieldOfStudy || "Computer Science"}** provides foundational computing, discrete mathematics, and algorithmic principles required for high-velocity execution in ${careerName}.\n\n` +
          `2. **Interest Alignment:** Your expressed passion for **${(data.interests || ["Core Systems"]).join(" & ")}** maps directly to the day-to-day engineering challenges of ${careerName}.\n\n` +
          `3. **Skill Acceleration:** Your existing foundation in **${(data.skills || [{name:"Python"}]).map(s => s.name || s).slice(0, 3).join(", ")}** gives you an immediate head start.`
      };

    case "interview_feedback": {
      const answerLen = String(data.userAnswer || "").trim().length;
      const keyConcepts = data.keyConcepts || ["Core architectural invariants", "Trade-off analysis", "Complexity tradeoffs"];
      return {
        feedback: `### Interview Answer Assessment (${careerName})\n\n` +
          `**Completeness Review:** ${answerLen > 80 ? "Good depth of response." : "Your response is somewhat brief. In technical interviews, expanding on design trade-offs and edge cases demonstrates senior judgment."}\n\n` +
          `**Key Concepts Benchmark:**\n` +
          keyConcepts.map(c => `• **${c}**: Ensure you explicitly mention this concept when explaining your solution.`).join("\n") +
          `\n\n**Coaching Recommendation:** Structure your technical answers by first stating the direct answer, second explaining the underlying runtime mechanics, and third walking through a concrete trade-off or failure mode.\n\n*Note: This is an educational practice review, not an accredited exam.*`
      };
    }

    case "project_guidance":
      return {
        feedback: `### Architectural Guidance for "${data.projectTitle || 'Your Project'}"\n\n` +
          `1. **Modular Layering:** Decouple your business logic from your transport layer (HTTP/API controllers) so your core logic remains 100% unit testable.\n\n` +
          `2. **Error Boundary Hygiene:** Always return structured JSON error payloads with standard HTTP status codes rather than crashing the process.\n\n` +
          `3. **GitHub Presentation:** Include a 30-second screen GIF in your README, document clear environment variable instructions (.env.example), and write a reproducible one-line Docker run command.`
      };

    case "resume_suggestions": {
      const prepRole = PREP_DATA[careerId];
      const bulletSamples = prepRole?.resumeGuidance?.bulletTemplates || [
        `Architected resilient backend microservices with automated testing, improving system uptime and reducing p95 latency.`,
        `Engineered modern responsive user interfaces with reusable component architectures, boosting accessibility compliance to 98%.`
      ];
      return {
        feedback: `### Resume Optimization for ${careerName}\n\n` +
          `**Targeted STAR Bullet Suggestions:**\n` +
          bulletSamples.map(b => `• ${b}`).join("\n") +
          `\n\n**Action Verb Recommendation:** Begin every bullet with a high-impact technical verb such as *Architected*, *Engineered*, *Optimized*, or *Containerized*, and always quantify your outcome with a percentage, latency metric, or throughput number.`
      };
    }

    case "skill_gap_recommendation": {
      const targetSkill = data.skillName || "this technical capability";
      return {
        feedback: `### Accelerated Learning Strategy: ${targetSkill}\n\n` +
          `• **Week 1 (Foundations & Syntax):** Study the official documentation and build 3 isolated CLI or unit-tested scripts demonstrating syntax, memory pointers, or API mechanics.\n` +
          `• **Week 2 (Integration):** Embed ${targetSkill} into an existing project (e.g., add caching, database indexing, or container orchestration) and measure performance.\n` +
          `• **Week 3 (Production Readiness):** Write automated integration tests, handle edge cases (timeouts, network drops), and document the implementation on GitHub.`
      };
    }

    case "career_comparison": {
      const selectedIds = Array.isArray(data.careerIds) && data.careerIds.length > 0
        ? data.careerIds.slice(0, 3)
        : [careerId || "career-ai-ml"];
      const studentSkills = (data.technicalSkills || data.skills || []).map(s => (s.name || s).toLowerCase());

      const comparison = selectedIds.map(id => {
        const c = PreviewEngine.getCareerById(id) || CAREER_DATABASE.find(item => item.id === id) || CAREER_DATABASE[0];
        const reqSkills = c.requiredSkills || [];
        const reqSkillNames = reqSkills.map(s => typeof s === "string" ? s : (s.name || String(s)));
        const matched = reqSkillNames.filter(sName => studentSkills.some(st => st.includes(sName.toLowerCase()) || sName.toLowerCase().includes(st)));
        const missing = reqSkillNames.filter(sName => !studentSkills.some(st => st.includes(sName.toLowerCase()) || sName.toLowerCase().includes(st)));
        const prep = PREP_DATA[id];
        const starterProj = prep?.projects?.[0]?.title || "Foundation Showcase";

        return {
          careerId: c.id,
          displayName: c.displayName,
          fitSummary: `Matches ${matched.length} of ${reqSkills.length} required competencies based on student skill assessment.`,
          strengthsAligned: matched.length > 0 ? matched.slice(0, 3) : ["Computing Fundamentals"],
          criticalGaps: missing.length > 0 ? missing.slice(0, 3) : ["Production Tooling"],
          estimatedWeeks: Math.max(8, Math.round(missing.length * 2.5)),
          recommendedStartingProject: starterProj
        };
      });

      const sorted = [...comparison].sort((a, b) => b.strengthsAligned.length - a.strengthsAligned.length);
      const best = sorted[0];

      return {
        feedback: "Career comparison generated via rule-based comparison engine.",
        comparison,
        comparativeVerdict: `Based on your current skill profile, ${best.displayName} provides the fastest time-to-competence with ${best.strengthsAligned.length} aligned core skill(s). Target ${best.recommendedStartingProject} as your initial milestone.`,
        bestFitCareerId: best.careerId
      };
    }

    case "career_sprint_generation": {
      const ctx = buildGroundedSprintContext(careerId, data);
      const gaps = Array.isArray(data.developingSkills) && data.developingSkills.length > 0
        ? data.developingSkills
        : (ctx.career.requiredSkills || []).slice(0, 3).map(s => typeof s === "string" ? s : s.name);
      const topGap = gaps[0] || "Core Architecture";
      const secondGap = gaps[1] || gaps[0] || "Testing & Tooling";
      const firstProj = ctx.projects[0] || null;
      const secondProj = ctx.projects[1] || firstProj;
      const targetProj = (data.prevMissedProject ? firstProj : (Number(data.portfolioEvidenceCount) > 0 && secondProj ? secondProj : firstProj));
      const firstInterview = ctx.interviews[0] || { topic: "Core Technical Trade-offs" };
      const prevHighCompletion = data.previousSprintSummary && data.previousSprintSummary.completionPct >= 75;
      const milestoneToUse = prevHighCompletion && ctx.incompleteMilestones[1] ? ctx.incompleteMilestones[1] : ctx.targetMilestone;

      const rawTasks = [
        {
          day: 1,
          title: `Study ${topGap} Fundamentals (Week ${milestoneToUse.week})`,
          description: `Review core concepts for ${milestoneToUse.title} and take structured notes.`,
          category: "Learning",
          priority: "High",
          estimatedMinutes: 60,
          learningObjective: `Understand ${topGap} principles applied in ${ctx.career.displayName}.`,
          completionCriteria: "Written summary of key concepts and 3 practical takeaways.",
          relatedSkill: topGap,
          relatedMilestoneWeek: milestoneToUse.week,
          relatedProjectId: null,
          resourceTitle: ctx.resources[0]?.title || null
        },
        {
          day: 2,
          title: `Hands-on Exercise: ${milestoneToUse.deliverable || topGap}`,
          description: `Implement a focused practice exercise covering ${topGap}.`,
          category: "Practical Exercise",
          priority: "High",
          estimatedMinutes: 90,
          learningObjective: `Apply ${topGap} in a working local code snippet or experiment.`,
          completionCriteria: "Working exercise verified with sample inputs/tests.",
          relatedSkill: topGap,
          relatedMilestoneWeek: milestoneToUse.week,
          relatedProjectId: null
        },
        {
          day: 4,
          title: targetProj ? `Project Milestone: ${targetProj.title}` : `Build ${secondGap} Mini-Module`,
          description: targetProj ? `Complete the next step-by-step milestone for ${targetProj.title}.` : `Practice ${secondGap} in a modular repo.`,
          category: "Project Work",
          priority: "High",
          estimatedMinutes: 120,
          learningObjective: `Translate ${secondGap} into tangible portfolio code.`,
          completionCriteria: "Milestone code committed locally with clear README notes.",
          relatedSkill: secondGap,
          relatedMilestoneWeek: milestoneToUse.week,
          relatedProjectId: targetProj ? targetProj.id : null
        },
        {
          day: 5,
          title: `Interview Drill: ${firstInterview.topic}`,
          description: `Draft and refine a STAR-structured technical answer in Career Prep → Interview Practice.`,
          category: "Interview Preparation",
          priority: "Medium",
          estimatedMinutes: 45,
          learningObjective: `Articulate architecture trade-offs clearly for ${ctx.career.displayName}.`,
          completionCriteria: "Self-evaluated answer logged with >= 3/5 confidence.",
          relatedSkill: secondGap,
          relatedMilestoneWeek: null,
          relatedProjectId: null
        },
        {
          day: 6,
          title: Number(data.portfolioEvidenceCount) === 0 ? "Attach Portfolio Evidence & README Polish" : "Refine Project Documentation & Tests",
          description: "Document setup steps, architecture choices, and attach GitHub/demo links in Project Studio.",
          category: "Portfolio Improvement",
          priority: "Medium",
          estimatedMinutes: 60,
          learningObjective: "Make completed work easy for reviewers to inspect.",
          completionCriteria: "Updated README and portfolio evidence saved in Project Studio.",
          relatedSkill: topGap,
          relatedMilestoneWeek: null,
          relatedProjectId: targetProj ? targetProj.id : null
        },
        {
          day: 7,
          title: "Weekly Review & Readiness Check",
          description: "Review completed sprint tasks, update 9-Pillar Opportunity Readiness, and write a brief reflection.",
          category: "Career Preparation",
          priority: "Low",
          estimatedMinutes: 30,
          learningObjective: "Consolidate weekly progress and identify next week's priority.",
          completionCriteria: "Weekly reflection saved and next milestone queued.",
          relatedSkill: topGap,
          relatedMilestoneWeek: milestoneToUse.week,
          relatedProjectId: null
        }
      ];

      const selectedRaw = ctx.weeklyHours <= 3 ? rawTasks.slice(0, 4) : rawTasks;
      const tasks = normalizeAndCapSprintTasks(selectedRaw, ctx);
      const weeklyOutcome = `Advance ${ctx.career.displayName} Week ${milestoneToUse.week} (${topGap}) within ${ctx.weeklyHours}h.`;

      return {
        feedback: weeklyOutcome,
        sprint: {
          sprintId: `sprint-${ctx.startDate}-${ctx.resolvedId}`,
          careerId: ctx.resolvedId,
          startDate: ctx.startDate,
          endDate: ctx.endDate,
          weeklyHours: ctx.weeklyHours,
          weeklyOutcome,
          tasks
        }
      };
    }

    default:
      return { feedback: `Engineering guidance generated for ${careerName}. Follow the recommended roadmap and project milestones to build verifiable competence.` };
  }
}

// Netlify Edge handler
export default async (req) => {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json"
  };

  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders });
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "METHOD_NOT_ALLOWED", message: "Only POST requests supported." }), {
      status: 405,
      headers: corsHeaders
    });
  }

  try {
    const raw = await req.text();
    if (Buffer.byteLength(raw, "utf8") > MAX_PAYLOAD_SIZE) {
      return new Response(JSON.stringify({ error: "PAYLOAD_TOO_LARGE", message: "Request body exceeds 50KB." }), {
        status: 413,
        headers: corsHeaders
      });
    }

    const body = JSON.parse(raw || "{}");
    const result = await executeAiAssist(body);
    return new Response(JSON.stringify(result.data), {
      status: result.status,
      headers: corsHeaders
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "INVALID_JSON", message: "Request body must be valid JSON." }), {
      status: 400,
      headers: corsHeaders
    });
  }
};
