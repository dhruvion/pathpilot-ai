/** Contract tests for the optional deterministic preview endpoint. */
import { executeCareerPlan } from "./netlify/functions/career-plan.mjs";

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const canonicalProfile = {
  educationLevel: "B.Tech / B.E. (3rd-4th Year)",
  fieldOfStudy: "Computer Science & Engineering",
  interests: ["Distributed Systems"],
  technicalSkills: [{ name: "Python", level: "Intermediate", verified: false }],
  desiredCareerId: "not_sure",
  weeklyLearningHours: 10,
  targetTimeline: "3 Months Semester"
};

const valid = await executeCareerPlan(canonicalProfile);
assert(valid.status === 200, `Expected 200 for canonical profile, got ${valid.status}`);
assert(valid.data.activeCareerId === null, "Not Sure must not auto-select a career.");
assert(valid.data.recommendedCareers.length === 3, "Expected three career recommendations.");
assert(valid.data.recommendedCareers.some(role => role.displayName === "Backend Developer"), "Distributed Systems should recommend Backend Developer.");

const missingSkills = await executeCareerPlan({ ...canonicalProfile, technicalSkills: [] });
assert(missingSkills.status === 400 && missingSkills.data.error === "INCOMPLETE_PROFILE", "Missing skills should return a validation error.");

const legacy = await executeCareerPlan({
  education: "BCA / MCA",
  fieldOfStudy: "Information Technology",
  interests: "Web Development",
  skills: [{ name: "JavaScript", level: "Intermediate" }],
  desiredCareer: "not_sure",
  weeklyHours: 15,
  targetTimeline: "6 Months Placement Season"
});
assert(legacy.status === 200, `Expected legacy aliases to remain supported, got ${legacy.status}`);

const badCareer = await executeCareerPlan({ ...canonicalProfile, desiredCareerId: "Distributed Systems" });
assert(badCareer.status === 400, "An interest label must not be accepted as a career ID.");

console.log("✅ API contract tests passed: canonical profile, legacy aliases, validation, undecided state and invalid career rejection.");
