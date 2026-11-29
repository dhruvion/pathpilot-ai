/**
 * js/app.js
 * PATHPILOT AI - Main Application Controller
 * Handles view switching, onboarding, dashboard rendering, roadmap interactions,
 * career switching, skill verification, and localStorage state persistence.
 */

import { Storage } from "./storage.js";
import { AIClient } from "./ai.js";
import { CAREER_DATABASE } from "./preview-engine.js";
import { PREP_DATA, OPPORTUNITY_CHECKLIST_DEFINITIONS } from "./career-prep-data.js";

// State
let currentActiveView = "landing";
let activePrepTab = "projects";
let activeProjectFilter = "all";
let activeInterviewQuestionId = null;
let onboardingSkills = [
  { name: "Python", level: "Intermediate", verified: false },
  { name: "SQL", level: "Beginner", verified: false },
  { name: "Git", level: "Intermediate", verified: false }
];
let activeVerificationSkill = null;
let selectedOptionIndex = null;
let simulatorSelectedIds = new Set();

// DOM Elements Cache
const DOM = {
  // Nav
  brandLogo: document.getElementById("brand-logo"),
  mobileToggle: document.getElementById("mobile-toggle"),
  navLinks: document.getElementById("nav-links"),
  navItems: document.querySelectorAll(".nav-item"),
  navDashboard: document.getElementById("nav-dashboard"),
  navExplorer: document.getElementById("nav-explorer"),
  navSkills: document.getElementById("nav-skills"),
  navRoadmap: document.getElementById("nav-roadmap"),
  navPrep: document.getElementById("nav-prep"),
  navPassport: document.getElementById("nav-passport"),
  btnResetPlan: document.getElementById("btn-reset-plan"),
  apiStatusBadge: document.getElementById("api-status-badge"),
  apiStatusText: document.getElementById("api-status-text"),

  // Views
  views: {
    landing: document.getElementById("view-landing"),
    onboarding: document.getElementById("view-onboarding"),
    dashboard: document.getElementById("view-dashboard"),
    explorer: document.getElementById("view-explorer"),
    skills: document.getElementById("view-skills"),
    roadmap: document.getElementById("view-roadmap"),
    prep: document.getElementById("view-prep"),
    passport: document.getElementById("view-passport")
  },

  // Landing
  btnLandingStart: document.getElementById("btn-landing-start"),
  btnLandingLearn: document.getElementById("btn-landing-learn"),

  // Onboarding
  onboardingForm: document.getElementById("onboarding-form"),
  inpEducation: document.getElementById("inp-education"),
  inpField: document.getElementById("inp-field"),
  interestTags: document.getElementById("interest-tags"),
  inpSkillName: document.getElementById("inp-skill-name"),
  inpSkillLevel: document.getElementById("inp-skill-level"),
  btnAddSkill: document.getElementById("btn-add-skill"),
  onboardingSkillList: document.getElementById("onboarding-skill-list"),
  inpTargetCareer: document.getElementById("inp-target-career"),
  inpWeeklyHours: document.getElementById("inp-weekly-hours"),
  inpTimeline: document.getElementById("inp-timeline"),
  btnCancelOnboarding: document.getElementById("btn-cancel-onboarding"),

  // Dashboard
  dashGreeting: document.getElementById("dash-greeting"),
  dashSub: document.getElementById("dash-sub"),
  dashTargetRole: document.getElementById("dash-target-role"),
  dashCareerSelect: document.getElementById("dash-career-select"),
  dashRecommendationPanel: document.getElementById("dash-recommendation-panel"),
  dashRecommendationList: document.getElementById("dash-recommendation-list"),
  btnSwitchCareer: document.getElementById("btn-switch-career"),
  btnViewPassport: document.getElementById("btn-view-passport"),
  btnEditProfile: document.getElementById("btn-edit-profile"),
  dashProfEducation: document.getElementById("dash-prof-education"),
  dashProfField: document.getElementById("dash-prof-field"),
  dashProfInterests: document.getElementById("dash-prof-interests"),
  dashProfHours: document.getElementById("dash-prof-hours"),
  dashProfTimeline: document.getElementById("dash-prof-timeline"),
  kpiReadinessScore: document.getElementById("kpi-readiness-score"),
  kpiReadinessTier: document.getElementById("kpi-readiness-tier"),
  kpiReadinessBar: document.getElementById("kpi-readiness-bar"),
  kpiRoadmapPct: document.getElementById("kpi-roadmap-pct"),
  kpiRoadmapCount: document.getElementById("kpi-roadmap-count"),
  kpiRoadmapBar: document.getElementById("kpi-roadmap-bar"),
  kpiSkillsCount: document.getElementById("kpi-skills-count"),
  kpiVerifiedCount: document.getElementById("kpi-verified-count"),
  kpiVerifiedBar: document.getElementById("kpi-verified-bar"),
  kpiRoleMatch: document.getElementById("kpi-role-match"),
  kpiRoleBar: document.getElementById("kpi-role-bar"),
  dashNextActionCard: document.getElementById("dash-next-action-card"),
  dashActionType: document.getElementById("dash-action-type"),
  dashActionTitle: document.getElementById("dash-action-title"),
  dashActionDesc: document.getElementById("dash-action-desc"),
  btnDoNextAction: document.getElementById("btn-do-next-action"),
  dashGoalTitle: document.getElementById("dash-goal-title"),
  dashGoalTagline: document.getElementById("dash-goal-tagline"),
  dashGoalMatch: document.getElementById("dash-goal-match"),
  dashGoalDesc: document.getElementById("dash-goal-desc"),
  dashGoalWhy: document.getElementById("dash-goal-why"),
  btnDashToRoadmap: document.getElementById("btn-dash-to-roadmap"),
  btnDashToGaps: document.getElementById("btn-dash-to-gaps"),
  dashStrengthsList: document.getElementById("dash-strengths-list"),
  dashGapsList: document.getElementById("dash-gaps-list"),
  dashProjectsList: document.getElementById("dash-projects-list"),

  // Explorer
  careerCardsContainer: document.getElementById("career-cards-container"),
  explorerAiModePill: document.getElementById("explorer-ai-mode-pill"),
  explorerDescText: document.getElementById("explorer-desc-text"),
  btnAiRecommendCareers: document.getElementById("btn-ai-recommend-careers"),
  btnDashAiRecommend: document.getElementById("btn-dash-ai-recommend"),

  // Career Path Simulator
  careerSimulatorContainer: document.getElementById("career-simulator-container"),
  btnSimulateCareers: document.getElementById("btn-simulate-careers"),
  btnClearSimulation: document.getElementById("btn-clear-simulation"),
  simulatorCareerPills: document.getElementById("simulator-career-pills"),
  simulatorSelectedCount: document.getElementById("simulator-selected-count"),
  simulatorResultsArea: document.getElementById("simulator-results-area"),
  simulatorVerdictCard: document.getElementById("simulator-verdict-card"),
  simulatorVerdictText: document.getElementById("simulator-verdict-text"),
  simulatorAiBadge: document.getElementById("simulator-ai-badge"),
  simulatorCardsGrid: document.getElementById("simulator-cards-grid"),

  // Demo Profiles Presets
  btnOnboardingProfileA: document.getElementById("btn-onboarding-profile-a"),
  btnOnboardingProfileB: document.getElementById("btn-onboarding-profile-b"),
  btnDashProfileA: document.getElementById("btn-dash-profile-a"),
  btnDashProfileB: document.getElementById("btn-dash-profile-b"),
  demoProfileIndicator: document.getElementById("demo-profile-indicator"),

  // Skills
  skillsTotalBadge: document.getElementById("skills-total-badge"),
  assessmentSkillsList: document.getElementById("assessment-skills-list"),
  gapRoleTarget: document.getElementById("gap-role-target"),
  assessmentGapsContainer: document.getElementById("assessment-gaps-container"),
  inpAddSkillInline: document.getElementById("inp-add-skill-inline"),
  inpAddLevelInline: document.getElementById("inp-add-level-inline"),
  btnAddSkillInline: document.getElementById("btn-add-skill-inline"),

  // Roadmap
  roadmapMeta: document.getElementById("roadmap-meta"),
  roadmapProgressBadge: document.getElementById("roadmap-progress-badge"),
  roadmapProgressText: document.getElementById("roadmap-progress-text"),
  roadmapMilestonesContainer: document.getElementById("roadmap-milestones-container"),
  roadmapAiModePill: document.getElementById("roadmap-ai-mode-pill"),
  btnAiRegenerateRoadmap: document.getElementById("btn-ai-regenerate-roadmap"),

  // Prep Module
  prepSubtitle: document.getElementById("prep-active-career-subtitle"),
  prepStatusBadge: document.getElementById("prep-status-badge"),
  prepStatusText: document.getElementById("prep-status-text"),
  prepNavTabs: document.querySelectorAll(".prep-tab-btn"),
  prepTabProjects: document.getElementById("prep-tab-projects"),
  prepTabInterview: document.getElementById("prep-tab-interview"),
  prepTabResume: document.getElementById("prep-tab-resume"),
  prepTabOpportunity: document.getElementById("prep-tab-opportunity"),
  prepTabResources: document.getElementById("prep-tab-resources"),
  prepProjectsContainer: document.getElementById("prep-projects-container"),
  projectFilterChips: document.getElementById("project-filter-chips"),
  interviewQuestionList: document.getElementById("interview-question-list"),
  interviewActiveQuestionPanel: document.getElementById("interview-active-question-panel"),
  interviewProgressPct: document.getElementById("interview-progress-pct"),
  interviewProgressBar: document.getElementById("interview-progress-bar"),
  btnInterviewRandom: document.getElementById("btn-interview-random"),
  resumeSummaryPreview: document.getElementById("resume-summary-preview"),
  resumeStarList: document.getElementById("resume-star-list"),
  resumeChecklistItems: document.getElementById("resume-checklist-items"),
  resumeChecklistCount: document.getElementById("resume-checklist-count"),
  btnCopySummary: document.getElementById("btn-copy-summary"),
  opportunityOverallPct: document.getElementById("opportunity-overall-pct"),
  opportunityPillarsContainer: document.getElementById("opportunity-pillars-container"),
  resourcesGridContainer: document.getElementById("resources-grid-container"),

  // Passport
  passportDocument: document.getElementById("passport-document"),
  passportStatusPill: document.getElementById("passport-status-pill"),
  passportReadinessLabel: document.getElementById("passport-readiness-label"),
  passportDateStamp: document.getElementById("passport-date-stamp"),
  passportEducation: document.getElementById("passport-education"),
  passportMajor: document.getElementById("passport-major"),
  passportInterests: document.getElementById("passport-interests"),
  passportTargetRole: document.getElementById("passport-target-role"),
  passportCommitment: document.getElementById("passport-commitment"),
  passportScore: document.getElementById("passport-score"),
  passportMilestonesCount: document.getElementById("passport-milestones-count"),
  passportInterviewPrep: document.getElementById("passport-interview-prep"),
  passportResumePrep: document.getElementById("passport-resume-prep"),
  passportOpportunityPrep: document.getElementById("passport-opportunity-prep"),
  passportPrepProjects: document.getElementById("passport-prep-projects"),
  passportEvidenceCount: document.getElementById("passport-evidence-count"),
  passportSkillsList: document.getElementById("passport-skills-list"),
  passportMilestonesList: document.getElementById("passport-milestones-list"),
  passportProjectsGrid: document.getElementById("passport-projects-grid"),
  passportEvidenceList: document.getElementById("passport-evidence-list"),
  btnPrintPassport: document.getElementById("btn-print-passport"),
  btnSharePassport: document.getElementById("btn-share-passport"),

  // Modals
  modalVerify: document.getElementById("modal-skill-verification"),
  btnCloseVerifyModal: document.getElementById("btn-close-verify-modal"),
  modalVerifySkillTitle: document.getElementById("modal-verify-skill-title"),
  modalVerifyQuestion: document.getElementById("modal-verify-question"),
  modalVerifyOptions: document.getElementById("modal-verify-options"),
  modalVerifyFeedback: document.getElementById("modal-verify-feedback"),
  btnVerifySkip: document.getElementById("btn-verify-skip"),
  btnVerifySubmit: document.getElementById("btn-verify-submit"),

  modalPortfolioEvidence: document.getElementById("modal-portfolio-evidence"),
  btnCloseEvidenceModal: document.getElementById("btn-close-evidence-modal"),
  modalEvidenceTitle: document.getElementById("modal-evidence-title"),
  modalEvidenceProjectName: document.getElementById("modal-evidence-project-name"),
  evidenceErrorMsg: document.getElementById("evidence-error-msg"),
  portfolioEvidenceForm: document.getElementById("portfolio-evidence-form"),
  inpEvidenceGithub: document.getElementById("inp-evidence-github"),
  inpEvidenceDemo: document.getElementById("inp-evidence-demo"),
  inpEvidenceDocs: document.getElementById("inp-evidence-docs"),
  inpEvidenceDesc: document.getElementById("inp-evidence-desc"),
  btnEvidenceDelete: document.getElementById("btn-evidence-delete"),
  btnEvidenceCancel: document.getElementById("btn-evidence-cancel"),

  modalAiLoading: document.getElementById("modal-ai-loading"),
  aiLoadingStatusText: document.getElementById("ai-loading-status-text"),

  // AI Career Sprint
  sprintSection: document.getElementById("dash-career-sprint-section"),
  sprintAiBadge: document.getElementById("sprint-ai-badge"),
  sprintSubtitle: document.getElementById("sprint-subtitle"),
  btnGenerateSprint: document.getElementById("btn-generate-sprint"),
  btnRefreshSprint: document.getElementById("btn-refresh-sprint"),
  sprintErrorBanner: document.getElementById("sprint-error-banner"),
  sprintErrorText: document.getElementById("sprint-error-text"),
  btnRetrySprint: document.getElementById("btn-retry-sprint"),
  sprintLoadingBanner: document.getElementById("sprint-loading-banner"),
  sprintEmptyState: document.getElementById("sprint-empty-state"),
  sprintActiveBody: document.getElementById("sprint-active-body"),
  sprintStatCareer: document.getElementById("sprint-stat-career"),
  sprintStatDates: document.getElementById("sprint-stat-dates"),
  sprintStatHours: document.getElementById("sprint-stat-hours"),
  sprintStatPct: document.getElementById("sprint-stat-pct"),
  sprintStatCounts: document.getElementById("sprint-stat-counts"),
  sprintStatTime: document.getElementById("sprint-stat-time"),
  sprintProgressBar: document.getElementById("sprint-progress-bar"),
  sprintNextActionText: document.getElementById("sprint-next-action-text"),
  sprintCompleteBanner: document.getElementById("sprint-complete-banner"),
  sprintDaysGrid: document.getElementById("sprint-days-grid"),
  inpSprintReflection: document.getElementById("inp-sprint-reflection"),
  btnSaveSprintReflection: document.getElementById("btn-save-sprint-reflection"),
  sprintAchievementSummary: document.getElementById("sprint-achievement-summary"),
  passportSprintSummary: document.getElementById("passport-sprint-summary"),

  // Sprint Task Details Modal
  modalSprintTask: document.getElementById("modal-sprint-task"),
  btnCloseSprintModal: document.getElementById("btn-close-sprint-modal"),
  modalSprintMeta: document.getElementById("modal-sprint-meta"),
  modalSprintTitle: document.getElementById("modal-sprint-title"),
  modalSprintDesc: document.getElementById("modal-sprint-desc"),
  modalSprintObjective: document.getElementById("modal-sprint-objective"),
  modalSprintCriteria: document.getElementById("modal-sprint-criteria"),
  modalSprintSkill: document.getElementById("modal-sprint-skill"),
  modalSprintResourceRow: document.getElementById("modal-sprint-resource-row"),
  modalSprintResourceLink: document.getElementById("modal-sprint-resource-link"),
  btnModalSprintRoadmap: document.getElementById("btn-modal-sprint-roadmap"),
  btnModalSprintProject: document.getElementById("btn-modal-sprint-project"),
  btnModalSprintToggle: document.getElementById("btn-modal-sprint-toggle"),
  btnModalSprintClose: document.getElementById("btn-modal-sprint-close")
};

/**
 * Initialize Application
 */
function init() {
  bindEvents();
  renderOnboardingSkillList();
  checkApiStatus();

  // Check if saved plan exists
  if (Storage.hasSavedData()) {
    enableAppNav();
    renderAllViews();
    switchView("dashboard");
  } else {
    disableAppNav();
    switchView("landing");
  }
}

/**
 * Event Listeners
 */
function bindEvents() {
  // Mobile nav toggle
  DOM.mobileToggle.addEventListener("click", () => {
    DOM.navLinks.classList.toggle("show");
  });

  // Nav item click
  DOM.navItems.forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const viewName = item.getAttribute("data-view");
      if (viewName) {
        switchView(viewName);
        DOM.navLinks.classList.remove("show");
      }
    });
  });

  // Brand logo click
  DOM.brandLogo.addEventListener("click", () => {
    if (Storage.hasSavedData()) {
      switchView("dashboard");
    } else {
      switchView("landing");
    }
  });

  // Reset plan
  DOM.btnResetPlan.addEventListener("click", () => {
    if (confirm("Start a new career plan? This will reset your current progress and roadmap.")) {
      Storage.resetAll();
      try { localStorage.removeItem("pathpilot_demo_notice"); } catch (e) { /* non-critical */ }
      if (DOM.demoProfileIndicator) {
        DOM.demoProfileIndicator.textContent = "";
        DOM.demoProfileIndicator.style.display = "none";
      }
      disableAppNav();
      switchView("landing");
    }
  });

  // Landing CTAs
  DOM.btnLandingStart.addEventListener("click", () => {
    switchView("onboarding");
  });

  DOM.btnLandingLearn.addEventListener("click", () => {
    const el = document.getElementById("how-it-works-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  });

  DOM.btnCancelOnboarding.addEventListener("click", () => {
    if (Storage.hasSavedData()) {
      switchView("dashboard");
    } else {
      switchView("landing");
    }
  });

  // Interest tags toggle
  DOM.interestTags.addEventListener("click", (e) => {
    const pill = e.target.closest(".tag-pill");
    if (pill) {
      pill.classList.toggle("selected");
    }
  });

  // Add skill in onboarding
  DOM.btnAddSkill.addEventListener("click", handleAddOnboardingSkill);
  DOM.inpSkillName.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddOnboardingSkill();
    }
  });

  // Quick suggestion chips
  document.querySelectorAll(".suggestion-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const skillName = chip.getAttribute("data-skill");
      const level = chip.getAttribute("data-level") || "Intermediate";
      addSkillToOnboarding(skillName, level);
    });
  });

  // Onboarding form submit
  DOM.onboardingForm.addEventListener("submit", handleOnboardingSubmit);

  // Dashboard shortcuts
  DOM.btnSwitchCareer.addEventListener("click", () => switchView("explorer"));
  DOM.btnViewPassport.addEventListener("click", () => switchView("passport"));
  DOM.btnDashToRoadmap.addEventListener("click", () => switchView("roadmap"));
  DOM.btnDashToGaps.addEventListener("click", () => switchView("skills"));
  DOM.btnDoNextAction.addEventListener("click", () => {
    const activeCareer = Storage.getActiveCareer();
    if (activeCareer) {
      switchView("roadmap");
    } else {
      switchView("explorer");
    }
  });

  // Edit Profile button
  if (DOM.btnEditProfile) {
    DOM.btnEditProfile.addEventListener("click", () => {
      populateOnboardingFromProfile();
      switchView("onboarding");
    });
  }

  // Dashboard Career Selector Change
  if (DOM.dashCareerSelect) {
    DOM.dashCareerSelect.addEventListener("change", (e) => {
      const careerId = e.target.value;
      if (careerId === "not_sure" || careerId === "") {
        Storage.switchSelectedCareer("not_sure");
        renderAllViews();
        return;
      }
      const selected = Storage.switchSelectedCareer(careerId);
      if (!selected) {
        renderAllViews();
        alert("Please choose one of the supported career tracks in the list.");
        return;
      }
      renderAllViews();
    });
  }

  // Dashboard recommendation cards: an explicit, visible path from Not Sure to a target role.
  if (DOM.dashRecommendationList) {
    DOM.dashRecommendationList.addEventListener("click", (e) => {
      const button = e.target.closest("[data-select-career]");
      if (button) window.selectTargetCareer(button.getAttribute("data-select-career"));
    });
  }

  // AI Career Recommendations
  if (DOM.btnAiRecommendCareers) {
    DOM.btnAiRecommendCareers.addEventListener("click", () => handleAiCareerRecommendations(DOM.btnAiRecommendCareers));
  }
  if (DOM.btnDashAiRecommend) {
    DOM.btnDashAiRecommend.addEventListener("click", () => handleAiCareerRecommendations(DOM.btnDashAiRecommend));
  }

  // Inline add skill in skills view
  DOM.btnAddSkillInline.addEventListener("click", handleAddInlineSkill);
  DOM.inpAddSkillInline.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddInlineSkill();
    }
  });

  // Career Path Simulator
  if (DOM.btnSimulateCareers) {
    DOM.btnSimulateCareers.addEventListener("click", handleSimulateCareers);
  }
  if (DOM.btnClearSimulation) {
    DOM.btnClearSimulation.addEventListener("click", () => {
      simulatorSelectedIds.clear();
      const plan = Storage.getPlan() || {};
      const profile = Storage.getProfile() || {};
      renderCareerSimulator(plan, profile);
    });
  }

  // Demo Profiles Quick-Loaders (Evaluator Presets)
  if (DOM.btnOnboardingProfileA) {
    DOM.btnOnboardingProfileA.addEventListener("click", () => loadDemoProfile("ai-math"));
  }
  if (DOM.btnOnboardingProfileB) {
    DOM.btnOnboardingProfileB.addEventListener("click", () => loadDemoProfile("web-ui"));
  }
  if (DOM.btnDashProfileA) {
    DOM.btnDashProfileA.addEventListener("click", () => loadDemoProfile("ai-math"));
  }
  if (DOM.btnDashProfileB) {
    DOM.btnDashProfileB.addEventListener("click", () => loadDemoProfile("web-ui"));
  }

  // Passport actions
  DOM.btnPrintPassport.addEventListener("click", () => window.print());
  DOM.btnSharePassport.addEventListener("click", () => {
    const activeCareer = Storage.getActiveCareer();
    const metrics = Storage.calculateReadinessMetrics();
    const roleTitle = activeCareer ? (activeCareer.displayName || activeCareer.title) : "Track Pending Selection";
    const text = `🧭 PathPilot AI Career Passport\nRole: ${roleTitle}\nReadiness Score: ${metrics.score}%\nMilestones Completed: ${metrics.completedMilestones}/${metrics.totalMilestones}\nInterview Prep: ${metrics.interviewReadinessPct}%\nOpportunity Readiness: ${metrics.opportunityReadinessPct}%\nTracked via PathPilot AI (UnsaidTalks Hackathon 2026)`;
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(() => {
        alert("Career Passport summary copied to clipboard! 📋");
      }).catch(() => {
        alert("Summary ready:\n\n" + text);
      });
    } else {
      alert("Summary ready:\n\n" + text);
    }
  });

  // Career Prep Sub-tab Switching
  DOM.prepNavTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-prep-tab");
      if (!target) return;
      activePrepTab = target;
      DOM.prepNavTabs.forEach(t => t.classList.toggle("active", t === tab));
      if (DOM.prepTabProjects) DOM.prepTabProjects.classList.toggle("active", target === "projects");
      if (DOM.prepTabInterview) DOM.prepTabInterview.classList.toggle("active", target === "interview");
      if (DOM.prepTabResume) DOM.prepTabResume.classList.toggle("active", target === "resume");
      if (DOM.prepTabOpportunity) DOM.prepTabOpportunity.classList.toggle("active", target === "opportunity");
      if (DOM.prepTabResources) DOM.prepTabResources.classList.toggle("active", target === "resources");
    });
  });

  // Portfolio Evidence Modal Actions
  if (DOM.btnCloseEvidenceModal) {
    DOM.btnCloseEvidenceModal.addEventListener("click", closePortfolioEvidenceModal);
  }
  if (DOM.btnEvidenceCancel) {
    DOM.btnEvidenceCancel.addEventListener("click", closePortfolioEvidenceModal);
  }
  if (DOM.modalPortfolioEvidence) {
    DOM.modalPortfolioEvidence.addEventListener("click", (e) => {
      if (e.target === DOM.modalPortfolioEvidence) closePortfolioEvidenceModal();
    });
  }
  if (DOM.portfolioEvidenceForm) {
    DOM.portfolioEvidenceForm.addEventListener("submit", handleSavePortfolioEvidence);
  }
  if (DOM.btnEvidenceDelete) {
    DOM.btnEvidenceDelete.addEventListener("click", () => {
      if (!activeEvidenceContext) return;
      const { projectId, trackId } = activeEvidenceContext;
      Storage.deleteProjectEvidence(projectId, trackId);
      closePortfolioEvidenceModal();
      renderAllViews();
    });
  }

  // AI Career Sprint Actions
  if (DOM.btnGenerateSprint) {
    DOM.btnGenerateSprint.addEventListener("click", () => handleGenerateSprint(false));
  }
  if (DOM.btnRefreshSprint) {
    DOM.btnRefreshSprint.addEventListener("click", () => handleGenerateSprint(true));
  }
  if (DOM.btnRetrySprint) {
    DOM.btnRetrySprint.addEventListener("click", () => handleGenerateSprint(false));
  }
  if (DOM.btnSaveSprintReflection) {
    DOM.btnSaveSprintReflection.addEventListener("click", () => {
      const activeCareer = Storage.getActiveCareer();
      if (!activeCareer) return;
      Storage.saveSprintReflection(DOM.inpSprintReflection?.value || "", activeCareer.id);
      renderAllViews();
    });
  }
  if (DOM.btnCloseSprintModal) {
    DOM.btnCloseSprintModal.addEventListener("click", closeSprintTaskModal);
  }
  if (DOM.btnModalSprintClose) {
    DOM.btnModalSprintClose.addEventListener("click", closeSprintTaskModal);
  }
  if (DOM.modalSprintTask) {
    DOM.modalSprintTask.addEventListener("click", (e) => {
      if (e.target === DOM.modalSprintTask) closeSprintTaskModal();
    });
  }

  // Project Difficulty Filter Chips
  if (DOM.projectFilterChips) {
    DOM.projectFilterChips.addEventListener("click", (e) => {
      const chip = e.target.closest(".filter-chip");
      if (!chip) return;
      activeProjectFilter = chip.getAttribute("data-filter") || "all";
      DOM.projectFilterChips.querySelectorAll(".filter-chip").forEach(c => c.classList.toggle("active", c === chip));
      const activeCareer = Storage.getActiveCareer();
      if (activeCareer) renderProjectStudio(activeCareer.id);
    });
  }

  // Interview Random Question
  if (DOM.btnInterviewRandom) {
    DOM.btnInterviewRandom.addEventListener("click", () => {
      const activeCareer = Storage.getActiveCareer();
      const trackId = activeCareer ? activeCareer.id : "career-fullstack";
      const questions = PREP_DATA[trackId]?.interviews || [];
      if (questions.length > 0) {
        const randomIndex = Math.floor(Math.random() * questions.length);
        activeInterviewQuestionId = questions[randomIndex].id;
        renderInterviewPractice(trackId);
      }
    });
  }

  // AI Roadmap Regeneration
  if (DOM.btnAiRegenerateRoadmap) {
    DOM.btnAiRegenerateRoadmap.addEventListener("click", async () => {
      const activeCareer = Storage.getActiveCareer();
      if (!activeCareer) {
        alert("Please choose a target career before adapting your roadmap.");
        return;
      }
      const profile = Storage.getProfile();
      if (!profile) return;

      DOM.btnAiRegenerateRoadmap.disabled = true;
      const originalText = DOM.btnAiRegenerateRoadmap.textContent;
      DOM.btnAiRegenerateRoadmap.textContent = "⏳ Consulting Gemini AI...";

      try {
        const result = await AIClient.getAiAssistance("personalized_roadmap", activeCareer.id, {
          educationLevel: profile.educationLevel,
          fieldOfStudy: profile.fieldOfStudy,
          interests: profile.interests,
          technicalSkills: profile.technicalSkills,
          weeklyLearningHours: profile.weeklyLearningHours,
          targetTimeline: profile.targetTimeline
        });

        if (result && result.roadmap && Array.isArray(result.roadmap.milestones)) {
          const plan = Storage.getPlan();
          if (plan) {
            plan.learningRoadmap = result.roadmap;
            plan.isLiveAI = Boolean(result.isLiveAI);
            plan.aiMode = result.mode || "deterministic_fallback";
            plan.roadmapProvider = result.provider || (result.isLiveAI ? "Google Gemini" : "Grounded Curriculum");
            Storage.savePlan(plan);
            renderRoadmap(plan);
            const notice = result.isLiveAI
              ? "✨ Personalized Roadmap adapted with Google Gemini!"
              : "Roadmap synthesized from verified curriculum (Deterministic fallback).";
            alert(notice);
          }
        }
      } catch (err) {
        console.error("AI Roadmap Generation Error:", err);
        alert("Could not complete AI adaptation. Your saved roadmap has been preserved.");
      } finally {
        DOM.btnAiRegenerateRoadmap.disabled = false;
        DOM.btnAiRegenerateRoadmap.textContent = originalText;
      }
    });
  }

  // Verification modal events
  DOM.btnCloseVerifyModal.addEventListener("click", closeVerifyModal);
  DOM.btnVerifySkip.addEventListener("click", closeVerifyModal);
  DOM.btnVerifySubmit.addEventListener("click", handleVerifySubmit);
}

/**
 * Check backend API readiness
 */
async function checkApiStatus() {
  try {
    const status = await AIClient.checkServerStatus();
    DOM.apiStatusBadge.innerHTML = `<span class="status-dot"></span><span>Roadmap Preview</span>`;
    DOM.apiStatusBadge.title = "Personalized Roadmap Preview — Rule-based, not AI-generated";
  } catch (e) {
    // Leave default badge
  }
}

/**
 * Switch Active View
 */
function switchView(viewName) {
  if (!DOM.views[viewName]) return;

  currentActiveView = viewName;

  // Toggle views
  Object.keys(DOM.views).forEach(key => {
    if (key === viewName) {
      DOM.views[key].classList.add("active");
    } else {
      DOM.views[key].classList.remove("active");
    }
  });

  // Update nav items
  DOM.navItems.forEach(item => {
    if (item.getAttribute("data-view") === viewName) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Expose switchView globally for inline button onclick handlers
window.switchView = switchView;

/**
 * Enable Application Navigation Tabs
 */
function enableAppNav() {
  DOM.navDashboard.style.display = "inline-flex";
  DOM.navExplorer.style.display = "inline-flex";
  DOM.navSkills.style.display = "inline-flex";
  DOM.navRoadmap.style.display = "inline-flex";
  DOM.navPrep.style.display = "inline-flex";
  DOM.navPassport.style.display = "inline-flex";
  DOM.btnResetPlan.style.display = "inline-flex";
}

/**
 * Disable Navigation Tabs for Unonboarded Users
 */
function disableAppNav() {
  DOM.navDashboard.style.display = "none";
  DOM.navExplorer.style.display = "none";
  DOM.navSkills.style.display = "none";
  DOM.navRoadmap.style.display = "none";
  DOM.navPrep.style.display = "none";
  DOM.navPassport.style.display = "none";
  DOM.btnResetPlan.style.display = "none";
}

/**
 * Onboarding Skills Management
 */
function handleAddOnboardingSkill() {
  const name = DOM.inpSkillName.value.trim();
  const level = DOM.inpSkillLevel.value;
  if (!name) return;

  addSkillToOnboarding(name, level);
  DOM.inpSkillName.value = "";
  DOM.inpSkillName.focus();
}

function addSkillToOnboarding(name, level) {
  const existing = onboardingSkills.find(s => s.name.toLowerCase() === name.toLowerCase());
  if (existing) {
    existing.level = level;
  } else {
    onboardingSkills.push({ name, level, verified: false });
  }
  renderOnboardingSkillList();
}

function removeOnboardingSkill(index) {
  onboardingSkills.splice(index, 1);
  renderOnboardingSkillList();
}

function renderOnboardingSkillList() {
  if (onboardingSkills.length === 0) {
    DOM.onboardingSkillList.innerHTML = `
      <div style="font-size: 0.85rem; color: var(--text-dim); text-align: center; padding: 12px;">
        No skills added yet. Use the input above or quick suggestions to add your skills.
      </div>
    `;
    return;
  }

  DOM.onboardingSkillList.innerHTML = onboardingSkills.map((s, idx) => `
    <div class="skill-entry-row">
      <div class="skill-info">
        <span class="skill-name">${escapeHTML(s.name)}</span>
        <span class="skill-level-badge level-${s.level.toLowerCase()}">${s.level}</span>
        <span class="verification-status-badge ${s.verified ? "status-verified" : "status-self-reported"}">
          ${s.verified ? "✓ Verified" : "Self-Reported"}
        </span>
      </div>
      <button type="button" class="btn btn-outline btn-sm" style="padding: 2px 8px; color: var(--rose-500); border-color: transparent;" onclick="window.removeSkill(${idx})">
        ✕
      </button>
    </div>
  `).join("");
}

// Global hook for inline onclick
window.removeSkill = (index) => removeOnboardingSkill(index);

/**
 * Pre-populate Onboarding Form from Saved Profile
 */
function populateOnboardingFromProfile() {
  const profile = Storage.getProfile();
  if (!profile) return;

  if (DOM.inpEducation) {
    DOM.inpEducation.value = profile.educationLevel || profile.education || "";
  }
  if (DOM.inpField) {
    DOM.inpField.value = profile.fieldOfStudy || "";
  }
  if (DOM.inpWeeklyHours) {
    DOM.inpWeeklyHours.value = String(profile.weeklyLearningHours || profile.weeklyHours || 10);
  }
  if (DOM.inpTimeline) {
    DOM.inpTimeline.value = profile.targetTimeline || "3 Months Semester";
  }
  if (DOM.inpTargetCareer) {
    DOM.inpTargetCareer.value = profile.desiredCareerId || profile.desiredCareer || "not_sure";
  }

  // Pre-select Interest Tags
  const interestsList = (Array.isArray(profile.interests) ? profile.interests : (profile.interests || "").split(","))
    .map(s => String(s).trim().toLowerCase());

  DOM.interestTags.querySelectorAll(".tag-pill").forEach(pill => {
    const val = (pill.getAttribute("data-value") || "").toLowerCase();
    if (interestsList.includes(val)) {
      pill.classList.add("selected");
    } else {
      pill.classList.remove("selected");
    }
  });

  // Pre-load Skills
  const skills = profile.technicalSkills || profile.skills || [];
  if (Array.isArray(skills) && skills.length > 0) {
    onboardingSkills = skills.map(s => ({ ...s }));
    renderOnboardingSkillList();
  }
}

/**
 * Handle Onboarding Form Submit
 */
async function handleOnboardingSubmit(e) {
  e.preventDefault();

  const educationLevel = DOM.inpEducation.value;
  const fieldOfStudy = DOM.inpField.value.trim();
  const selectedInterests = Array.from(DOM.interestTags.querySelectorAll(".tag-pill.selected"))
    .map(el => el.getAttribute("data-value"));
  const desiredCareerId = DOM.inpTargetCareer.value;
  const weeklyLearningHours = Number(DOM.inpWeeklyHours.value) || 10;
  const targetTimeline = DOM.inpTimeline.value;

  // Validation
  if (!educationLevel) {
    alert("Please select your education level.");
    DOM.inpEducation.focus();
    return;
  }
  if (!fieldOfStudy) {
    alert("Please specify your field of study or major.");
    DOM.inpField.focus();
    return;
  }
  if (selectedInterests.length === 0) {
    alert("Please select at least one technical interest so your career recommendations can be personalized.");
    DOM.interestTags.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  if (onboardingSkills.length === 0) {
    alert("Please add at least one existing technical skill so the curriculum engine can perform gap analysis.");
    DOM.inpSkillName.focus();
    return;
  }

  const profilePayload = {
    educationLevel,
    fieldOfStudy,
    interests: selectedInterests,
    technicalSkills: onboardingSkills.map(s => ({ ...s })),
    skillProficiency: onboardingSkills.map(s => s.level),
    desiredCareerId,
    weeklyLearningHours,
    targetTimeline,
    // Backwards compatibility aliases
    education: educationLevel,
    skills: onboardingSkills.map(s => ({ ...s })),
    weeklyHours: weeklyLearningHours
  };

  // Show Loading Screen
  showAiLoadingModal();

  try {
    const planResult = await AIClient.generateCareerPlan(profilePayload);

    // Save profile and plan
    Storage.saveProfile(profilePayload);
    Storage.savePlan(planResult);
    try { localStorage.removeItem("pathpilot_demo_notice"); } catch (e) { /* non-critical */ }
    if (DOM.demoProfileIndicator) {
      DOM.demoProfileIndicator.textContent = "";
      DOM.demoProfileIndicator.style.display = "none";
    }

    if (desiredCareerId && desiredCareerId !== "not_sure") {
      Storage.switchSelectedCareer(desiredCareerId);
    } else {
      Storage.setActiveCareerId(null);
    }

    hideAiLoadingModal();
    enableAppNav();
    renderAllViews();
    switchView("dashboard");
  } catch (err) {
    hideAiLoadingModal();
    console.error("Plan Generation Failed:", err);
    alert(`Career Plan Generation Failed:\n\n${err.message}`);
  }
}

/**
 * Preview Generation Loading Modal Animations
 */
let loadingInterval = null;
function showAiLoadingModal() {
  DOM.modalAiLoading.classList.add("active");
  const steps = [
    "Analyzing academic foundation & skills...",
    "Matching deterministic career pathways...",
    "Calculating personalized skill gaps...",
    "Synthesizing progressive milestone roadmap preview...",
    "Curating hands-on portfolio projects..."
  ];
  let stepIdx = 0;
  DOM.aiLoadingStatusText.textContent = steps[0];
  loadingInterval = setInterval(() => {
    stepIdx = (stepIdx + 1) % steps.length;
    DOM.aiLoadingStatusText.textContent = steps[stepIdx];
  }, 900);
}

function hideAiLoadingModal() {
  DOM.modalAiLoading.classList.remove("active");
  if (loadingInterval) clearInterval(loadingInterval);
}

/**
 * Render All Views from Stored Plan
 */
export function renderAllViews() {
  const plan = Storage.getPlan();
  const profile = Storage.getProfile();
  if (!plan || !profile) return;

  renderDashboard(plan, profile);
  renderCareerExplorer(plan);
  renderSkillAssessment(plan, profile);
  renderRoadmap(plan);
  renderCareerPrep(plan, profile);
  renderPassport(plan, profile);

  // Restore demo profile indicator across reloads
  try {
    const savedNotice = localStorage.getItem("pathpilot_demo_notice");
    if (savedNotice && DOM.demoProfileIndicator) {
      DOM.demoProfileIndicator.textContent = savedNotice;
      DOM.demoProfileIndicator.style.display = "inline-block";
    }
  } catch (e) { /* non-critical */ }
}

/**
 * Render Dashboard View
 */
export function renderDashboard(plan, profile) {
  const activeCareer = Storage.getActiveCareer();
  const metrics = Storage.calculateReadinessMetrics();

  // Student Profile Summary Card - strictly from studentProfile properties
  const interestsList = Array.isArray(profile.interests)
    ? profile.interests
    : (typeof profile.interests === "string" ? profile.interests.split(",").map(s => s.trim()).filter(Boolean) : []);
  const interestsText = interestsList.length > 0 ? interestsList.join(", ") : "None specified";

  if (DOM.dashProfEducation) DOM.dashProfEducation.textContent = profile.educationLevel || profile.education || "B.Tech / B.E.";
  if (DOM.dashProfField) DOM.dashProfField.textContent = profile.fieldOfStudy || "Computer Science";
  if (DOM.dashProfInterests) DOM.dashProfInterests.textContent = interestsText;
  if (DOM.dashProfHours) DOM.dashProfHours.textContent = `${profile.weeklyLearningHours || profile.weeklyHours || 10} Hours / Week`;
  if (DOM.dashProfTimeline) DOM.dashProfTimeline.textContent = profile.targetTimeline || "3 Months Semester";

  const recommendations = plan.recommendedCareers || plan.careerRecommendations || [];

  if (!activeCareer) {
    // Undecided student (Selected "Not Sure")
    DOM.dashGreeting.textContent = `Welcome, Scholar`;
    DOM.dashSub.innerHTML = `Target Goal: <strong style="color: var(--amber-500);">Pending Selection (3 Recommendations Ready)</strong>`;
    DOM.dashTargetRole.textContent = "Track Pending Selection";

    // Populate Career Selector with neutral prompt
    if (DOM.dashCareerSelect) {
      let optionsHtml = `<option value="" disabled selected>Choose a career...</option>`;
      optionsHtml += recommendations.map(c => 
        `<option value="${c.id}">★ ${escapeHTML(c.displayName || c.title)} (${c.matchScore}% Match)</option>`
      ).join("");
      const recIds = new Set(recommendations.map(c => c.id));
      const otherCareers = CAREER_DATABASE.filter(c => !recIds.has(c.id));
      if (otherCareers.length > 0) {
        optionsHtml += `<optgroup label="Other Career Tracks">` + otherCareers.map(c => 
          `<option value="${c.id}">${escapeHTML(c.displayName || c.title)}</option>`
        ).join("") + `</optgroup>`;
      }
      DOM.dashCareerSelect.innerHTML = optionsHtml;
      DOM.dashCareerSelect.value = "";
    }

    if (DOM.dashRecommendationPanel) DOM.dashRecommendationPanel.hidden = false;
    if (DOM.dashRecommendationList) {
      DOM.dashRecommendationList.innerHTML = recommendations.slice(0, 3).map((career, index) => {
        const title = career.displayName || career.title || "Career option";
        const skills = (career.requiredSkills || []).slice(0, 4).map(skill => typeof skill === "string" ? skill : skill.name).filter(Boolean);
        return `
          <article class="dash-recommendation-card">
            <div class="dash-recommendation-card-top">
              <span class="dash-recommendation-rank">MATCH ${index + 1}</span>
              <span class="dash-recommendation-score">${Number(career.matchScore) || 0}% profile match</span>
            </div>
            <h3>${escapeHTML(title)}</h3>
            <p class="dash-recommendation-copy">${escapeHTML(career.whyItMatches || career.whyRecommended || career.tagline || "A possible pathway based on your profile.")}</p>
            <div class="dash-recommendation-skills">${skills.map(skill => `<span>${escapeHTML(skill)}</span>`).join("")}</div>
            <button type="button" class="btn btn-emerald dash-recommendation-action" data-select-career="${escapeHTML(career.id)}">Choose ${escapeHTML(title)} →</button>
          </article>
        `;
      }).join("");
    }

    // KPIs
    DOM.kpiReadinessScore.textContent = `${metrics.score}%`;
    DOM.kpiReadinessBar.style.width = `${metrics.score}%`;
    DOM.kpiReadinessTier.textContent = "Evaluation Baseline";
    DOM.kpiRoadmapPct.textContent = `0%`;
    DOM.kpiRoadmapBar.style.width = `0%`;
    DOM.kpiRoadmapCount.textContent = `Track Pending`;

    const skills = profile.technicalSkills || profile.skills || [];
    const verifiedCount = skills.filter(s => s.verified).length;
    DOM.kpiSkillsCount.textContent = `${skills.length}`;
    DOM.kpiVerifiedCount.textContent = `${verifiedCount} Verified`;
    DOM.kpiVerifiedBar.style.width = `${skills.length > 0 ? (verifiedCount / skills.length) * 100 : 0}%`;

    DOM.kpiRoleMatch.textContent = `--%`;
    DOM.kpiRoleBar.style.width = `0%`;

    // Active Goal Card Prompt
    DOM.dashGoalTitle.textContent = "Select Your Career Pathway";
    DOM.dashGoalTagline.textContent = "3 Objective Recommendations Prepared for You";
    DOM.dashGoalMatch.textContent = "Action Required";
    DOM.dashGoalDesc.textContent = `We analyzed your academic background in ${escapeHTML(profile.fieldOfStudy)}, expressed interests in ${escapeHTML(interestsText)}, and your existing technical skills. Choose one of your 3 recommended tracks below to activate your custom milestone roadmap.`;
    DOM.dashGoalWhy.textContent = "Recommendations reflect structured curriculum matching guidelines mapped to your selected interests and baseline skills.";

    // Action banner
    DOM.dashActionType.textContent = "Next Recommended Step • 5 Mins";
    DOM.dashActionTitle.textContent = "Activate a Recommended Career Pathway";
    DOM.dashActionDesc.textContent = "Choose one of your 3 tailored recommendations to unlock your progressive weekly roadmap and curated portfolio projects.";
    DOM.btnDoNextAction.textContent = "Explore Recommendations 🧭";

    // Strengths
    const strengths = plan.skillAnalysis?.strengths || skills.map(s => ({ name: s.name, level: s.level, verdict: "Demonstrated profile capability" }));
    if (strengths.length > 0) {
      DOM.dashStrengthsList.innerHTML = strengths.slice(0, 3).map(s => `
        <div style="margin-bottom: 12px; padding: 10px 14px; background: var(--bg-surface); border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <span style="font-weight: 700; color: var(--text-main); font-size: 0.9rem;">${escapeHTML(s.name)}</span>
            <span class="skill-level-badge level-${(s.level || "Intermediate").toLowerCase()}">${s.level || "Intermediate"}</span>
          </div>
          <div style="font-size: 0.82rem; color: var(--text-muted);">${escapeHTML(s.verdict || "Demonstrated proficiency")}</div>
        </div>
      `).join("");
    } else {
      DOM.dashStrengthsList.innerHTML = `<p style="font-size: 0.85rem; color: var(--text-dim);">No skills recorded yet.</p>`;
    }

    DOM.dashGapsList.innerHTML = `
      <div style="padding: 16px; text-align: center; background: var(--bg-surface); border-radius: var(--radius-sm); border: 1px dashed var(--border-subtle);">
        <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 10px;">Select a career track to benchmark your skill gaps against industry requirements.</p>
        <button class="btn btn-secondary btn-sm" onclick="window.switchView('explorer')">Explore Paths 🧭</button>
      </div>
    `;

    DOM.dashProjectsList.innerHTML = `
      <div style="padding: 16px; text-align: center; background: var(--bg-surface); border-radius: var(--radius-sm); border: 1px dashed var(--border-subtle);">
        <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 10px;">Curated portfolio projects will appear once an active career track is selected.</p>
        <button class="btn btn-secondary btn-sm" onclick="window.switchView('explorer')">View Recommendations 🧭</button>
      </div>
    `;
    renderCareerSprint(plan, profile);
    return;
  }

  // Active career is selected: hide undecided recommendations and show the selected path.
  if (DOM.dashRecommendationPanel) DOM.dashRecommendationPanel.hidden = true;
  if (DOM.dashRecommendationList) DOM.dashRecommendationList.innerHTML = "";
  const careerTitle = activeCareer.displayName || activeCareer.title;

  DOM.dashGreeting.textContent = `Welcome back, Scholar`;
  DOM.dashSub.innerHTML = `Target Goal: <strong style="color: var(--emerald-400);">${escapeHTML(careerTitle)}</strong>`;
  DOM.dashTargetRole.textContent = careerTitle;

  // Populate Career Track Selector with Canonical IDs and Titles
  if (DOM.dashCareerSelect) {
    let optionsHtml = `<option value="not_sure">Not Sure — clear target career</option>`;
    optionsHtml += recommendations.map(c => 
      `<option value="${c.id}" ${c.id === activeCareer.id ? "selected" : ""}>★ ${escapeHTML(c.displayName || c.title)} (${c.matchScore || 85}% Match)</option>`
    ).join("");

    const recIds = new Set(recommendations.map(c => c.id));
    const otherCareers = CAREER_DATABASE.filter(c => !recIds.has(c.id));
    if (otherCareers.length > 0) {
      optionsHtml += `<optgroup label="Other Career Tracks">` + otherCareers.map(c => 
        `<option value="${c.id}" ${c.id === activeCareer.id ? "selected" : ""}>${escapeHTML(c.displayName || c.title)}</option>`
      ).join("") + `</optgroup>`;
    }

    DOM.dashCareerSelect.innerHTML = optionsHtml;
    DOM.dashCareerSelect.value = activeCareer.id;
  }

  // KPIs
  DOM.kpiReadinessScore.textContent = `${metrics.score}%`;
  DOM.kpiReadinessBar.style.width = `${metrics.score}%`;
  
  let tierLabel = "Foundational Ready";
  if (metrics.score >= 80) tierLabel = "Job-Ready Candidate";
  else if (metrics.score >= 65) tierLabel = "Emerging Competency";
  DOM.kpiReadinessTier.textContent = tierLabel;

  DOM.kpiRoadmapPct.textContent = `${metrics.roadmapProgressPct}%`;
  DOM.kpiRoadmapBar.style.width = `${metrics.roadmapProgressPct}%`;
  DOM.kpiRoadmapCount.textContent = `${metrics.completedMilestones} / ${metrics.totalMilestones} Weeks`;

  const skills = profile.technicalSkills || profile.skills || [];
  const verifiedCount = skills.filter(s => s.verified).length;
  DOM.kpiSkillsCount.textContent = `${skills.length}`;
  DOM.kpiVerifiedCount.textContent = `${verifiedCount} Verified`;
  DOM.kpiVerifiedBar.style.width = `${skills.length > 0 ? (verifiedCount / skills.length) * 100 : 0}%`;

  const matchScore = activeCareer.matchScore || 85;
  DOM.kpiRoleMatch.textContent = `${matchScore}%`;
  DOM.kpiRoleBar.style.width = `${matchScore}%`;

  // Active Goal Card
  DOM.dashGoalTitle.textContent = careerTitle;
  DOM.dashGoalTagline.textContent = activeCareer.tagline || "";
  DOM.dashGoalMatch.textContent = `${activeCareer.matchScore || 88}% Match`;
  DOM.dashGoalDesc.textContent = activeCareer.description || "";
  DOM.dashGoalWhy.textContent = activeCareer.whyItMatches || activeCareer.whyRecommended || "";

  // Next Best Action
  const nextAction = plan.nextBestAction;
  if (nextAction) {
    DOM.dashActionType.textContent = `${nextAction.actionType || "Priority Task"} • ~${nextAction.estimatedMinutes || 45} mins`;
    DOM.dashActionTitle.textContent = nextAction.headline;
    DOM.dashActionDesc.textContent = nextAction.description;
    DOM.btnDoNextAction.textContent = nextAction.ctaText || "Start Milestone →";
  }

  // Strengths List (derived from active career analysis)
  const strengths = plan.skillAnalysis?.strengths || [];
  if (strengths.length > 0) {
    DOM.dashStrengthsList.innerHTML = strengths.slice(0, 3).map(s => `
      <div style="margin-bottom: 12px; padding: 10px 14px; background: var(--bg-surface); border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
          <span style="font-weight: 700; color: var(--text-main); font-size: 0.9rem;">${escapeHTML(s.name)}</span>
          <span class="skill-level-badge level-${(s.level || "Intermediate").toLowerCase()}">${s.level || "Intermediate"}</span>
        </div>
        <div style="font-size: 0.82rem; color: var(--text-muted);">${escapeHTML(s.verdict || "Demonstrated proficiency")}</div>
      </div>
    `).join("");
  } else {
    DOM.dashStrengthsList.innerHTML = `<p style="font-size: 0.85rem; color: var(--text-dim);">No strengths recorded yet.</p>`;
  }

  // Gaps List (derived from active career analysis)
  const criticalGaps = plan.skillGaps?.criticalMissing || [];
  if (criticalGaps.length > 0) {
    DOM.dashGapsList.innerHTML = criticalGaps.slice(0, 3).map(g => `
      <div class="gap-item-card">
        <div class="gap-item-top">
          <span class="gap-item-name">${escapeHTML(g.name)}</span>
          <span class="urgency-badge urgency-high">Critical</span>
        </div>
        <div class="gap-item-reason">${escapeHTML(g.reason)}</div>
      </div>
    `).join("");
  } else {
    DOM.dashGapsList.innerHTML = `<p style="font-size: 0.85rem; color: var(--text-dim);">No critical gaps identified for ${escapeHTML(careerTitle)}.</p>`;
  }

  // Projects List (derived from active career)
  const projects = plan.projectRecommendations || [];
  if (projects.length > 0) {
    DOM.dashProjectsList.innerHTML = projects.slice(0, 2).map(p => `
      <div style="margin-bottom: 12px; padding: 12px; background: var(--bg-surface); border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
          <span style="font-weight: 700; color: var(--text-main); font-size: 0.9rem;">${escapeHTML(p.title)}</span>
          <span class="kpi-badge level-${(p.difficulty || "Intermediate").toLowerCase()}">${p.difficulty}</span>
        </div>
        <div style="font-size: 0.82rem; color: var(--text-muted); line-height: 1.4;">${escapeHTML(p.description)}</div>
      </div>
    `).join("");
  } else {
    DOM.dashProjectsList.innerHTML = `<p style="font-size: 0.85rem; color: var(--text-dim);">No projects recommended.</p>`;
  }

  renderCareerSprint(plan, profile);
}

let activeSprintModalContext = null;

export function renderCareerSprint(plan, profile) {
  if (!DOM.sprintSection) return;
  const activeCareer = Storage.getActiveCareer();

  if (!activeCareer) {
    if (DOM.btnGenerateSprint) DOM.btnGenerateSprint.disabled = true;
    if (DOM.btnRefreshSprint) DOM.btnRefreshSprint.style.display = "none";
    if (DOM.sprintAiBadge) DOM.sprintAiBadge.style.display = "none";
    if (DOM.sprintEmptyState) DOM.sprintEmptyState.style.display = "block";
    if (DOM.sprintActiveBody) DOM.sprintActiveBody.style.display = "none";
    return;
  }

  if (DOM.btnGenerateSprint) DOM.btnGenerateSprint.disabled = false;
  const { activeSprint } = Storage.getCareerSprint(activeCareer.id);
  const metrics = Storage.getSprintMetrics(activeCareer.id);

  if (!activeSprint || !metrics.hasSprint) {
    if (DOM.btnGenerateSprint) DOM.btnGenerateSprint.style.display = "inline-flex";
    if (DOM.btnRefreshSprint) DOM.btnRefreshSprint.style.display = "none";
    if (DOM.sprintAiBadge) DOM.sprintAiBadge.style.display = "none";
    if (DOM.sprintEmptyState) DOM.sprintEmptyState.style.display = "block";
    if (DOM.sprintActiveBody) DOM.sprintActiveBody.style.display = "none";
    return;
  }

  if (DOM.btnGenerateSprint) DOM.btnGenerateSprint.style.display = "none";
  if (DOM.btnRefreshSprint) DOM.btnRefreshSprint.style.display = "inline-flex";
  if (DOM.sprintEmptyState) DOM.sprintEmptyState.style.display = "none";
  if (DOM.sprintActiveBody) DOM.sprintActiveBody.style.display = "block";

  if (DOM.sprintAiBadge) {
    DOM.sprintAiBadge.style.display = "inline-block";
    DOM.sprintAiBadge.textContent = activeSprint.isLiveAI ? "🤖 Gemini-Generated Career Sprint" : "📋 Rule-based Sprint Preview";
    DOM.sprintAiBadge.style.background = activeSprint.isLiveAI ? "rgba(59,130,246,0.2)" : "rgba(16,185,129,0.15)";
    DOM.sprintAiBadge.style.color = activeSprint.isLiveAI ? "#93c5fd" : "var(--emerald-400)";
    DOM.sprintAiBadge.style.border = activeSprint.isLiveAI ? "1px solid rgba(59,130,246,0.4)" : "1px solid rgba(16,185,129,0.35)";
  }

  const careerTitle = activeCareer.displayName || activeCareer.title;
  if (DOM.sprintSubtitle) DOM.sprintSubtitle.textContent = activeSprint.weeklyOutcome || `7-day plan for ${careerTitle}`;
  if (DOM.sprintStatCareer) DOM.sprintStatCareer.textContent = careerTitle;
  if (DOM.sprintStatDates) DOM.sprintStatDates.textContent = `${activeSprint.startDate} → ${activeSprint.endDate}`;
  if (DOM.sprintStatHours) DOM.sprintStatHours.textContent = `${activeSprint.weeklyHours} hrs/wk`;
  if (DOM.sprintStatPct) DOM.sprintStatPct.textContent = `${metrics.completionPct}%`;
  if (DOM.sprintStatCounts) DOM.sprintStatCounts.textContent = `${metrics.completedTasks} done / ${metrics.remainingTasks} left`;
  if (DOM.sprintStatTime) DOM.sprintStatTime.textContent = `${metrics.totalMinutes}m / ${metrics.remainingMinutes}m left`;
  if (DOM.sprintProgressBar) DOM.sprintProgressBar.style.width = `${metrics.completionPct}%`;

  if (DOM.sprintNextActionText) {
    DOM.sprintNextActionText.textContent = metrics.nextRecommendedTask
      ? `Day ${metrics.nextRecommendedTask.day}: ${metrics.nextRecommendedTask.title} (${metrics.nextRecommendedTask.estimatedMinutes}m)`
      : "All sprint tasks completed! Review your reflection or refresh for next week.";
  }

  if (DOM.sprintCompleteBanner) {
    DOM.sprintCompleteBanner.style.display = metrics.totalTasks > 0 && metrics.remainingTasks === 0 ? "block" : "none";
  }

  if (DOM.inpSprintReflection) {
    DOM.inpSprintReflection.value = activeSprint.reflection || "";
  }
  if (DOM.sprintAchievementSummary) {
    DOM.sprintAchievementSummary.textContent = `Student-tracked summary: ${metrics.completedTasks} of ${metrics.totalTasks} tasks completed (${metrics.completedMinutes} mins logged across ${metrics.historyCount} archived sprint(s)).`;
  }

  const tasksByDay = new Map();
  for (let d = 1; d <= 7; d++) tasksByDay.set(d, []);
  (activeSprint.tasks || []).forEach(t => {
    const dayNum = Math.max(1, Math.min(7, Number(t.day) || 1));
    tasksByDay.get(dayNum).push(t);
  });

  if (DOM.sprintDaysGrid) {
    const startBase = new Date(`${activeSprint.startDate}T00:00:00.000Z`);
    DOM.sprintDaysGrid.innerHTML = Array.from({ length: 7 }, (_, idx) => {
      const dayNum = idx + 1;
      const dayTasks = tasksByDay.get(dayNum) || [];
      const dayDate = !Number.isNaN(startBase.getTime())
        ? new Date(startBase.getTime() + idx * 86400000).toISOString().slice(0, 10)
        : "";
      const doneInDay = dayTasks.filter(t => t.completed).length;
      const allDayDone = dayTasks.length > 0 && doneInDay === dayTasks.length;

      return `
        <div class="sprint-day-card ${allDayDone ? "day-complete" : ""}">
          <div class="sprint-day-header">
            <span>Day ${dayNum} • ${escapeHTML(dayDate)}</span>
            <span style="color: ${allDayDone ? "var(--emerald-400)" : "var(--text-dim)"};">
              ${dayTasks.length > 0 ? `${doneInDay}/${dayTasks.length}` : "Rest / Buffer"}
            </span>
          </div>
          ${dayTasks.length === 0 ? `
            <div style="font-size: 0.78rem; color: var(--text-dim); padding: 6px 0;">
              Buffer day for catch-up or deeper practice.
            </div>
          ` : dayTasks.map(t => `
            <div class="sprint-task-card ${t.completed ? "task-done" : ""}">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 6px;">
                <span class="badge" style="font-size: 0.68rem; padding: 2px 6px; background: rgba(59,130,246,0.14); color: #93c5fd; border-radius: 4px;">${escapeHTML(t.category)}</span>
                <span style="font-size: 0.72rem; color: var(--text-muted);">${t.estimatedMinutes}m • ${escapeHTML(t.priority)}</span>
              </div>
              <div style="font-size: 0.86rem; font-weight: 700; color: var(--text-main); ${t.completed ? "text-decoration: line-through; opacity: 0.78;" : ""}">
                ${escapeHTML(t.title)}
              </div>
              <div style="font-size: 0.76rem; color: var(--text-muted); line-height: 1.35;">
                ${escapeHTML(t.description)}
              </div>
              <div class="sprint-task-actions">
                <button type="button" class="btn ${t.completed ? "btn-outline" : "btn-emerald"} btn-xs" onclick="window.toggleSprintTaskCompletion('${t.id}', '${activeCareer.id}')">
                  ${t.completed ? "Undo Completion" : "Mark Complete"}
                </button>
                <button type="button" class="btn btn-outline btn-xs" onclick="window.openSprintTaskModal('${t.id}', '${activeCareer.id}')">
                  View Task Details
                </button>
                ${t.relatedMilestoneWeek ? `
                  <button type="button" class="btn btn-outline btn-xs" onclick="window.jumpToRoadmapMilestone(${t.relatedMilestoneWeek})">
                    View Related Roadmap
                  </button>
                ` : ""}
                ${t.relatedProjectId ? `
                  <button type="button" class="btn btn-outline btn-xs" onclick="window.jumpToPrepProject('${activeCareer.id}')">
                    View Related Project
                  </button>
                ` : ""}
              </div>
            </div>
          `).join("")}
        </div>
      `;
    }).join("");
  }
}

async function handleGenerateSprint(isRefresh) {
  const activeCareer = Storage.getActiveCareer();
  const profile = Storage.getProfile() || {};
  const plan = Storage.getPlan() || {};
  if (!activeCareer) {
    alert("Please select an active career track first.");
    return;
  }

  const existing = Storage.getCareerSprint(activeCareer.id);
  if (isRefresh && existing.activeSprint) {
    const confirmed = confirm(
      "Generate a fresh 7-day Career Sprint?\n\nYour current sprint summary will be archived in history, and your roadmap, project milestones, and portfolio evidence will be preserved."
    );
    if (!confirmed) return;
  }

  if (DOM.sprintErrorBanner) DOM.sprintErrorBanner.style.display = "none";
  if (DOM.sprintLoadingBanner) DOM.sprintLoadingBanner.style.display = "block";
  if (DOM.btnGenerateSprint) DOM.btnGenerateSprint.disabled = true;
  if (DOM.btnRefreshSprint) DOM.btnRefreshSprint.disabled = true;

  try {
    const completedMilestones = Storage.getCompletedMilestones(activeCareer.id);
    const prepState = Storage.getPrepState(activeCareer.id);
    const evidenceCount = Storage.getCareerPortfolioEvidence(activeCareer.id).length;
    const developingSkills = [
      ...(plan.skillGaps?.criticalMissing || []),
      ...(plan.skillGaps?.secondaryMissing || [])
    ].map(g => g.name).filter(Boolean);
    const prevSummary = existing.history?.[0] || null;
    const prevMissedProject = Boolean(prevSummary?.missedCategories?.includes("Project Work"));

    const result = await AIClient.getAiAssistance("career_sprint_generation", activeCareer.id, {
      educationLevel: profile.educationLevel || profile.education,
      experienceLevel: (profile.technicalSkills || []).some(s => s.level === "Advanced") ? "Intermediate-Advanced" : "Student / Early-Career",
      technicalSkills: profile.technicalSkills || profile.skills || [],
      developingSkills,
      weeklyLearningHours: Number(profile.weeklyLearningHours || profile.weeklyHours) || 10,
      targetTimeline: profile.targetTimeline || "3 Months Semester",
      completedMilestones,
      portfolioEvidenceCount: evidenceCount,
      interviewAttemptCount: Object.keys(prepState.interviews || {}).length,
      previousSprintSummary: prevSummary,
      prevMissedProject
    });

    if (!result || !result.sprint || !Array.isArray(result.sprint.tasks)) {
      throw new Error("Invalid sprint payload returned.");
    }

    Storage.saveCareerSprint({
      ...result.sprint,
      isLiveAI: Boolean(result.isLiveAI),
      mode: result.mode,
      model: result.model || null
    }, activeCareer.id);

    renderAllViews();
  } catch (err) {
    console.error("Career Sprint generation error:", err);
    if (DOM.sprintErrorText) {
      DOM.sprintErrorText.textContent = `Could not generate sprint: ${err.message || "Unexpected error"}`;
    }
    if (DOM.sprintErrorBanner) DOM.sprintErrorBanner.style.display = "flex";
  } finally {
    if (DOM.sprintLoadingBanner) DOM.sprintLoadingBanner.style.display = "none";
    if (DOM.btnGenerateSprint) DOM.btnGenerateSprint.disabled = false;
    if (DOM.btnRefreshSprint) DOM.btnRefreshSprint.disabled = false;
  }
}

window.toggleSprintTaskCompletion = (taskId, careerId) => {
  Storage.toggleSprintTask(taskId, careerId);
  renderAllViews();
};

window.openSprintTaskModal = (taskId, careerId) => {
  if (!DOM.modalSprintTask) return;
  const { activeSprint } = Storage.getCareerSprint(careerId);
  const task = (activeSprint?.tasks || []).find(t => t.id === taskId);
  if (!task) return;

  activeSprintModalContext = { taskId, careerId };
  if (DOM.modalSprintMeta) DOM.modalSprintMeta.textContent = `Day ${task.day} (${task.date}) • ${task.category} • ${task.estimatedMinutes}m`;
  if (DOM.modalSprintTitle) DOM.modalSprintTitle.textContent = task.title;
  if (DOM.modalSprintDesc) DOM.modalSprintDesc.textContent = task.description;
  if (DOM.modalSprintObjective) DOM.modalSprintObjective.textContent = task.learningObjective || "—";
  if (DOM.modalSprintCriteria) DOM.modalSprintCriteria.textContent = task.completionCriteria || "—";
  if (DOM.modalSprintSkill) DOM.modalSprintSkill.textContent = task.relatedSkill || "—";

  if (DOM.modalSprintResourceRow && DOM.modalSprintResourceLink) {
    if (task.resourceUrl && task.resourceTitle) {
      DOM.modalSprintResourceRow.style.display = "block";
      DOM.modalSprintResourceLink.href = task.resourceUrl;
      DOM.modalSprintResourceLink.textContent = `${task.resourceTitle} ↗`;
    } else {
      DOM.modalSprintResourceRow.style.display = "none";
    }
  }

  if (DOM.btnModalSprintRoadmap) {
    DOM.btnModalSprintRoadmap.style.display = task.relatedMilestoneWeek ? "inline-flex" : "none";
    DOM.btnModalSprintRoadmap.onclick = () => {
      closeSprintTaskModal();
      window.jumpToRoadmapMilestone(task.relatedMilestoneWeek);
    };
  }
  if (DOM.btnModalSprintProject) {
    DOM.btnModalSprintProject.style.display = task.relatedProjectId ? "inline-flex" : "none";
    DOM.btnModalSprintProject.onclick = () => {
      closeSprintTaskModal();
      window.jumpToPrepProject(careerId);
    };
  }
  if (DOM.btnModalSprintToggle) {
    DOM.btnModalSprintToggle.textContent = task.completed ? "Undo Completion" : "Mark Complete";
    DOM.btnModalSprintToggle.onclick = () => {
      Storage.toggleSprintTask(taskId, careerId);
      closeSprintTaskModal();
      renderAllViews();
    };
  }

  DOM.modalSprintTask.classList.add("active");
};

function closeSprintTaskModal() {
  if (DOM.modalSprintTask) DOM.modalSprintTask.classList.remove("active");
  activeSprintModalContext = null;
}

/**
 * Render Career Explorer View
 */
export function renderCareerExplorer(plan) {
  const careers = plan.recommendedCareers || plan.careerRecommendations || [];
  const activeCareer = Storage.getActiveCareer();
  const activeId = activeCareer ? activeCareer.id : null;

  if (DOM.explorerAiModePill) {
    if (plan.careerAiMode === "gemini_live" || plan.isLiveCareerAi) {
      DOM.explorerAiModePill.textContent = "✨ Recommended by Gemini 3.8 Flash (Live AI)";
      DOM.explorerAiModePill.style.background = "rgba(16, 185, 129, 0.15)";
      DOM.explorerAiModePill.style.borderColor = "rgba(16, 185, 129, 0.4)";
      DOM.explorerAiModePill.style.color = "#6ee7b7";
      if (DOM.explorerDescText) {
        DOM.explorerDescText.innerHTML = "<strong>AI-Calibrated Recommendations:</strong> Synthesized by Google Gemini 3.8 Flash considering your academic background, technical interests, and skill baseline.";
      }
    } else {
      DOM.explorerAiModePill.textContent = "Rule-based Preview Matching";
      DOM.explorerAiModePill.style.background = "rgba(59, 130, 246, 0.15)";
      DOM.explorerAiModePill.style.borderColor = "rgba(59, 130, 246, 0.4)";
      DOM.explorerAiModePill.style.color = "#93c5fd";
      if (DOM.explorerDescText) {
        DOM.explorerDescText.innerHTML = "<strong>Personalized Roadmap Preview — Rule-based, not AI-generated.</strong> Deterministically calculated from your educational background, interests, and skill strengths. Select any role to calibrate your roadmap.";
      }
    }
  }

  DOM.careerCardsContainer.innerHTML = careers.map(c => {
    const isActive = activeId && (c.id === activeId || c.title?.toLowerCase() === activeId?.toLowerCase());
    const title = c.displayName || c.title;
    return `
      <div class="career-card ${isActive ? "active-target" : ""}" id="career-card-${c.id}">
        <div class="career-card-top">
          <div>
            <h3 class="career-card-title">${escapeHTML(title)}</h3>
            <p class="career-card-tagline">${escapeHTML(c.tagline || "")}</p>
          </div>
          <span class="match-badge">${c.matchScore || 85}% Match</span>
        </div>

        <p class="career-card-desc">${escapeHTML(c.description || "")}</p>

        <div class="why-match-box">
          <div class="why-match-title">Why It Matches Your Profile</div>
          <div class="why-match-text">${escapeHTML(c.whyItMatches || c.whyRecommended || "")}</div>
        </div>

        ${c.gapNotice ? `
        <div style="margin-top: 8px; font-size: 0.8rem; background: rgba(239,68,68,0.1); border-left: 2px solid #ef4444; padding: 6px 10px; border-radius: 4px; color: #fca5a5;">
          <strong>Target Skills to Develop:</strong> ${escapeHTML(c.gapNotice)}
        </div>` : ""}

        ${Array.isArray(c.strengthsMatch) && c.strengthsMatch.length > 0 ? `
        <div style="margin-top: 6px; font-size: 0.8rem; background: rgba(16,185,129,0.1); border-left: 2px solid #10b981; padding: 6px 10px; border-radius: 4px; color: #6ee7b7;">
          <strong>Strengths Aligned:</strong> ${escapeHTML(c.strengthsMatch.join(", "))}
        </div>` : ""}

        <div style="margin-top: 12px; margin-bottom: 12px;">
          <div style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: 8px;">Key Required Skills</div>
          <div class="skills-pill-group">
            ${(c.requiredSkills || []).map(s => `
              <span class="skill-tag">${escapeHTML(typeof s === "string" ? s : s.name)}</span>
            `).join("")}
          </div>
        </div>

        <div style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 16px;">
          <div>📈 <strong>Market outlook:</strong> ${escapeHTML(c.growthOutlook || "High industry demand")}</div>
          <div>💰 <strong>Salary data:</strong> ${escapeHTML(c.marketSalaryRange || "₹6 LPA – ₹24 LPA (Tiered by experience)")}</div>
        </div>

        <div class="career-card-footer">
          ${isActive ? `
            <span class="status-pill" style="border-color: var(--emerald-500); color: var(--emerald-400);">
              ✓ Active Target Role
            </span>
          ` : `
            <button class="btn btn-emerald btn-sm" onclick="window.selectTargetCareer('${c.id}')">
              Set as Active Goal 🎯
            </button>
          `}
        </div>
      </div>
    `;
  }).join("");

  renderCareerSimulator(plan, Storage.getProfile() || {});
}

/**
 * Handle AI Career Recommendations query
 */
async function handleAiCareerRecommendations(triggerBtn) {
  const profile = Storage.getProfile();
  const plan = Storage.getPlan();
  if (!profile || !plan) {
    alert("Please complete initial onboarding first.");
    return;
  }

  const originalText = triggerBtn ? triggerBtn.textContent : "✨ Consult Gemini AI for Recommendations";
  if (triggerBtn) {
    triggerBtn.disabled = true;
    triggerBtn.textContent = "⏳ Consulting Gemini AI...";
  }

  try {
    const result = await AIClient.getAiAssistance("career_recommendations", "not_sure", {
      educationLevel: profile.educationLevel,
      fieldOfStudy: profile.fieldOfStudy,
      interests: profile.interests,
      technicalSkills: profile.technicalSkills || profile.skills,
      weeklyLearningHours: profile.weeklyLearningHours,
      targetTimeline: profile.targetTimeline
    });

    if (result && Array.isArray(result.recommendations) && result.recommendations.length > 0) {
      const updatedRecs = result.recommendations.map((rec, idx) => {
        const canonical = CAREER_DATABASE.find(c => c.id === rec.id) || {};
        const score = typeof rec.matchScore === "number" ? rec.matchScore : Math.max(75, 94 - idx * 6);
        return {
          ...canonical,
          id: rec.id || canonical.id,
          displayName: canonical.displayName || rec.displayName || canonical.title,
          title: canonical.title || rec.displayName,
          matchScore: score,
          whyItMatches: rec.reason || rec.whyRecommended || canonical.whyItMatches,
          whyRecommended: rec.reason || rec.whyRecommended || canonical.whyItMatches,
          strengthsMatch: Array.isArray(rec.strengths) ? rec.strengths : [],
          gapNotice: Array.isArray(rec.skillsToDevelop) ? rec.skillsToDevelop.join(", ") : (rec.nextAction || "")
        };
      }).filter(r => r.id);

      if (updatedRecs.length > 0) {
        plan.recommendedCareers = updatedRecs;
        plan.careerRecommendations = updatedRecs;
        plan.careerAiMode = result.mode;
        plan.isLiveCareerAi = Boolean(result.isLiveAI);
        Storage.savePlan(plan);
        renderAllViews();
        if (result.isLiveAI) {
          alert("✨ Google Gemini AI successfully analyzed your profile and generated tailored career recommendations!");
        } else {
          alert("ℹ️ Generated career recommendations using deterministic engine (GEMINI_API_KEY not configured).");
        }
      }
    } else {
      alert("Could not retrieve AI career recommendations. Please try again.");
    }
  } catch (err) {
    console.error("Career recommendation AI error:", err);
    alert("Error fetching AI recommendations: " + (err.message || "Unknown error"));
  } finally {
    if (triggerBtn) {
      triggerBtn.disabled = false;
      triggerBtn.textContent = originalText;
    }
  }
}

// Global hook to switch active career
window.selectTargetCareer = (careerId) => {
  const selected = Storage.switchSelectedCareer(careerId);
  if (!selected) {
    renderAllViews();
    alert("That career option could not be selected. Please choose one of the listed career tracks.");
    return false;
  }
  renderAllViews();
  switchView("dashboard");
  return true;
};

/**
 * Render Career Path Simulator (Inside Career Explorer)
 */
export function renderCareerSimulator(plan, profile) {
  if (!DOM.simulatorCareerPills) return;

  const CANONICAL_TRACKS = [
    { id: "career-ai-ml", name: "AI/ML Engineer" },
    { id: "career-data-science", name: "Data Scientist" },
    { id: "career-fullstack", name: "Full Stack Developer" },
    { id: "career-frontend", name: "Frontend Developer" },
    { id: "career-backend", name: "Backend Developer" },
    { id: "career-cybersecurity", name: "Cybersecurity Analyst" },
    { id: "career-cloud-devops", name: "Cloud & DevOps Engineer" }
  ];

  // Render toggle pills
  DOM.simulatorCareerPills.innerHTML = CANONICAL_TRACKS.map(track => {
    const isSelected = simulatorSelectedIds.has(track.id);
    return `
      <div class="tag-pill ${isSelected ? "selected" : ""}" data-track-id="${track.id}" onclick="window.toggleSimulatorTrack('${track.id}')">
        ${isSelected ? "✓ " : ""}${escapeHTML(track.name)}
      </div>
    `;
  }).join("");

  DOM.simulatorSelectedCount.textContent = String(simulatorSelectedIds.size);
  DOM.btnSimulateCareers.disabled = simulatorSelectedIds.size < 2;

  if (simulatorSelectedIds.size < 2) {
    DOM.simulatorResultsArea.style.display = "none";
    return;
  }

  DOM.simulatorResultsArea.style.display = "block";

  const studentSkills = (profile.technicalSkills || profile.skills || []).map(s => (s.name || s).toLowerCase());
  const activeId = Storage.getActiveCareerId();

  // --- Auto deterministic verdict (shown immediately, upgradeable via Gemini AI button) ---
  if (DOM.simulatorVerdictCard && !DOM.simulatorVerdictCard.dataset.liveAi) {
    const selectedArr = Array.from(simulatorSelectedIds);
    const rankedTracks = selectedArr.map(id => {
      const c = CAREER_DATABASE.find(item => item.id === id) || {};
      const reqSkills = c.requiredSkills || [];
      const reqSkillNames = reqSkills.map(s => typeof s === "string" ? s : (s.name || String(s)));
      const matched = reqSkillNames.filter(sName =>
        studentSkills.some(st => st.includes(sName.toLowerCase()) || sName.toLowerCase().includes(st))
      );
      const matchPct = reqSkillNames.length > 0 ? Math.round((matched.length / reqSkillNames.length) * 100) : 0;
      return { id, name: c.displayName || id, matched: matched.length, total: reqSkillNames.length, matchPct };
    }).sort((a, b) => b.matchPct - a.matchPct);

    const best = rankedTracks[0];
    const second = rankedTracks[1];
    const diff = best.matchPct - second.matchPct;
    let verdict;
    if (diff >= 20) {
      verdict = `📊 Based on your current skill profile, **${best.name}** is the strongest fit — you match ${best.matchPct}% of required competencies, which is ${diff} percentage points ahead of ${second.name} (${second.matchPct}%). Consider anchoring your roadmap on ${best.name} while exploring the others for breadth.`;
    } else if (diff >= 8) {
      verdict = `📊 Your skills align well with **${best.name}** (${best.matchPct}% match) and closely with **${second.name}** (${second.matchPct}% match). Both are realistic goals — the ${diff}-point advantage in ${best.name} reflects deeper existing competency. Click "✨ Compare with Gemini AI" for a strategic career narrative.`;
    } else {
      verdict = `📊 Your skill profile shows near-equal affinity across the selected tracks (${rankedTracks.map(t => `${t.name}: ${t.matchPct}%`).join(", ")}). These roles share strong foundational overlap. Click "✨ Compare with Gemini AI" for personalised strategic guidance on which to pursue first.`;
    }

    DOM.simulatorVerdictCard.style.display = "block";
    DOM.simulatorVerdictText.textContent = verdict.replace(/\*\*(.*?)\*\*/g, "$1");
    if (DOM.simulatorAiBadge) {
      DOM.simulatorAiBadge.textContent = "Rule-based Preview";
      DOM.simulatorAiBadge.style.background = "rgba(16,185,129,0.15)";
      DOM.simulatorAiBadge.style.color = "var(--emerald-400)";
    }
    DOM.simulatorVerdictCard.dataset.liveAi = "";
  }

  DOM.simulatorCardsGrid.innerHTML = Array.from(simulatorSelectedIds).map(id => {
    const c = CAREER_DATABASE.find(item => item.id === id) || {};
    const title = c.displayName || c.title || id;
    const reqSkills = c.requiredSkills || [];
    const reqSkillNames = reqSkills.map(s => typeof s === "string" ? s : (s.name || String(s)));
    const matched = reqSkillNames.filter(sName => studentSkills.some(st => st.includes(sName.toLowerCase()) || sName.toLowerCase().includes(st)));
    const missing = reqSkillNames.filter(sName => !studentSkills.some(st => st.includes(sName.toLowerCase()) || sName.toLowerCase().includes(st)));
    const prep = PREP_DATA[id] || {};
    const starterProj = prep.projects?.[0] || { title: "Foundations Showcase", deliverable: "Tested application" };
    const resource = prep.resources?.[0] || { title: "Official Documentation", url: "#" };
    const isActive = activeId === id;
    const weeklyHours = Number(profile.weeklyLearningHours) || 10;
    const estWeeks = Math.max(6, Math.round(missing.length * 2.2));

    return `
      <div class="simulator-card" id="sim-card-${id}">
        <div class="sim-header">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 4px;">
            <h4 class="sim-title">${escapeHTML(title)}</h4>
            <span class="sim-match-pill">${matched.length}/${reqSkills.length} Skills Matched</span>
          </div>
          <div style="font-size: 0.82rem; color: var(--text-muted);">${escapeHTML(c.tagline || "")}</div>
        </div>

        <div class="sim-section">
          <div class="sim-sec-title">Matching Strengths (${matched.length})</div>
          <div class="sim-tag-group">
            ${matched.length > 0 ? matched.map(m => `<span class="sim-tag-strength">${escapeHTML(m)}</span>`).join("") : `<span style="font-size: 0.76rem; color: var(--text-dim);">No direct skill overlap</span>`}
          </div>
        </div>

        <div class="sim-section">
          <div class="sim-sec-title">Priority Skills to Develop (${missing.length})</div>
          <div class="sim-tag-group">
            ${missing.slice(0, 4).map(m => `<span class="sim-tag-gap">${escapeHTML(m)}</span>`).join("")}
          </div>
        </div>

        <div class="sim-meta-box">
          <div style="margin-bottom: 6px;">
            <strong>🛠️ Starter Project:</strong> ${escapeHTML(starterProj.title)}
          </div>
          <div style="margin-bottom: 6px;">
            <strong>⏱️ Estimated Timeline:</strong> ~${estWeeks} Weeks (${weeklyHours} hrs/week)
          </div>
          <div>
            <strong>📚 Core Resource:</strong> <a href="${escapeHTML(resource.url)}" target="_blank" rel="noopener" style="color: var(--blue-400); text-decoration: underline;">${escapeHTML(resource.title)} ↗</a>
          </div>
        </div>

        <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 14px;">
          <strong>Next Action:</strong> ${missing.length > 0 ? `Begin ${escapeHTML(missing[0])} fundamentals via Week 1 milestone.` : `Start building ${escapeHTML(starterProj.title)}.`}
        </div>

        ${isActive ? `
          <button type="button" class="btn btn-secondary sim-active-btn" disabled>
            ✓ Currently Active Goal
          </button>
        ` : `
          <button type="button" class="btn btn-emerald sim-active-btn" onclick="window.confirmSetGoalFromSimulator('${id}', '${escapeHTML(title)}')">
            Set as Active Goal 🎯
          </button>
        `}
      </div>
    `;
  }).join("");
}

window.toggleSimulatorTrack = (trackId) => {
  if (simulatorSelectedIds.has(trackId)) {
    simulatorSelectedIds.delete(trackId);
  } else {
    if (simulatorSelectedIds.size >= 3) {
      alert("You can select up to 3 career tracks to compare simultaneously.");
      return;
    }
    simulatorSelectedIds.add(trackId);
  }
  // Reset live-AI flag so deterministic verdict re-computes when tracks change
  if (DOM.simulatorVerdictCard) {
    delete DOM.simulatorVerdictCard.dataset.liveAi;
  }
  const plan = Storage.getPlan() || {};
  const profile = Storage.getProfile() || {};
  renderCareerSimulator(plan, profile);
};

window.confirmSetGoalFromSimulator = (trackId, trackTitle) => {
  const confirmed = confirm(
    `Set "${trackTitle}" as your active career goal?\n\n` +
    `This will recalibrate your learning roadmap and skill gaps to this target, while preserving your profile, verified skills, and interview history.`
  );
  if (confirmed) {
    window.selectTargetCareer(trackId);
  }
};

/**
 * Handle AI Comparison in Career Simulator
 */
async function handleSimulateCareers() {
  if (simulatorSelectedIds.size < 2) {
    alert("Please select at least 2 career tracks to compare.");
    return;
  }

  const profile = Storage.getProfile() || {};
  const selectedArr = Array.from(simulatorSelectedIds);
  const origText = DOM.btnSimulateCareers.textContent;
  DOM.btnSimulateCareers.disabled = true;
  DOM.btnSimulateCareers.textContent = "⏳ Comparing with Gemini AI...";

  try {
    const result = await AIClient.getAiAssistance("career_comparison", selectedArr[0], {
      careerIds: selectedArr,
      skills: profile.technicalSkills || profile.skills,
      interests: profile.interests,
      educationLevel: profile.educationLevel,
      fieldOfStudy: profile.fieldOfStudy,
      weeklyLearningHours: profile.weeklyLearningHours
    });

    if (result) {
      DOM.simulatorVerdictCard.style.display = "block";
      DOM.simulatorVerdictText.textContent = result.comparativeVerdict || result.feedback || "Strategic comparative analysis generated.";
      DOM.simulatorAiBadge.textContent = result.isLiveAI ? "🤖 Gemini Live" : "Rule-based Comparison";
      DOM.simulatorAiBadge.style.background = result.isLiveAI ? "rgba(59,130,246,0.2)" : "rgba(16,185,129,0.15)";
      DOM.simulatorAiBadge.style.color = result.isLiveAI ? "#60a5fa" : "var(--emerald-400)";
      // Mark as live-AI so deterministic verdict doesn't overwrite on next track toggle
      DOM.simulatorVerdictCard.dataset.liveAi = result.isLiveAI ? "true" : "fallback";

      // If bestFitCareerId returned, highlight it
      const bestId = result.bestFitCareerId;
      if (bestId) {
        document.querySelectorAll(".simulator-card").forEach(c => {
          c.classList.remove("sim-best-fit");
          const existingBadge = c.querySelector(".sim-best-fit-badge");
          if (existingBadge) existingBadge.remove();
        });
        const bestCard = document.getElementById(`sim-card-${bestId}`);
        if (bestCard) {
          bestCard.classList.add("sim-best-fit");
          const badge = document.createElement("div");
          badge.className = "sim-best-fit-badge";
          badge.textContent = "⭐ Recommended Fit";
          bestCard.appendChild(badge);
        }
      }
    }
  } catch (err) {
    console.error("Simulator comparison error:", err);
    alert("Error performing AI career comparison: " + (err.message || "Unknown error"));
  } finally {
    DOM.btnSimulateCareers.disabled = false;
    DOM.btnSimulateCareers.textContent = origText;
  }
}

/**
 * Load Synthetic Demo Profile (For Hackathon Judges & Evaluators)
 */
function loadDemoProfile(profileType) {
  let demoProfile;
  let demoNotice;

  if (profileType === "ai-math") {
    demoProfile = {
      educationLevel: "B.Tech / B.E. (3rd-4th Year)",
      fieldOfStudy: "Computer Science & Engineering",
      interests: ["Artificial Intelligence", "Data Science & Analytics"],
      technicalSkills: [
        { name: "Python", level: "Intermediate", verified: true },
        { name: "Linear Algebra", level: "Intermediate", verified: false },
        { name: "PyTorch", level: "Beginner", verified: false }
      ],
      desiredCareerId: "not_sure",
      weeklyLearningHours: 10,
      targetTimeline: "3 Months Semester"
    };
    demoNotice = "Profile A: AI & Math Focus (10h/wk)";
  } else if (profileType === "web-ui") {
    demoProfile = {
      educationLevel: "BCA / MCA",
      fieldOfStudy: "Computer Applications",
      interests: ["Web Development", "Full-Stack Systems"],
      technicalSkills: [
        { name: "JavaScript", level: "Intermediate", verified: true },
        { name: "React", level: "Intermediate", verified: false },
        { name: "CSS", level: "Intermediate", verified: false }
      ],
      desiredCareerId: "not_sure",
      weeklyLearningHours: 6,
      targetTimeline: "2 Months Break"
    };
    demoNotice = "Profile B: Web & UI Focus (6h/wk)";
  } else {
    return;
  }

  Storage.saveProfile(demoProfile);
  const plan = PreviewEngine.generatePreviewPlan(demoProfile);
  Storage.savePlan(plan);

  // Persist demo indicator so it survives page reload
  try { localStorage.setItem("pathpilot_demo_notice", demoNotice); } catch (e) { /* non-critical */ }

  // Sync inputs
  if (DOM.inpEducation) DOM.inpEducation.value = demoProfile.educationLevel;
  if (DOM.inpField) DOM.inpField.value = demoProfile.fieldOfStudy;
  if (DOM.inpWeeklyHours) DOM.inpWeeklyHours.value = demoProfile.weeklyLearningHours;
  if (DOM.inpTimeline) DOM.inpTimeline.value = demoProfile.targetTimeline;
  if (DOM.inpTargetCareer) DOM.inpTargetCareer.value = "not_sure";
  onboardingSkills = [...demoProfile.technicalSkills];
  renderOnboardingSkillList();

  document.querySelectorAll("#interest-tags .tag-pill").forEach(pill => {
    const val = pill.getAttribute("data-value");
    if (demoProfile.interests.includes(val)) {
      pill.classList.add("selected");
    } else {
      pill.classList.remove("selected");
    }
  });

  renderAllViews();
  switchView("dashboard");

  if (DOM.demoProfileIndicator) {
    DOM.demoProfileIndicator.textContent = demoNotice;
    DOM.demoProfileIndicator.style.display = "inline-block";
  }

  alert(`⚡ Loaded Synthetic Demonstration ${demoNotice}!\n\nAll recommendations, skill gaps, and roadmap milestones dynamically recalibrated.`);
}

/**
 * Render Skill Assessment View
 */
function renderSkillAssessment(plan, profile) {
  const activeCareer = Storage.getActiveCareer();
  const skills = profile.technicalSkills || profile.skills || [];
  DOM.skillsTotalBadge.textContent = `${skills.length} Evaluated`;

  // Render Left Skills List
  DOM.assessmentSkillsList.innerHTML = skills.map((s, idx) => `
    <div class="skill-entry-row" style="margin-bottom: 8px;">
      <div class="skill-info">
        <span class="skill-name">${escapeHTML(s.name)}</span>
        <span class="skill-level-badge level-${s.level.toLowerCase()}">${s.level}</span>
        <span class="verification-status-badge ${s.verified ? "status-verified" : "status-self-reported"}">
          ${s.verified ? "✓ Verified Knowledge" : "Self-Reported"}
        </span>
      </div>
      <div>
        ${!s.verified ? `
          <button class="btn btn-primary btn-sm" style="padding: 4px 10px; font-size: 0.78rem;" onclick="window.launchSkillVerification('${escapeHTML(s.name)}')">
            Verify 🎯
          </button>
        ` : `
          <span style="font-size: 0.8rem; color: var(--emerald-400); font-weight: 600;">Validated</span>
        `}
      </div>
    </div>
  `).join("");

  // Render Right Gaps List specifically for the active career
  if (!activeCareer) {
    DOM.gapRoleTarget.textContent = "Target: Pending Selection";
    DOM.assessmentGapsContainer.innerHTML = `
      <div style="padding: 24px; text-align: center; background: var(--bg-surface); border-radius: var(--radius-sm); border: 1px dashed var(--border-subtle);">
        <h4 style="color: var(--text-main); margin-bottom: 8px;">No Active Career Track Selected</h4>
        <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 16px;">Benchmark missing technical competencies and required tools by activating one of your recommended career pathways.</p>
        <button class="btn btn-emerald btn-sm" onclick="window.switchView('explorer')">Explore Career Paths 🧭</button>
      </div>
    `;
    return;
  }

  const careerTitle = activeCareer.displayName || activeCareer.title;
  DOM.gapRoleTarget.textContent = `Target: ${careerTitle}`;

  const gaps = plan.skillGaps || {};
  const critical = gaps.criticalMissing || [];
  const secondary = gaps.secondaryMissing || [];
  const competitive = gaps.competitiveEdge || [];

  const prep = PREP_DATA[activeCareer.id] || {};
  const curriculum = activeCareer.curriculum || [];
  const projects = prep.projects || [];
  const resources = prep.resources || [];

  const renderSingleGapCard = (g, category, fallbackWeek, fallbackProjIdx) => {
    const sLower = (g.name || "").toLowerCase();

    // Find matching curriculum milestone
    let matchedMilestone = curriculum.find(m =>
      (m.title && m.title.toLowerCase().includes(sLower)) ||
      (m.summary && m.summary.toLowerCase().includes(sLower)) ||
      (Array.isArray(m.practicalActivities) && m.practicalActivities.some(a => a.toLowerCase().includes(sLower)))
    );
    if (!matchedMilestone) {
      matchedMilestone = curriculum[Math.min(fallbackWeek - 1, curriculum.length - 1)] || { week: fallbackWeek, title: "Technical Fundamentals" };
    }

    // Find matching portfolio project
    let matchedProject = projects.find(p =>
      (Array.isArray(p.skillsRequired) && p.skillsRequired.some(s => s.toLowerCase().includes(sLower))) ||
      (p.description && p.description.toLowerCase().includes(sLower))
    );
    if (!matchedProject) {
      matchedProject = projects[Math.min(fallbackProjIdx, projects.length - 1)] || { id: "starter", title: "Core Portfolio Deliverable", difficulty: "Starter" };
    }

    // Find official documentation resource
    let matchedResource = resources.find(r =>
      (r.title && r.title.toLowerCase().includes(sLower)) ||
      (r.description && r.description.toLowerCase().includes(sLower))
    );
    if (!matchedResource && resources.length > 0) {
      matchedResource = resources[0];
    }

    const urgencyClass = category === "critical" ? "urgency-high" : (category === "secondary" ? "urgency-medium" : "urgency-bonus");
    const urgencyLabel = category === "critical" ? "Critical Priority" : (category === "secondary" ? "Secondary Need" : "Competitive Edge");

    return `
      <div class="gap-item-card">
        <div class="gap-item-top">
          <div>
            <span style="font-size: 0.72rem; font-weight: 800; text-transform: uppercase; color: var(--blue-400); display: block; margin-bottom: 2px;">
              1. What is missing?
            </span>
            <span class="gap-item-name">${escapeHTML(g.name)}</span>
          </div>
          <span class="urgency-badge ${urgencyClass}">
            ${urgencyLabel} • ~${g.estimatedHoursToAcquire || 15}h
          </span>
        </div>

        <div class="gap-question-box">
          <div class="gap-q-row">
            <div class="gap-q-label">2. Why is it important for ${escapeHTML(careerTitle)}?</div>
            <div class="gap-q-ans">${escapeHTML(g.reason)}</div>
          </div>

          <div class="gap-q-row">
            <div class="gap-q-label">3. How to learn it?</div>
            <div class="gap-q-ans">
              Target Curriculum: <strong>Week ${matchedMilestone.week} — ${escapeHTML(matchedMilestone.title)}</strong>.
              ${matchedResource ? `<a href="${escapeHTML(matchedResource.url)}" target="_blank" rel="noopener" style="color: var(--blue-400); text-decoration: underline; margin-left: 6px;">Official Docs (${escapeHTML(matchedResource.provider)}) ↗</a>` : ""}
            </div>
          </div>

          <div class="gap-q-row">
            <div class="gap-q-label">4. How to demonstrate it in a project?</div>
            <div class="gap-q-ans">
              Build and verify in <strong>"${escapeHTML(matchedProject.title)}"</strong> (${matchedProject.difficulty} deliverable).
            </div>
          </div>
        </div>

        <div class="gap-action-row">
          <button type="button" class="btn btn-outline btn-xs" onclick="window.jumpToRoadmapMilestone(${matchedMilestone.week})" style="font-size: 0.72rem; padding: 3px 8px;">
            📅 View in Roadmap (Week ${matchedMilestone.week})
          </button>
          <button type="button" class="btn btn-outline btn-xs" onclick="window.jumpToPrepProject('${activeCareer.id}')" style="font-size: 0.72rem; padding: 3px 8px;">
            🛠️ Build Project in Studio
          </button>
          <button type="button" class="btn btn-secondary btn-xs" onclick="window.requestAiGapAdvice('${escapeHTML(g.name)}', '${escapeHTML(careerTitle)}', this)" style="font-size: 0.72rem; padding: 3px 8px;">
            💡 AI Closing Strategy
          </button>
        </div>
      </div>
    `;
  };

  let gapsHTML = "";

  if (critical.length > 0) {
    gapsHTML += `
      <div style="margin-bottom: 18px;">
        <div style="font-size: 0.8rem; font-weight: 800; text-transform: uppercase; color: #f87171; letter-spacing: 0.05em; margin-bottom: 8px;">
          Critical Missing Fundamentals (${critical.length})
        </div>
        ${critical.map(g => renderSingleGapCard(g, "critical", 1, 0)).join("")}
      </div>
    `;
  }

  if (secondary.length > 0) {
    gapsHTML += `
      <div style="margin-bottom: 18px;">
        <div style="font-size: 0.8rem; font-weight: 800; text-transform: uppercase; color: #fbbf24; letter-spacing: 0.05em; margin-bottom: 8px;">
          Secondary Missing Capabilities (${secondary.length})
        </div>
        ${secondary.map(g => renderSingleGapCard(g, "secondary", 3, 1)).join("")}
      </div>
    `;
  }

  if (competitive.length > 0) {
    gapsHTML += `
      <div>
        <div style="font-size: 0.8rem; font-weight: 800; text-transform: uppercase; color: #60a5fa; letter-spacing: 0.05em; margin-bottom: 8px;">
          Competitive Edge & Differentiators (${competitive.length})
        </div>
        ${competitive.map(g => renderSingleGapCard(g, "competitive", 5, 2)).join("")}
      </div>
    `;
  }

  DOM.assessmentGapsContainer.innerHTML = gapsHTML || `<p style="color: var(--text-dim);">No skill gaps recorded for ${escapeHTML(careerTitle)}.</p>`;
}

// Global hook for AI Gap Closing Advice
window.requestAiGapAdvice = async (skillName, careerTitle, btn) => {
  const adviceId = `gap-advice-${skillName.replace(/[^a-zA-Z0-9]/g, "-")}`;
  const existing = document.getElementById(adviceId);
  if (existing) {
    existing.remove();
    return;
  }

  const gapCard = btn ? btn.closest(".gap-item-card") : null;
  if (!gapCard) return;

  const originalText = btn.textContent;
  btn.disabled = true;
  btn.textContent = "⏳ Consulting Gemini...";

  try {
    const profile = Storage.getProfile() || {};
    const weeklyHours = profile.weeklyLearningHours || 10;
    const res = await AIClient.getAiAssistance("skill_gap_recommendation", Storage.getActiveCareer()?.id || "career-fullstack", {
      targetCareer: careerTitle,
      missingSkill: skillName,
      currentLevel: "Beginner",
      targetLevel: "Intermediate",
      weeklyHours
    });

    const adviceDiv = document.createElement("div");
    adviceDiv.id = adviceId;
    adviceDiv.style.cssText = "margin-top: 10px; padding: 10px 12px; background: rgba(30, 41, 59, 0.85); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); font-size: 0.82rem;";
    
    const badge = res.isLiveAI 
      ? `<span class="badge" style="background: rgba(16,185,129,0.2); color: #6ee7b7; font-size: 0.7rem; padding: 2px 6px; border-radius: 4px; display: inline-block;">✨ Gemini 3.8 Flash (Live AI)</span>`
      : `<span class="badge" style="background: rgba(59,130,246,0.2); color: #93c5fd; font-size: 0.7rem; padding: 2px 6px; border-radius: 4px; display: inline-block;">Rule-based Closing Strategy</span>`;

    adviceDiv.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
        ${badge}
        <button type="button" style="background: none; border: none; color: var(--text-dim); cursor: pointer; font-size: 0.9rem;" onclick="document.getElementById('${adviceId}')?.remove()">✕</button>
      </div>
      <div style="color: var(--text-main); line-height: 1.5; white-space: pre-wrap;">${escapeHTML(res.feedback || res.recommendation || "Focus on building a small practical project using official documentation.")}</div>
    `;
    gapCard.appendChild(adviceDiv);
  } catch (e) {
    alert("Could not load AI gap strategy: " + e.message);
  } finally {
    btn.disabled = false;
    btn.textContent = originalText;
  }
};

/**
 * Connected Journey Navigation Helpers
 */
window.jumpToRoadmapMilestone = (weekNum) => {
  switchView("roadmap");
  setTimeout(() => {
    const el = document.getElementById(`milestone-card-${weekNum}`) || document.querySelector(`.milestone-card`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("jump-highlight");
      setTimeout(() => el.classList.remove("jump-highlight"), 2500);
    }
  }, 120);
};

window.jumpToPrepProject = (careerId) => {
  switchView("prep");
  window.switchPrepTab("projects");
  setTimeout(() => {
    const el = document.getElementById("prep-projects-container");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      const firstCard = el.querySelector(".prep-project-card");
      if (firstCard) {
        firstCard.classList.add("jump-highlight");
        setTimeout(() => firstCard.classList.remove("jump-highlight"), 2500);
      }
    }
  }, 120);
};

window.switchPrepTab = (tabName) => {
  activePrepTab = tabName;
  DOM.prepNavTabs.forEach(t => t.classList.toggle("active", t.getAttribute("data-prep-tab") === tabName));
  if (DOM.prepTabProjects) DOM.prepTabProjects.classList.toggle("active", tabName === "projects");
  if (DOM.prepTabInterview) DOM.prepTabInterview.classList.toggle("active", tabName === "interview");
  if (DOM.prepTabResume) DOM.prepTabResume.classList.toggle("active", tabName === "resume");
  if (DOM.prepTabOpportunity) DOM.prepTabOpportunity.classList.toggle("active", tabName === "opportunity");
  if (DOM.prepTabResources) DOM.prepTabResources.classList.toggle("active", tabName === "resources");
};

/**
 * Handle Inline Add Skill in Skills View
 */
function handleAddInlineSkill() {
  const name = DOM.inpAddSkillInline.value.trim();
  const level = DOM.inpAddLevelInline.value;
  if (!name) return;

  const profile = Storage.getProfile();
  if (profile) {
    const skills = profile.technicalSkills || profile.skills || [];
    const existing = skills.find(s => (s.name || s).toLowerCase() === name.toLowerCase());
    if (existing) {
      existing.level = level;
    } else {
      skills.push({ name, level, verified: false });
    }
    Storage.updateSkills(skills);
    DOM.inpAddSkillInline.value = "";
    renderAllViews();
  }
}

/**
 * Skill Verification Modal Logic
 */
window.launchSkillVerification = (skillName) => {
  activeVerificationSkill = skillName;
  selectedOptionIndex = null;
  const qData = AIClient.getVerificationQuestion(skillName);

  DOM.modalVerifySkillTitle.textContent = `Verify Skill: ${skillName}`;
  DOM.modalVerifyQuestion.textContent = qData.question;
  DOM.modalVerifyFeedback.style.display = "none";
  DOM.btnVerifySubmit.disabled = true;

  DOM.modalVerifyOptions.innerHTML = qData.options.map((opt, idx) => `
    <button type="button" class="btn btn-secondary" style="text-align: left; justify-content: flex-start; padding: 12px 16px; font-size: 0.9rem;" onclick="window.selectVerifyOption(${idx})">
      <strong>${String.fromCharCode(65 + idx)}.</strong> ${escapeHTML(opt)}
    </button>
  `).join("");

  DOM.modalVerify.classList.add("active");
};

window.selectVerifyOption = (index) => {
  selectedOptionIndex = index;
  DOM.btnVerifySubmit.disabled = false;

  const buttons = DOM.modalVerifyOptions.querySelectorAll("button");
  buttons.forEach((btn, idx) => {
    if (idx === index) {
      btn.style.borderColor = "var(--blue-500)";
      btn.style.background = "var(--blue-900)";
      btn.style.color = "#93c5fd";
    } else {
      btn.style.borderColor = "var(--border-subtle)";
      btn.style.background = "var(--bg-input)";
      btn.style.color = "var(--text-body)";
    }
  });
};

function handleVerifySubmit() {
  if (selectedOptionIndex === null || !activeVerificationSkill) return;

  const qData = AIClient.getVerificationQuestion(activeVerificationSkill);
  const isCorrect = selectedOptionIndex === qData.correctIndex;

  DOM.modalVerifyFeedback.style.display = "block";

  if (isCorrect) {
    DOM.modalVerifyFeedback.style.background = "var(--emerald-900)";
    DOM.modalVerifyFeedback.style.border = "1px solid rgba(16, 185, 129, 0.4)";
    DOM.modalVerifyFeedback.style.color = "#34d399";
    DOM.modalVerifyFeedback.innerHTML = `<strong>✓ Correct!</strong> ${escapeHTML(qData.explanation)}`;

    // Mark as verified
    Storage.markSkillVerified(activeVerificationSkill);

    // Disable submit
    DOM.btnVerifySubmit.disabled = true;

    setTimeout(() => {
      closeVerifyModal();
      renderAllViews();
    }, 1200);
  } else {
    DOM.modalVerifyFeedback.style.background = "var(--rose-900)";
    DOM.modalVerifyFeedback.style.border = "1px solid rgba(239, 68, 68, 0.4)";
    DOM.modalVerifyFeedback.style.color = "#f87171";
    DOM.modalVerifyFeedback.innerHTML = `<strong>Incorrect.</strong> ${escapeHTML(qData.explanation)} You can study this concept and re-attempt anytime.`;
  }
}

function closeVerifyModal() {
  DOM.modalVerify.classList.remove("active");
  activeVerificationSkill = null;
  selectedOptionIndex = null;
}

/**
 * Render Progressive AI Roadmap View
 */
function renderRoadmap(plan) {
  const activeCareer = Storage.getActiveCareer();
  const profile = Storage.getProfile() || {};
  const roadmap = plan.learningRoadmap;

  if (!activeCareer || !roadmap || !roadmap.milestones) {
    DOM.roadmapMeta.textContent = `Track Pending Selection • Choose a track in Career Explorer to view roadmap`;
    DOM.roadmapProgressText.textContent = `0% Completed (0/0)`;
    DOM.roadmapMilestonesContainer.innerHTML = `
      <div style="padding: 40px 20px; text-align: center; background: var(--bg-card); border-radius: var(--radius-md); border: 1px dashed var(--border-subtle); margin-top: 20px;">
        <div style="font-size: 2.2rem; margin-bottom: 12px;">🗺️</div>
        <h3 style="color: var(--text-main); margin-bottom: 8px;">Select an Active Career Track</h3>
        <p style="color: var(--text-muted); max-width: 520px; margin: 0 auto 20px auto; font-size: 0.92rem;">
          Your personalized weekly roadmap is generated specifically for your chosen career track, available weekly hours, and target timeline.
        </p>
        <button class="btn btn-emerald" onclick="window.switchView('explorer')">Explore 3 Recommendations 🧭</button>
      </div>
    `;
    return;
  }

  const milestones = roadmap.milestones || [];
  const careerTitle = activeCareer.displayName || activeCareer.title;
  const hours = roadmap.weeklyHours || profile.weeklyLearningHours || profile.weeklyHours || 10;

  DOM.roadmapMeta.textContent = `${milestones.length} Weeks • ${hours} Hours/Week • Target: ${careerTitle}`;

  const metrics = Storage.calculateReadinessMetrics();
  DOM.roadmapProgressText.textContent = `${metrics.roadmapProgressPct}% Completed (${metrics.completedMilestones}/${metrics.totalMilestones})`;

  DOM.roadmapMilestonesContainer.innerHTML = milestones.map(m => {
    const isCompleted = Storage.isMilestoneCompleted(m.week, activeCareer.id);
    return `
      <div class="milestone-card ${isCompleted ? "completed" : ""}" id="milestone-card-${m.week}">
        <div class="milestone-header">
          <div>
            <div class="milestone-week-tag">Week ${m.week} • Priority: ${m.priority || "High"}</div>
            <h3 class="milestone-title">${escapeHTML(m.title)}</h3>
          </div>
          <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; user-select: none;">
            <input type="checkbox" class="activity-checkbox" style="transform: scale(1.3);" ${isCompleted ? "checked" : ""} onchange="window.toggleMilestoneComplete(${m.week}, '${activeCareer.id}')">
            <span style="font-size: 0.88rem; font-weight: 600; color: ${isCompleted ? "var(--emerald-400)" : "var(--text-muted)"};">
              ${isCompleted ? "✓ Completed" : "Mark Done"}
            </span>
          </label>
        </div>

        <p class="milestone-summary">${escapeHTML(m.summary)}</p>

        <div style="font-size: 0.85rem; font-weight: 700; color: var(--text-main); margin-bottom: 8px;">Practical Activities:</div>
        <ul class="activities-list">
          ${(m.practicalActivities || []).map(act => `
            <li class="activity-item">
              <span style="color: var(--emerald-400);">▸</span>
              <span>${escapeHTML(act)}</span>
            </li>
          `).join("")}
        </ul>

        <div class="deliverable-box">
          <strong>Deliverable / Checkpoint:</strong> ${escapeHTML(m.deliverable || m.checkpoint || "Complete milestone hands-on activity")}
        </div>

        <div style="margin-top: 10px; display: flex; justify-content: flex-end;">
          <button type="button" class="btn btn-outline btn-xs" onclick="window.jumpToPrepProject('${activeCareer.id}')" style="font-size: 0.74rem; padding: 4px 10px;">
            🛠️ Build Milestone Portfolio Project in Studio →
          </button>
        </div>
      </div>
    `;
  }).join("");
}

// Global hook to toggle milestone completion
window.toggleMilestoneComplete = (weekNumber, careerId) => {
  Storage.toggleMilestone(weekNumber, careerId);
  renderAllViews();
};

/**
 * Render Career Readiness Passport View
 */
function renderPassport(plan, profile) {
  const activeCareer = Storage.getActiveCareer();
  const metrics = Storage.calculateReadinessMetrics();
  const careerTitle = activeCareer ? (activeCareer.displayName || activeCareer.title) : "Track Pending Selection";
  
  const interestsList = Array.isArray(profile.interests) 
    ? profile.interests 
    : (typeof profile.interests === "string" ? profile.interests.split(",").map(s => s.trim()).filter(Boolean) : []);
  const interestsText = interestsList.length > 0 ? interestsList.join(", ") : "None specified";

  if (DOM.passportEducation) DOM.passportEducation.textContent = profile.educationLevel || profile.education || "B.Tech / B.E.";
  if (DOM.passportMajor) DOM.passportMajor.textContent = profile.fieldOfStudy || "Engineering";
  if (DOM.passportInterests) DOM.passportInterests.textContent = interestsText;
  DOM.passportTargetRole.textContent = careerTitle;
  
  const hours = profile.weeklyLearningHours || profile.weeklyHours || 10;
  const timeline = profile.targetTimeline || "3 Months";
  if (DOM.passportCommitment) DOM.passportCommitment.textContent = `${hours} hrs/wk • ${timeline}`;

  DOM.passportScore.textContent = `${metrics.score} / 100`;
  DOM.passportMilestonesCount.textContent = `${metrics.completedMilestones} / ${metrics.totalMilestones}`;
  if (DOM.passportInterviewPrep) DOM.passportInterviewPrep.textContent = `${metrics.interviewReadinessPct}% (Self-Evaluated)`;
  if (DOM.passportResumePrep) DOM.passportResumePrep.textContent = `${metrics.resumeReadinessPct}% (Checklist Complete)`;
  if (DOM.passportOpportunityPrep) DOM.passportOpportunityPrep.textContent = `${metrics.opportunityReadinessPct}% (9 Pillars)`;
  if (DOM.passportPrepProjects) DOM.passportPrepProjects.textContent = `${metrics.prepMilestonesCompleted} milestones completed`;
  if (DOM.passportEvidenceCount) DOM.passportEvidenceCount.textContent = `${metrics.portfolioEvidenceCount || 0} attached (Student-provided)`;
  DOM.passportReadinessLabel.textContent = metrics.score >= 80 ? "Job-Ready Candidate" : (metrics.score >= 65 ? "Emerging Competency" : "Foundational Ready");
  DOM.passportDateStamp.textContent = `Generated: ${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`;

  // Skills Ledger
  const skills = profile.technicalSkills || profile.skills || [];
  DOM.passportSkillsList.innerHTML = skills.map(s => `
    <span class="skill-tag" style="${s.verified ? "border-color: var(--emerald-500); color: var(--emerald-400); background: var(--emerald-900);" : ""}">
      ${s.verified ? "✓ " : ""}${escapeHTML(s.name)} (${s.level})
    </span>
  `).join("");

  // Completed Milestones List for this active career
  const completedWeeks = activeCareer ? Storage.getCompletedMilestones(activeCareer.id) : [];
  const milestones = plan.learningRoadmap?.milestones || [];
  if (completedWeeks.length === 0) {
    DOM.passportMilestonesList.innerHTML = `
      <div style="font-size: 0.85rem; color: var(--text-dim); padding: 8px;">
        No roadmap milestones marked completed yet for ${escapeHTML(careerTitle)}. Work through your roadmap to record verified milestones.
      </div>
    `;
  } else {
    DOM.passportMilestonesList.innerHTML = completedWeeks.sort((a,b) => a-b).map(w => {
      const m = milestones.find(item => item.week === w);
      return `
        <div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; background: rgba(16, 185, 129, 0.08); border-left: 3px solid var(--emerald-500); border-radius: 4px;">
          <span style="font-size: 0.9rem; font-weight: 600; color: var(--text-main);">Week ${w}: ${escapeHTML(m?.title || "Milestone")}</span>
          <span class="verification-status-badge status-verified">✓ Milestone Achieved</span>
        </div>
      `;
    }).join("");
  }

  // Portfolio Projects Showcase for this active career
  const projects = plan.projectRecommendations || [];
  if (projects.length === 0) {
    DOM.passportProjectsGrid.innerHTML = `
      <div style="font-size: 0.85rem; color: var(--text-dim); padding: 8px; grid-column: 1 / -1;">
        No portfolio projects recorded yet. Activate a career track to view curated deliverables.
      </div>
    `;
  } else {
    DOM.passportProjectsGrid.innerHTML = projects.map(p => {
      const isDone = activeCareer ? Storage.isProjectCompleted(p.id, activeCareer.id) : false;
      return `
        <div class="project-card ${isDone ? "completed" : ""}">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
            <h5 class="project-title">${escapeHTML(p.title)}</h5>
            <span class="kpi-badge level-${(p.difficulty || "Intermediate").toLowerCase()}">${p.difficulty}</span>
          </div>
          <p class="project-desc">${escapeHTML(p.description)}</p>
          <div style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 12px;">
            <strong>Impact:</strong> ${escapeHTML(p.portfolioImpact || "Portfolio deliverable")}
          </div>
          <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
            <input type="checkbox" class="activity-checkbox" ${isDone ? "checked" : ""} onchange="window.toggleProjectComplete('${p.id}', '${activeCareer ? activeCareer.id : ""}')">
            <span style="font-size: 0.82rem; font-weight: 600; color: ${isDone ? "var(--emerald-400)" : "var(--text-muted)"};">
              ${isDone ? "✓ Added to Portfolio" : "Mark in Portfolio"}
            </span>
          </label>
        </div>
      `;
    }).join("");
  }

  // Portfolio Evidence (Student-provided)
  if (DOM.passportEvidenceList) {
    const evidenceItems = activeCareer ? Storage.getCareerPortfolioEvidence(activeCareer.id) : [];
    const trackProjects = activeCareer ? (PREP_DATA[activeCareer.id]?.projects || []) : [];

    if (!activeCareer || evidenceItems.length === 0) {
      DOM.passportEvidenceList.innerHTML = `
        <div style="font-size: 0.85rem; color: var(--text-dim); padding: 10px 12px; background: rgba(15, 23, 42, 0.35); border-radius: var(--radius-sm); border: 1px dashed var(--border-subtle);">
          No student-provided portfolio evidence attached yet for ${escapeHTML(careerTitle)}. Add GitHub, demo, or documentation links from Career Prep → Project Studio.
        </div>
      `;
    } else {
      DOM.passportEvidenceList.innerHTML = evidenceItems.map(({ projectId, evidence }) => {
        const projMeta = trackProjects.find(pr => pr.id === projectId);
        const projName = projMeta ? projMeta.title : projectId;
        const links = [];
        if (evidence.githubUrl) {
          links.push(`<a class="evidence-link-chip" href="${escapeHTML(evidence.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>`);
        }
        if (evidence.demoUrl) {
          links.push(`<a class="evidence-link-chip" href="${escapeHTML(evidence.demoUrl)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`);
        }
        if (evidence.docsUrl) {
          links.push(`<a class="evidence-link-chip" href="${escapeHTML(evidence.docsUrl)}" target="_blank" rel="noopener noreferrer">Documentation ↗</a>`);
        }

        return `
          <div class="passport-evidence-card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 8px; margin-bottom: 6px;">
              <div>
                <div style="font-size: 0.95rem; font-weight: 700; color: var(--text-main);">${escapeHTML(projName)}</div>
                <div style="font-size: 0.78rem; color: var(--text-muted);">Career Track: ${escapeHTML(careerTitle)}</div>
              </div>
              <span class="evidence-attached-pill">Student-provided</span>
            </div>
            ${evidence.description ? `<p style="font-size: 0.84rem; color: var(--text-body); margin: 6px 0; line-height: 1.45;">${escapeHTML(evidence.description)}</p>` : ""}
            ${links.length > 0 ? `<div class="evidence-links-row">${links.join("")}</div>` : ""}
          </div>
        `;
      }).join("");
    }
  }

  // AI Career Sprint Summary (Student-tracked progress)
  if (DOM.passportSprintSummary) {
    const sprintMetrics = activeCareer ? Storage.getSprintMetrics(activeCareer.id) : { hasSprint: false };
    const { activeSprint } = activeCareer ? Storage.getCareerSprint(activeCareer.id) : { activeSprint: null };

    if (!activeCareer || !sprintMetrics.hasSprint || !activeSprint) {
      DOM.passportSprintSummary.innerHTML = `
        <div style="color: var(--text-dim); font-size: 0.84rem;">
          No active 7-day Career Sprint recorded for ${escapeHTML(careerTitle)}. Generate a sprint from the Dashboard to track weekly practical execution.
        </div>
      `;
    } else {
      const completedTasks = (activeSprint.tasks || []).filter(t => t.completed);
      DOM.passportSprintSummary.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-bottom: 10px;">
          <div><strong>Date Range:</strong> ${escapeHTML(activeSprint.startDate)} → ${escapeHTML(activeSprint.endDate)}</div>
          <div><strong>Completed / Remaining:</strong> ${sprintMetrics.completedTasks} / ${sprintMetrics.remainingTasks}</div>
          <div><strong>Completion:</strong> ${sprintMetrics.completionPct}%</div>
          <div><strong>Weekly Commitment:</strong> ${activeSprint.weeklyHours} hrs/wk</div>
        </div>
        <div>
          <strong>Completed Practical Activities:</strong>
          ${completedTasks.length === 0 ? `<span style="color: var(--text-dim);"> None completed yet.</span>` : `
            <ul style="margin: 6px 0 0 18px; padding: 0;">
              ${completedTasks.map(t => `<li>${escapeHTML(t.title)} (${escapeHTML(t.category)}, ${t.estimatedMinutes}m)</li>`).join("")}
            </ul>
          `}
        </div>
      `;
    }
  }
}

// Global hook to toggle project completion
window.toggleProjectComplete = (projectId, careerId) => {
  Storage.toggleProject(projectId, careerId);
  renderAllViews();
};

/**
 * ========================================================
 * CAREER PREP MODULE RENDERING LOGIC
 * ========================================================
 */
export function renderCareerPrep(plan, profile) {
  const activeCareer = Storage.getActiveCareer();
  const trackId = activeCareer ? activeCareer.id : "career-fullstack";
  const careerTitle = activeCareer ? (activeCareer.displayName || activeCareer.title) : "Full Stack Developer (Default Preview)";

  if (DOM.prepSubtitle) {
    DOM.prepSubtitle.textContent = `Target Career: ${careerTitle}`;
  }

  // Render the 5 areas
  renderProjectStudio(trackId);
  renderInterviewPractice(trackId);
  renderResumeBuilder(trackId, profile);
  renderOpportunityReadiness(trackId);
  renderLearningResources(trackId);
}

/**
 * Area 1: Project Studio
 */
export function renderProjectStudio(trackId) {
  if (!DOM.prepProjectsContainer) return;
  const track = PREP_DATA[trackId] || PREP_DATA["career-fullstack"];
  const projects = track?.projects || [];
  const prepState = Storage.getPrepState(trackId);

  const filtered = activeProjectFilter === "all"
    ? projects
    : projects.filter(p => p.difficulty.toLowerCase() === activeProjectFilter.toLowerCase());

  if (filtered.length === 0) {
    DOM.prepProjectsContainer.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 24px; text-align: center; color: var(--text-dim);">
        No projects found matching the "${activeProjectFilter}" difficulty level.
      </div>
    `;
    return;
  }

  DOM.prepProjectsContainer.innerHTML = filtered.map(proj => {
    const projState = prepState.projects[proj.id] || { completedMilestones: [] };
    const completedIndices = new Set(projState.completedMilestones || []);

    const milestonesHtml = proj.milestones.map((m, idx) => {
      const isDone = completedIndices.has(idx);
      return `
        <div class="milestone-item ${isDone ? "completed" : ""}" onclick="window.togglePrepMilestone('${proj.id}', ${idx}, '${trackId}')">
          <input type="checkbox" class="milestone-checkbox" ${isDone ? "checked" : ""} onclick="event.stopPropagation(); window.togglePrepMilestone('${proj.id}', ${idx}, '${trackId}')">
          <span>${escapeHTML(m)}</span>
        </div>
      `;
    }).join("");

    const skillsHtml = proj.skillsRequired.map(s => `
      <span class="skill-tag" style="font-size: 0.72rem; padding: 2px 8px;">${escapeHTML(s)}</span>
    `).join("");

    const evidence = projState.evidence || null;
    const evidenceLinksHtml = [];
    if (evidence?.githubUrl) {
      evidenceLinksHtml.push(`<a class="evidence-link-chip" href="${escapeHTML(evidence.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`);
    }
    if (evidence?.demoUrl) {
      evidenceLinksHtml.push(`<a class="evidence-link-chip" href="${escapeHTML(evidence.demoUrl)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`);
    }
    if (evidence?.docsUrl) {
      evidenceLinksHtml.push(`<a class="evidence-link-chip" href="${escapeHTML(evidence.docsUrl)}" target="_blank" rel="noopener noreferrer">Docs ↗</a>`);
    }

    return `
      <div class="prep-project-card" id="prep-project-${proj.id}">
        <div class="prep-project-header">
          <div>
            <span class="kpi-badge level-${proj.difficulty.toLowerCase()}">${proj.difficulty}</span>
            <span style="font-size: 0.76rem; color: var(--text-muted); margin-left: 8px;">⏱️ ${proj.estimatedHours} hrs</span>
            ${evidence ? `<span class="evidence-attached-pill" style="margin-left: 8px;">📎 Evidence Attached</span>` : ""}
          </div>
          <span style="font-size: 0.8rem; font-weight: 700; color: var(--emerald-400);">
            ${completedIndices.size} / ${proj.milestones.length} Done
          </span>
        </div>
        <h3 style="font-size: 1.1rem; font-weight: 700; color: var(--text-main); margin-bottom: 8px;">${escapeHTML(proj.title)}</h3>
        <p style="font-size: 0.86rem; color: var(--text-muted); margin-bottom: 12px; line-height: 1.5;">${escapeHTML(proj.description)}</p>
        
        <div style="font-size: 0.8rem; color: #93c5fd; margin-bottom: 8px;">
          <strong>Target Deliverable:</strong> ${escapeHTML(proj.deliverable)}
        </div>

        <div style="margin-bottom: 12px; display: flex; flex-wrap: wrap; gap: 4px;">
          ${skillsHtml}
        </div>

        <div class="milestones-checklist">
          <div style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; color: var(--text-dim); margin-bottom: 6px;">
            Step-by-step Milestones:
          </div>
          ${milestonesHtml}
        </div>

        <div style="background: rgba(59, 130, 246, 0.08); border-left: 3px solid var(--blue-500); padding: 8px 10px; border-radius: 4px; font-size: 0.78rem; color: var(--text-muted); margin-top: auto;">
          <strong>Portfolio Tip:</strong> ${escapeHTML(proj.portfolioGuidance)}
        </div>

        ${evidence ? `
          <div class="evidence-preview-box">
            <div style="font-size: 0.74rem; font-weight: 700; color: var(--emerald-400); text-transform: uppercase; letter-spacing: 0.04em;">
              Student-provided portfolio evidence
            </div>
            ${evidence.description ? `<div style="color: var(--text-body); margin-top: 4px; line-height: 1.4;">${escapeHTML(evidence.description)}</div>` : ""}
            ${evidenceLinksHtml.length > 0 ? `<div class="evidence-links-row">${evidenceLinksHtml.join("")}</div>` : ""}
          </div>
        ` : ""}

        <div class="evidence-actions-bar">
          ${evidence ? `
            <button type="button" class="btn btn-outline btn-xs" onclick="window.openPortfolioEvidenceModal('${proj.id}', '${trackId}')">
              ✏️ Edit Evidence
            </button>
            <button type="button" class="btn btn-outline btn-xs" style="border-color: rgba(248, 113, 113, 0.45); color: #f87171;" onclick="window.deleteProjectEvidenceItem('${proj.id}', '${trackId}')">
              🗑️ Delete
            </button>
          ` : `
            <button type="button" class="btn btn-emerald btn-xs" onclick="window.openPortfolioEvidenceModal('${proj.id}', '${trackId}')">
              📎 Add Portfolio Evidence
            </button>
          `}
        </div>
      </div>
    `;
  }).join("");
}

let activeEvidenceContext = null;

window.openPortfolioEvidenceModal = (projectId, trackId) => {
  if (!DOM.modalPortfolioEvidence) return;
  const track = PREP_DATA[trackId] || PREP_DATA["career-fullstack"];
  const proj = (track?.projects || []).find(p => p.id === projectId);
  const existing = Storage.getProjectEvidence(projectId, trackId);

  activeEvidenceContext = { projectId, trackId };
  if (DOM.modalEvidenceTitle) {
    DOM.modalEvidenceTitle.textContent = existing ? "Edit Portfolio Evidence" : "Add Portfolio Evidence";
  }
  if (DOM.modalEvidenceProjectName) {
    DOM.modalEvidenceProjectName.textContent = proj ? proj.title : projectId;
  }
  if (DOM.evidenceErrorMsg) {
    DOM.evidenceErrorMsg.style.display = "none";
    DOM.evidenceErrorMsg.textContent = "";
  }
  if (DOM.inpEvidenceGithub) DOM.inpEvidenceGithub.value = existing?.githubUrl || "";
  if (DOM.inpEvidenceDemo) DOM.inpEvidenceDemo.value = existing?.demoUrl || "";
  if (DOM.inpEvidenceDocs) DOM.inpEvidenceDocs.value = existing?.docsUrl || "";
  if (DOM.inpEvidenceDesc) DOM.inpEvidenceDesc.value = existing?.description || "";
  if (DOM.btnEvidenceDelete) {
    DOM.btnEvidenceDelete.style.display = existing ? "inline-flex" : "none";
  }

  DOM.modalPortfolioEvidence.classList.add("active");
};

function closePortfolioEvidenceModal() {
  if (DOM.modalPortfolioEvidence) {
    DOM.modalPortfolioEvidence.classList.remove("active");
  }
  activeEvidenceContext = null;
}

function handleSavePortfolioEvidence(e) {
  e.preventDefault();
  if (!activeEvidenceContext) return;

  const { projectId, trackId } = activeEvidenceContext;
  const res = Storage.saveProjectEvidence(projectId, {
    githubUrl: DOM.inpEvidenceGithub?.value || "",
    demoUrl: DOM.inpEvidenceDemo?.value || "",
    docsUrl: DOM.inpEvidenceDocs?.value || "",
    description: DOM.inpEvidenceDesc?.value || ""
  }, trackId);

  if (!res.success) {
    if (DOM.evidenceErrorMsg) {
      DOM.evidenceErrorMsg.textContent = res.error || "Invalid portfolio evidence.";
      DOM.evidenceErrorMsg.style.display = "block";
    }
    return;
  }

  closePortfolioEvidenceModal();
  renderAllViews();
}

window.deleteProjectEvidenceItem = (projectId, trackId) => {
  Storage.deleteProjectEvidence(projectId, trackId);
  renderAllViews();
};

window.togglePrepMilestone = (projectId, milestoneIndex, trackId) => {
  Storage.toggleProjectMilestone(projectId, milestoneIndex, trackId);
  renderAllViews();
};

/**
 * Area 2: Interview Practice
 */
export function renderInterviewPractice(trackId) {
  if (!DOM.interviewQuestionList || !DOM.interviewActiveQuestionPanel) return;
  const track = PREP_DATA[trackId] || PREP_DATA["career-fullstack"];
  const questions = track?.interviews || [];
  const prepState = Storage.getPrepState(trackId);
  const interviewAttempts = prepState.interviews || {};

  if (questions.length === 0) return;

  if (!activeInterviewQuestionId || !questions.some(q => q.id === activeInterviewQuestionId)) {
    activeInterviewQuestionId = questions[0].id;
  }

  // Progress meter
  const scoredCount = Object.keys(interviewAttempts).filter(k => interviewAttempts[k].selfScore && interviewAttempts[k].selfScore >= 3).length;
  const progressPct = Math.min(100, Math.round((scoredCount / questions.length) * 100));
  if (DOM.interviewProgressPct) DOM.interviewProgressPct.textContent = `${progressPct}% (${scoredCount}/${questions.length})`;
  if (DOM.interviewProgressBar) DOM.interviewProgressBar.style.width = `${progressPct}%`;

  // Question list buttons
  DOM.interviewQuestionList.innerHTML = questions.map(q => {
    const attempt = interviewAttempts[q.id];
    const isSelected = q.id === activeInterviewQuestionId;
    const isScored = attempt && attempt.selfScore !== undefined;
    return `
      <button class="interview-nav-btn ${isSelected ? "active" : ""} ${isScored ? "scored" : ""}" onclick="window.selectInterviewQuestion('${q.id}', '${trackId}')">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span style="font-weight: 700; font-size: 0.78rem; color: var(--emerald-400);">${escapeHTML(q.category)}</span>
          <span style="font-size: 0.72rem; color: var(--text-dim);">${escapeHTML(q.difficulty)}</span>
        </div>
        <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 250px;">
          ${escapeHTML(q.topic)}
        </span>
        ${isScored ? `<span style="font-size: 0.72rem; color: #fde68a;">Score: ${attempt.selfScore} / 5</span>` : ""}
      </button>
    `;
  }).join("");

  // Active question panel
  const activeQ = questions.find(q => q.id === activeInterviewQuestionId) || questions[0];
  const attempt = interviewAttempts[activeQ.id] || {};
  const rawConcepts = activeQ.keyConcepts || activeQ.expectedConcepts || [];
  const conceptsHtml = rawConcepts.map(c => `
    <span class="skill-tag" style="background: rgba(16, 185, 129, 0.1); border-color: rgba(16, 185, 129, 0.3); color: var(--emerald-400); font-size: 0.75rem;">
      ✓ ${escapeHTML(c)}
    </span>
  `).join("");

  const rawStructure = Array.isArray(activeQ.suggestedAnswerStructure)
    ? activeQ.suggestedAnswerStructure.join(" → ")
    : (activeQ.answerStructure || activeQ.suggestedAnswerStructure || "Structured Response");

  DOM.interviewActiveQuestionPanel.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
      <div>
        <span class="kpi-badge level-${activeQ.difficulty.toLowerCase()}">${activeQ.difficulty}</span>
        <span style="font-size: 0.8rem; color: var(--text-muted); margin-left: 8px;">Topic: ${escapeHTML(activeQ.topic)}</span>
      </div>
      <span class="status-pill status-verified" style="font-size: 0.72rem;">${escapeHTML(activeQ.category)}</span>
    </div>

    <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); margin-bottom: 16px; line-height: 1.5;">
      ${escapeHTML(activeQ.question)}
    </h3>

    <div style="margin-bottom: 16px;">
      <label style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-body); margin-bottom: 6px;">
        Your Practice Response (STAR / Technical outline):
      </label>
      <textarea id="interview-user-response" class="form-control" rows="4" placeholder="Type your structured practice answer here...">${escapeHTML(attempt.userAnswer || "")}</textarea>
    </div>

    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; flex-wrap: wrap; gap: 10px;">
      <button class="btn btn-secondary btn-sm" id="btn-interview-ai-assist">
        ✨ Request AI Review &amp; Suggestions
      </button>
      <button class="btn btn-emerald btn-sm" id="btn-interview-save-answer">
        Save Answer
      </button>
    </div>

    <div id="interview-ai-feedback-box" style="display: none; margin-bottom: 18px; padding: 14px; background: rgba(59, 130, 246, 0.1); border: 1px solid rgba(59, 130, 246, 0.3); border-radius: var(--radius-md);">
      <!-- Populated dynamically by AI review -->
    </div>

    <!-- Suggested Answer & Concepts -->
    <details style="background: var(--bg-surface); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle); margin-bottom: 18px;">
      <summary style="font-size: 0.9rem; font-weight: 700; color: #93c5fd; cursor: pointer;">
        💡 Click to reveal Suggested Answer Structure &amp; Key Concepts
      </summary>
      <div style="margin-top: 12px; font-size: 0.88rem; color: var(--text-body); line-height: 1.6;">
        <p><strong>Suggested Structure:</strong> ${escapeHTML(rawStructure)}</p>
        <div style="margin: 10px 0;">
          <strong>Key Concepts Expected:</strong>
          <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px;">
            ${conceptsHtml}
          </div>
        </div>
        <p style="margin-top: 10px; color: var(--text-muted); font-size: 0.84rem;">
          <strong>Detailed Breakdown:</strong> ${escapeHTML(activeQ.explanation)}
        </p>
      </div>
    </details>

    <!-- Self-Assessment Rubric -->
    <div style="background: var(--bg-surface); padding: 16px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span style="font-size: 0.88rem; font-weight: 700; color: var(--text-main);">Self-Assessed Mastery Score:</span>
        <span style="font-size: 0.76rem; color: var(--text-dim); font-style: italic;">Self-reported rating, not accredited testing.</span>
      </div>
      <div class="scoring-btn-group">
        ${[1, 2, 3, 4, 5].map(score => `
          <button class="score-btn ${attempt.selfScore === score ? "selected" : ""}" onclick="window.rateInterviewScore('${activeQ.id}', ${score}, '${trackId}')">
            ${score} ★
          </button>
        `).join("")}
      </div>
    </div>
  `;

  // Bind interview actions
  const saveBtn = document.getElementById("btn-interview-save-answer");
  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      const textarea = document.getElementById("interview-user-response");
      const answer = textarea ? textarea.value.trim() : "";
      Storage.saveInterviewAttempt(activeQ.id, { userAnswer: answer }, trackId);
      alert("Answer saved successfully!");
      renderInterviewPractice(trackId);
    });
  }

  const aiBtn = document.getElementById("btn-interview-ai-assist");
  if (aiBtn) {
    aiBtn.addEventListener("click", async () => {
      const textarea = document.getElementById("interview-user-response");
      const answer = textarea ? textarea.value.trim() : "";
      const feedbackBox = document.getElementById("interview-ai-feedback-box");
      if (!feedbackBox) return;

      feedbackBox.style.display = "block";
      feedbackBox.innerHTML = `<em>Consulting AI coach for feedback on your response...</em>`;

      const result = await AIClient.getAiAssistance("interview_feedback", trackId, {
        questionId: activeQ.id,
        userAnswer: answer
      });

      feedbackBox.innerHTML = `
        <div style="font-size: 0.86rem; color: #93c5fd; font-weight: 700; margin-bottom: 4px;">
          🤖 AI Interview Coach Feedback (${result.mode || "live"})
        </div>
        <p style="font-size: 0.86rem; color: var(--text-body); line-height: 1.5;">${escapeHTML(result.feedback || result.message || "Feedback generated.")}</p>
        ${result.suggestedScore ? `<div style="font-size: 0.8rem; color: #fde68a; margin-top: 6px;">Suggested Self-Evaluation Score: ${result.suggestedScore} / 5</div>` : ""}
      `;
    });
  }
}

window.selectInterviewQuestion = (questionId, trackId) => {
  activeInterviewQuestionId = questionId;
  renderInterviewPractice(trackId);
};

window.rateInterviewScore = (questionId, score, trackId) => {
  const textarea = document.getElementById("interview-user-response");
  const answer = textarea ? textarea.value.trim() : "";
  Storage.saveInterviewAttempt(questionId, { selfScore: score, userAnswer: answer }, trackId);
  renderAllViews();
};

/**
 * Area 3: Resume & Portfolio Builder
 */
export function renderResumeBuilder(trackId, profile) {
  if (!DOM.resumeSummaryPreview || !DOM.resumeChecklistItems) return;
  const track = PREP_DATA[trackId] || PREP_DATA["career-fullstack"];
  const resume = track?.resume || {};
  const prepState = Storage.getPrepState(trackId);
  const checklist = prepState.resumeChecklist || {};

  // Summary preview with user replacements
  let summary = resume.summaryTemplate || "";
  summary = summary.replace("[Year/Level]", profile?.educationLevel || "Final-year engineering student");
  summary = summary.replace("[Field of Study]", profile?.fieldOfStudy || "Computer Science");
  const skillsList = (profile?.technicalSkills || []).map(s => s.name || s).slice(0, 4).join(", ") || "modern tech stack";
  summary = summary.replace("[Core Technical Skills]", skillsList);
  DOM.resumeSummaryPreview.textContent = summary;

  // Star method bullets
  if (DOM.resumeStarList) {
    DOM.resumeStarList.innerHTML = (resume.starBullets || []).map(b => `
      <div class="star-bullet-item">
        ${escapeHTML(b)}
      </div>
    `).join("");
  }

  // Checklist items
  const items = resume.checklist || [];
  const completedCount = items.filter(it => checklist[it.id]).length;
  if (DOM.resumeChecklistCount) {
    DOM.resumeChecklistCount.textContent = `${completedCount} / ${items.length} Completed`;
  }

  DOM.resumeChecklistItems.innerHTML = items.map(item => {
    const isChecked = Boolean(checklist[item.id]);
    return `
      <div class="checklist-row ${isChecked ? "checked" : ""}" onclick="window.toggleResumeItem('${item.id}', '${trackId}')">
        <input type="checkbox" class="milestone-checkbox" ${isChecked ? "checked" : ""} onclick="event.stopPropagation(); window.toggleResumeItem('${item.id}', '${trackId}')">
        <div>
          <div class="checklist-title" style="font-size: 0.88rem; font-weight: 600; color: var(--text-main);">
            ${escapeHTML(item.title)}
          </div>
          <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 2px;">
            ${escapeHTML(item.description)}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

window.toggleResumeItem = (itemId, trackId) => {
  Storage.toggleResumeChecklist(itemId, trackId);
  renderAllViews();
};

/**
 * Area 4: Opportunity Readiness
 */
export function renderOpportunityReadiness(trackId) {
  if (!DOM.opportunityPillarsContainer) return;
  const prepState = Storage.getPrepState(trackId);
  const checklist = prepState.opportunityChecklist || {};

  // Group definitions by pillar
  const pillarsMap = {};
  OPPORTUNITY_CHECKLIST_DEFINITIONS.forEach(item => {
    (pillarsMap[item.pillar] ||= []).push(item);
  });

  const totalItems = OPPORTUNITY_CHECKLIST_DEFINITIONS.length;
  let checkedItems = 0;
  OPPORTUNITY_CHECKLIST_DEFINITIONS.forEach(it => {
    if (checklist[it.id]) checkedItems++;
  });

  const overallPct = totalItems > 0 ? Math.round((checkedItems / totalItems) * 100) : 0;
  if (DOM.opportunityOverallPct) DOM.opportunityOverallPct.textContent = `${overallPct}%`;

  DOM.opportunityPillarsContainer.innerHTML = Object.entries(pillarsMap).map(([pillarName, items]) => {
    const itemsHtml = items.map(item => {
      const isChecked = Boolean(checklist[item.id]);
      return `
        <div class="checklist-row ${isChecked ? "checked" : ""}" onclick="window.toggleOppItem('${item.id}', '${trackId}')">
          <input type="checkbox" class="milestone-checkbox" ${isChecked ? "checked" : ""} onclick="event.stopPropagation(); window.toggleOppItem('${item.id}', '${trackId}')">
          <div>
            <div class="checklist-title" style="font-size: 0.86rem; font-weight: 600; color: var(--text-main);">
              ${escapeHTML(item.title)}
            </div>
            <div style="font-size: 0.76rem; color: var(--text-muted); margin-top: 2px;">
              ${escapeHTML(item.description)}
            </div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="opportunity-pillar-card">
        <h4 style="font-size: 1rem; font-weight: 700; color: var(--text-main); margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
          <span>🎯</span>
          <span>${escapeHTML(pillarName)}</span>
        </h4>
        <div class="checklist-container">
          ${itemsHtml}
        </div>
      </div>
    `;
  }).join("");
}

window.toggleOppItem = (itemId, trackId) => {
  Storage.toggleOpportunityChecklist(itemId, trackId);
  renderAllViews();
};

/**
 * Area 5: Official Learning Resources
 */
export function renderLearningResources(trackId) {
  if (!DOM.resourcesGridContainer) return;
  const track = PREP_DATA[trackId] || PREP_DATA["career-fullstack"];
  const resources = track?.resources || [];

  DOM.resourcesGridContainer.innerHTML = resources.map(res => `
    <div class="resource-card">
      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <span class="status-pill status-verified" style="font-size: 0.72rem;">${escapeHTML(res.type)}</span>
          <span style="font-size: 0.72rem; color: ${res.free ? "var(--emerald-400)" : "var(--amber-500)"}; font-weight: 700;">
            ${res.free ? "FREE" : "PAID"}
          </span>
        </div>
        <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); margin-bottom: 6px;">
          ${escapeHTML(res.title)}
        </h4>
        <p style="font-size: 0.84rem; color: var(--text-muted); margin-bottom: 14px; line-height: 1.5;">
          ${escapeHTML(res.description)}
        </p>
      </div>
      <div>
        <a href="${escapeHTML(res.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="width: 100%; justify-content: center; text-decoration: none;">
          Official Documentation ↗
        </a>
      </div>
    </div>
  `).join("");
}


/**
 * Escape HTML to prevent XSS
 */
function escapeHTML(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Launch application on DOMContentLoaded
document.addEventListener("DOMContentLoaded", init);
