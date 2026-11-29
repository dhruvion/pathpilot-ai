/**
 * Netlify Function: career-plan.mjs
 * PATHPILOT AI - Roadmap Preview Engine
 * 
 * Generates transparent, deterministic career roadmap previews without calling external AI APIs.
 * Clearly labeled: "Personalized Roadmap Preview — Rule-based, not AI-generated."
 * Notice: Live AI integration is pending approval of a suitable provider.
 */

import { PreviewEngine } from "../../js/preview-engine.js";

// Maximum allowed request body size (50 KB)
const MAX_PAYLOAD_SIZE = 50 * 1024;

/**
 * Main handler executing deterministic career plan preview
 */
export async function executeCareerPlan(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { status: 400, data: { error: "INVALID_REQUEST", message: "Request body must be a JSON object." } };
  }

  // Accept the canonical browser profile shape and legacy field aliases.
  const source = body.profile && typeof body.profile === "object" ? body.profile : body;
  const educationLevel = source.educationLevel ?? source.education ?? "";
  const fieldOfStudy = source.fieldOfStudy ?? "";
  const interests = Array.isArray(source.interests)
    ? source.interests.map(value => String(value).trim()).filter(Boolean)
    : (typeof source.interests === "string" ? source.interests.split(",").map(value => value.trim()).filter(Boolean) : []);
  const technicalSkills = source.technicalSkills ?? source.skills;
  const weeklyLearningHours = Number(source.weeklyLearningHours ?? source.weeklyHours) || 10;
  const desiredCareerId = source.desiredCareerId ?? source.desiredCareer ?? "not_sure";
  const targetTimeline = source.targetTimeline || "3 Months Semester";

  if (!educationLevel || !fieldOfStudy || interests.length === 0 || !Array.isArray(technicalSkills) || technicalSkills.length === 0) {
    return {
      status: 400,
      data: {
        error: "INCOMPLETE_PROFILE",
        message: "Provide education, field of study, at least one technical interest, and at least one technical skill."
      }
    };
  }

  if (technicalSkills.length > 60 || interests.length > 12 || String(fieldOfStudy).length > 160) {
    return { status: 400, data: { error: "INVALID_PROFILE_SIZE", message: "One or more profile fields exceed the allowed limit." } };
  }

  const isUndecided = !desiredCareerId || ["not_sure", "not sure", "undecided", "none", "null"].includes(String(desiredCareerId).toLowerCase().trim());
  if (!isUndecided) {
    const normalized = PreviewEngine.normalizeCareerId(desiredCareerId);
    if (!normalized) {
      return {
        status: 400,
        data: {
          error: "INVALID_CAREER_TRACK",
          message: `The specified career track '${desiredCareerId}' is not a valid canonical career ID.`
        }
      };
    }
  }

  try {
    const previewResult = PreviewEngine.generatePreviewPlan({
      educationLevel: String(educationLevel).slice(0, 120),
      fieldOfStudy: String(fieldOfStudy).slice(0, 160),
      interests,
      technicalSkills,
      desiredCareerId,
      weeklyLearningHours,
      targetTimeline
    });
    return { status: 200, data: previewResult };
  } catch (err) {
    return {
      status: 400,
      data: { error: "PREVIEW_GENERATION_FAILED", message: err.message || "Unable to generate the career preview." }
    };
  }
}

// Standard Netlify Edge/v2 export
export default async (req, context) => {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json"
  };

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "METHOD_NOT_ALLOWED", message: "Only POST requests are supported." }), {
      status: 405,
      headers: corsHeaders
    });
  }

  try {
    const rawBody = await req.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_PAYLOAD_SIZE) {
      return new Response(JSON.stringify({ error: "PAYLOAD_TOO_LARGE", message: "Request body exceeds 50KB limit." }), {
        status: 413,
        headers: corsHeaders
      });
    }

    const parsed = JSON.parse(rawBody);
    const result = await executeCareerPlan(parsed);

    return new Response(JSON.stringify(result.data), {
      status: result.status,
      headers: corsHeaders
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "PARSE_ERROR", message: "Invalid JSON: " + err.message }), {
      status: 400,
      headers: corsHeaders
    });
  }
};

// Traditional Netlify Lambda handler
export const handler = async (event, context) => {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json"
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: corsHeaders, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: corsHeaders,
      body: JSON.stringify({ error: "METHOD_NOT_ALLOWED", message: "Only POST requests are supported." })
    };
  }

  try {
    if (!event.body || event.body.length > MAX_PAYLOAD_SIZE) {
      return {
        statusCode: 413,
        headers: corsHeaders,
        body: JSON.stringify({ error: "PAYLOAD_TOO_LARGE", message: "Request body exceeds 50KB limit." })
      };
    }

    const body = JSON.parse(event.body);
    const result = await executeCareerPlan(body);

    return {
      statusCode: result.status,
      headers: corsHeaders,
      body: JSON.stringify(result.data)
    };
  } catch (err) {
    return {
      statusCode: 400,
      headers: corsHeaders,
      body: JSON.stringify({ error: "PARSE_ERROR", message: "Invalid JSON: " + err.message })
    };
  }
};
