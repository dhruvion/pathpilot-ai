/**
 * Application UI integration test.
 * The test boots the real app controller against a deliberately small DOM shim,
 * invokes its actual DOMContentLoaded initializer, and dispatches the same change/click
 * events used by the browser. It is not a visual/browser screenshot test.
 */
const store = {};
global.localStorage = {
  getItem: key => Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null,
  setItem: (key, value) => { store[key] = String(value); },
  removeItem: key => { delete store[key]; },
  clear: () => { Object.keys(store).forEach(key => delete store[key]); }
};

class MockElement {
  constructor(id) {
    this.id = id;
    this.textContent = "";
    this.innerHTML = "";
    this.value = "";
    this.hidden = false;
    this.style = {};
    this.attributes = {};
    this.listeners = {};
    this.classList = {
      values: new Set(),
      add: value => this.classList.values.add(value),
      remove: value => this.classList.values.delete(value),
      contains: value => this.classList.values.has(value),
      toggle: value => this.classList.values.has(value) ? this.classList.values.delete(value) : this.classList.values.add(value)
    };
  }
  addEventListener(type, handler) { (this.listeners[type] ||= []).push(handler); }
  dispatch(type, event = {}) { for (const handler of this.listeners[type] || []) handler(event); }
  getAttribute(name) { return this.attributes[name] ?? null; }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  querySelectorAll() { return []; }
  scrollIntoView() {}
}

const elements = new Map();
let domReady;
const mockDocument = {
  getElementById(id) {
    if (!elements.has(id)) elements.set(id, new MockElement(id));
    return elements.get(id);
  },
  querySelectorAll() { return []; },
  addEventListener(type, handler) { if (type === "DOMContentLoaded") domReady = handler; }
};
global.document = mockDocument;
global.window = {
  scrollTo() {},
  alert(message) { throw new Error(`Unexpected alert during valid flow: ${message}`); }
};

const { Storage } = await import("./js/storage.js");
const { PreviewEngine } = await import("./js/preview-engine.js");
const appModule = await import("./js/app.js");

function assert(condition, message) { if (!condition) throw new Error(message); }
function el(id) { return mockDocument.getElementById(id); }

console.log("===============================================================================");
console.log("🖥️  PATHPILOT APP UI EVENT + RENDER INTEGRATION TEST");
console.log("===============================================================================");

const profile = {
  educationLevel: "B.Tech / B.E. (3rd-4th Year)",
  fieldOfStudy: "Computer Science & Engineering",
  interests: ["Distributed Systems"],
  technicalSkills: [
    { name: "Python", level: "Intermediate", verified: false },
    { name: "JavaScript", level: "Beginner", verified: false }
  ],
  skillProficiency: ["Intermediate", "Beginner"],
  desiredCareerId: "not_sure",
  weeklyLearningHours: 10,
  targetTimeline: "3 Months Semester"
};
Storage.resetAll();
Storage.saveProfile(profile);
Storage.savePlan(PreviewEngine.generatePreviewPlan(profile));
assert(typeof domReady === "function", "App did not register DOMContentLoaded initialization.");
domReady();

assert(el("view-dashboard").classList.contains("active"), "Saved profile should land on dashboard after initialization.");
assert(el("dash-prof-interests").textContent === "Distributed Systems", "Dashboard interest rendering is incorrect.");
assert(el("dash-target-role").textContent === "Track Pending Selection", "Not Sure should not silently select a career.");
assert(el("dash-recommendation-panel").hidden === false, "Dashboard must show recommendation choices for undecided students.");
assert(el("dash-recommendation-list").innerHTML.includes('data-select-career="'), "Recommendation cards do not expose a selection action.");
console.log("✅ Startup renders profile details and three explicit career choices for undecided users.");

// Dispatch the same delegated click used by the dashboard recommendation cards.
const fakeRecommendationButton = { getAttribute: name => name === "data-select-career" ? "career-backend" : null };
const fakeClickTarget = { closest: selector => selector === "[data-select-career]" ? fakeRecommendationButton : null };
el("dash-recommendation-list").dispatch("click", { target: fakeClickTarget });
assert(el("dash-target-role").textContent === "Backend Developer", "Recommendation click did not activate Backend Developer.");
assert(el("dash-goal-title").textContent === "Backend Developer", "Goal card did not update after recommendation click.");
assert(el("dash-prof-interests").textContent === "Distributed Systems", "Career selection overwrote the original interest.");
assert(el("roadmap-meta").textContent.includes("Backend Developer"), "Roadmap was not recalculated for Backend Developer.");
assert(el("dash-recommendation-panel").hidden === true, "Recommendation panel should hide after a target role is active.");
console.log("✅ Dashboard recommendation click activates the selected career and preserves interests.");

// Dispatch the actual dashboard select change event to switch to a different role.
el("dash-career-select").value = "career-data-science";
el("dash-career-select").dispatch("change", { target: el("dash-career-select") });
assert(el("dash-target-role").textContent === "Data Scientist", "Career dropdown did not update the dashboard target role.");
assert(el("roadmap-meta").textContent.includes("Data Scientist"), "Career dropdown did not update the roadmap.");
assert(el("dash-prof-interests").textContent === "Distributed Systems", "Career dropdown changed the student's interest.");
console.log("✅ Dashboard dropdown change updates the role and roadmap without changing profile interests.");

// Re-open undecided state to ensure the cards return instead of a stale selected career.
el("dash-career-select").value = "not_sure";
el("dash-career-select").dispatch("change", { target: el("dash-career-select") });
assert(el("dash-target-role").textContent === "Track Pending Selection", "Clearing the active role did not restore undecided state.");
assert(el("dash-recommendation-panel").hidden === false, "Recommendation choices did not return after clearing active career.");
assert(el("roadmap-meta").textContent.includes("Track Pending Selection"), "Clearing the active role did not replace the career-specific roadmap metadata.");
console.log("✅ Dashboard dropdown can clear the active role and restore recommendation-selection state.");

// Verify Portfolio Evidence rendering in Project Studio and Passport (including XSS escaping)
el("dash-career-select").value = "career-ai-ml";
el("dash-career-select").dispatch("change", { target: el("dash-career-select") });
Storage.saveProjectEvidence("prep-aiml-1", {
  githubUrl: "https://github.com/student/xss-safe-repo",
  demoUrl: "https://demo.example.com",
  description: '<script>alert("xss")</script> Vector search API'
}, "career-ai-ml");
el("dash-career-select").dispatch("change", { target: el("dash-career-select") });

const studioHtml = el("prep-projects-container").innerHTML;
assert(studioHtml.includes("Evidence Attached"), "Project Studio must indicate when a project has evidence attached.");
assert(studioHtml.includes("Edit Evidence"), "Project Studio must show Edit Evidence action when evidence exists.");
assert(studioHtml.includes("Add Portfolio Evidence"), "Project Studio must show Add Portfolio Evidence on projects without evidence.");
assert(studioHtml.includes('rel="noopener noreferrer"'), "External evidence links must include rel=noopener noreferrer.");
assert(!studioHtml.includes("<script>alert"), "Project Studio must escape user-provided HTML/script in evidence description.");

const passportEvidenceHtml = el("passport-evidence-list").innerHTML;
assert(el("passport-evidence-count").textContent.includes("1 attached"), "Passport evidence count must reflect 1 attached item.");
assert(passportEvidenceHtml.includes("Semantic Search"), "Passport evidence list must display project name.");
assert(passportEvidenceHtml.includes("AI/ML Engineer"), "Passport evidence list must display career track.");
assert(passportEvidenceHtml.includes("https://github.com/student/xss-safe-repo"), "Passport evidence list must display GitHub link.");
assert(!passportEvidenceHtml.includes("<script>alert"), "Passport evidence list must escape user-provided HTML/script.");
console.log("✅ Project Studio and Passport render student-provided Portfolio Evidence safely with XSS escaping.");

// Verify AI Career Sprint rendering on Dashboard and Passport
const sprintRes = await (await import("./js/ai.js")).AIClient.getAiAssistance("career_sprint_generation", "career-ai-ml", {
  weeklyLearningHours: 8,
  developingSkills: ["PyTorch"],
  startDate: "2026-11-29"
});
Storage.saveCareerSprint({ ...sprintRes.sprint, isLiveAI: false }, "career-ai-ml");
el("dash-career-select").value = "career-ai-ml";
el("dash-career-select").dispatch("change", { target: el("dash-career-select") });

assert(el("sprint-days-grid").innerHTML.includes("Day 7"), "Dashboard sprint grid must render all 7 days.");
assert(el("sprint-stat-dates").textContent.includes("2026-11-29"), "Dashboard sprint must display 7-day date range.");
assert(el("passport-sprint-summary").innerHTML.includes("2026-11-29"), "Passport must display active Career Sprint date range.");
console.log("✅ Dashboard and Passport render AI Career Sprint 7-day layout and summary.");

console.log("===============================================================================");
console.log("🎉 ALL APP UI EVENT + RENDER ASSERTIONS PASSED!");
console.log("===============================================================================");

