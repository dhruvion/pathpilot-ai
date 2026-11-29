/**
 * js/storage.js
 * PATHPILOT AI - LocalStorage Persistence & Canonical State Manager
 * 
 * Provides single source of truth for:
 * 1. studentProfile (educationLevel, fieldOfStudy, interests[], technicalSkills[], desiredCareerId, weeklyLearningHours, targetTimeline)
 * 2. careerPlanning (recommendedCareers[], activeCareerId, selectedCareer, skillAnalysis, skillGaps, learningRoadmap, projectRecommendations)
 * 3. completedMilestones per career track
 * 4. completedProjects per career track
 */

import { PreviewEngine } from "./preview-engine.js";

const CURRENT_SCHEMA_VERSION = "pathpilot_v3";

const STORAGE_KEYS = {
  VERSION: "pathpilot_schema_version",
  STUDENT_PROFILE: "pathpilot_student_profile_v3",
  CAREER_PLANNING: "pathpilot_career_planning_v3",
  ACTIVE_CAREER_ID: "pathpilot_active_career_id_v3",
  COMPLETED_MILESTONES: "pathpilot_completed_milestones_v3",
  COMPLETED_PROJECTS: "pathpilot_completed_projects_v3",
  CAREER_PREP_STATE: "pathpilot_career_prep_v3",
  
  // Legacy keys for migration support
  LEGACY_PROFILE_V2: "pathpilot_profile_v2",
  LEGACY_PLAN_V2: "pathpilot_ai_plan_v2",
  LEGACY_CAREER_ID_V2: "pathpilot_active_career_id_v2",
  LEGACY_MILESTONES_V2: "pathpilot_completed_milestones_v2",
  LEGACY_PROJECTS_V2: "pathpilot_completed_projects_v2"
};

export const Storage = {
  /**
   * Migrate legacy data if present
   */
  _ensureMigrated() {
    try {
      const v = localStorage.getItem(STORAGE_KEYS.VERSION);
      if (v === CURRENT_SCHEMA_VERSION) return;

      // Check for legacy v2 data
      const legacyProfileRaw = localStorage.getItem(STORAGE_KEYS.LEGACY_PROFILE_V2);
      const legacyPlanRaw = localStorage.getItem(STORAGE_KEYS.LEGACY_PLAN_V2);
      const legacyCareerId = localStorage.getItem(STORAGE_KEYS.LEGACY_CAREER_ID_V2);
      const legacyMilestones = localStorage.getItem(STORAGE_KEYS.LEGACY_MILESTONES_V2);
      const legacyProjects = localStorage.getItem(STORAGE_KEYS.LEGACY_PROJECTS_V2);

      if (legacyProfileRaw) {
        const p = JSON.parse(legacyProfileRaw);
        const interestsArr = Array.isArray(p.interests)
          ? p.interests
          : (typeof p.interests === "string" ? p.interests.split(",").map(s => s.trim()).filter(Boolean) : []);

        const canonicalProfile = {
          educationLevel: p.educationLevel || p.education || "B.Tech / B.E. (3rd-4th Year)",
          fieldOfStudy: p.fieldOfStudy || "Computer Science & Engineering",
          interests: interestsArr,
          technicalSkills: p.technicalSkills || p.skills || [],
          skillProficiency: (p.skills || []).map(s => s.level || "Intermediate"),
          desiredCareerId: p.desiredCareerId || p.desiredCareer || "not_sure",
          weeklyLearningHours: Number(p.weeklyLearningHours || p.weeklyHours) || 10,
          targetTimeline: p.targetTimeline || "3 Months Semester"
        };
        localStorage.setItem(STORAGE_KEYS.STUDENT_PROFILE, JSON.stringify(canonicalProfile));
      }

      if (legacyPlanRaw) {
        localStorage.setItem(STORAGE_KEYS.CAREER_PLANNING, legacyPlanRaw);
      }
      if (legacyCareerId && legacyCareerId !== "null") {
        localStorage.setItem(STORAGE_KEYS.ACTIVE_CAREER_ID, legacyCareerId);
      }
      if (legacyMilestones) {
        localStorage.setItem(STORAGE_KEYS.COMPLETED_MILESTONES, legacyMilestones);
      }
      if (legacyProjects) {
        localStorage.setItem(STORAGE_KEYS.COMPLETED_PROJECTS, legacyProjects);
      }

      localStorage.setItem(STORAGE_KEYS.VERSION, CURRENT_SCHEMA_VERSION);
    } catch (e) {
      console.warn("Storage migration note:", e);
    }
  },

  /**
   * Save student profile
   */
  saveProfile(profile) {
    try {
      this._ensureMigrated();
      const interestsArr = Array.isArray(profile.interests)
        ? profile.interests
        : (typeof profile.interests === "string" ? profile.interests.split(",").map(s => s.trim()).filter(Boolean) : []);

      const canonical = {
        educationLevel: profile.educationLevel || profile.education || "B.Tech / B.E. (3rd-4th Year)",
        fieldOfStudy: profile.fieldOfStudy || "Computer Science & Engineering",
        interests: interestsArr,
        technicalSkills: profile.technicalSkills || profile.skills || [],
        skillProficiency: (profile.technicalSkills || profile.skills || []).map(s => s.level || "Intermediate"),
        desiredCareerId: profile.desiredCareerId || profile.desiredCareer || "not_sure",
        weeklyLearningHours: Number(profile.weeklyLearningHours || profile.weeklyHours) || 10,
        targetTimeline: profile.targetTimeline || "3 Months Semester",
        
        // Aliases for backwards compatibility
        education: profile.educationLevel || profile.education || "B.Tech / B.E. (3rd-4th Year)",
        skills: profile.technicalSkills || profile.skills || [],
        weeklyHours: Number(profile.weeklyLearningHours || profile.weeklyHours) || 10
      };

      localStorage.setItem(STORAGE_KEYS.STUDENT_PROFILE, JSON.stringify(canonical));
      // Sync legacy key for external scripts
      localStorage.setItem(STORAGE_KEYS.LEGACY_PROFILE_V2, JSON.stringify(canonical));
      return true;
    } catch (e) {
      console.error("Error saving profile to localStorage:", e);
      return false;
    }
  },

  /**
   * Retrieve saved student profile
   */
  getProfile() {
    try {
      this._ensureMigrated();
      const data = localStorage.getItem(STORAGE_KEYS.STUDENT_PROFILE) || localStorage.getItem(STORAGE_KEYS.LEGACY_PROFILE_V2);
      if (!data) return null;
      const parsed = JSON.parse(data);

      // Ensure canonical property shape
      return {
        educationLevel: parsed.educationLevel || parsed.education || "B.Tech / B.E. (3rd-4th Year)",
        fieldOfStudy: parsed.fieldOfStudy || "Computer Science & Engineering",
        interests: Array.isArray(parsed.interests) ? parsed.interests : (typeof parsed.interests === "string" ? parsed.interests.split(",").map(s => s.trim()).filter(Boolean) : []),
        technicalSkills: parsed.technicalSkills || parsed.skills || [],
        skillProficiency: parsed.skillProficiency || (parsed.skills || []).map(s => s.level || "Intermediate"),
        desiredCareerId: parsed.desiredCareerId || parsed.desiredCareer || "not_sure",
        weeklyLearningHours: Number(parsed.weeklyLearningHours || parsed.weeklyHours) || 10,
        targetTimeline: parsed.targetTimeline || "3 Months Semester",

        // Aliases for compatibility
        education: parsed.educationLevel || parsed.education || "B.Tech / B.E. (3rd-4th Year)",
        skills: parsed.technicalSkills || parsed.skills || [],
        weeklyHours: Number(parsed.weeklyLearningHours || parsed.weeklyHours) || 10
      };
    } catch (e) {
      console.error("Error reading profile:", e);
      return null;
    }
  },

  /**
   * Save generated career planning state
   */
  savePlan(plan) {
    try {
      this._ensureMigrated();
      const requestedActiveId = plan?.activeCareerId ?? null;
      const normalizedActiveId = requestedActiveId
        ? PreviewEngine.normalizeCareerId(requestedActiveId)
        : null;
      const activeCareer = normalizedActiveId
        ? PreviewEngine.getCareerById(normalizedActiveId)
        : null;
      const profile = this.getProfile();
      const activePlan = activeCareer && profile
        ? PreviewEngine.recalculateForCareer(profile, activeCareer.id)
        : null;

      // Never persist an unknown interest/label as an active career. Keep the
      // profile's interests separate from the selected career identity.
      const canonicalPlan = {
        ...plan,
        recommendedCareers: plan.recommendedCareers || plan.careerRecommendations || [],
        careerRecommendations: plan.recommendedCareers || plan.careerRecommendations || [],
        activeCareerId: activeCareer?.id || null,
        selectedCareer: activeCareer
          ? {
              ...(plan.selectedCareer || {}),
              ...activeCareer,
              matchScore: Number(plan.selectedCareer?.matchScore) || activePlan?.skillAnalysis?.overallReadinessScore || 0
            }
          : null
      };

      if (activeCareer) {
        // Always take identity/display fields from the canonical career table.
        canonicalPlan.activeCareerTitle = activeCareer.displayName;
        canonicalPlan.displayName = activeCareer.displayName;
        canonicalPlan.title = activeCareer.displayName;
        canonicalPlan.studentSummary = {
          ...(plan.studentSummary || {}),
          targetRole: activeCareer.displayName
        };
        if (activePlan) {
          // Rebuild role-dependent fields from the current profile so stale
          // data from a previously selected career cannot survive a switch.
          canonicalPlan.skillAnalysis = activePlan.skillAnalysis;
          canonicalPlan.skillGaps = activePlan.skillGaps;
          canonicalPlan.learningRoadmap = activePlan.learningRoadmap;
          canonicalPlan.projectRecommendations = activePlan.projectRecommendations;
          canonicalPlan.nextBestAction = activePlan.nextBestAction;
        }
      } else {
        canonicalPlan.activeCareerTitle = null;
        canonicalPlan.displayName = null;
        canonicalPlan.title = null;
        canonicalPlan.studentSummary = {
          ...(canonicalPlan.studentSummary || {}),
          targetRole: null
        };
        canonicalPlan.skillGaps = null;
        canonicalPlan.learningRoadmap = null;
        canonicalPlan.projectRecommendations = [];
        if (profile) {
          const undecidedPreview = PreviewEngine.generatePreviewPlan({
            ...profile,
            desiredCareerId: "not_sure"
          });
          canonicalPlan.recommendedCareers = undecidedPreview.recommendedCareers;
          canonicalPlan.careerRecommendations = undecidedPreview.careerRecommendations;
          canonicalPlan.skillAnalysis = undecidedPreview.skillAnalysis;
          canonicalPlan.nextBestAction = undecidedPreview.nextBestAction;
          canonicalPlan.studentSummary = undecidedPreview.studentSummary;
          canonicalPlan.disclaimer = undecidedPreview.disclaimer;
          canonicalPlan.previewLabel = undecidedPreview.previewLabel;
        }
      }

      localStorage.setItem(STORAGE_KEYS.CAREER_PLANNING, JSON.stringify(canonicalPlan));
      localStorage.setItem(STORAGE_KEYS.LEGACY_PLAN_V2, JSON.stringify(canonicalPlan));

      this.setActiveCareerId(canonicalPlan.activeCareerId);

      return true;
    } catch (e) {
      console.error("Error saving plan:", e);
      return false;
    }
  },

  /**
   * Retrieve stored career planning state
   */
  getPlan() {
    try {
      this._ensureMigrated();
      const data = localStorage.getItem(STORAGE_KEYS.CAREER_PLANNING) || localStorage.getItem(STORAGE_KEYS.LEGACY_PLAN_V2);
      if (!data) return null;
      const parsed = JSON.parse(data);

      // The dedicated active-career key is the single source of truth. The
      // plan copy is only a snapshot and must never overrule a newer selection.
      const currentCareerKey = localStorage.getItem(STORAGE_KEYS.ACTIVE_CAREER_ID);
      const legacyCareerKey = localStorage.getItem(STORAGE_KEYS.LEGACY_CAREER_ID_V2);
      const hasStoredCareerKey = currentCareerKey !== null || legacyCareerKey !== null;
      const storedActiveId = this.getActiveCareerId();
      const normalizedPlanId = parsed.activeCareerId
        ? PreviewEngine.normalizeCareerId(parsed.activeCareerId)
        : null;
      const normalizedActiveId = hasStoredCareerKey ? storedActiveId : normalizedPlanId;
      if (!hasStoredCareerKey && normalizedActiveId) {
        // Recover a valid legacy plan snapshot if the dedicated key is absent,
        // then bring both representations back into sync.
        this.setActiveCareerId(normalizedActiveId);
      }
      const activeCareer = normalizedActiveId
        ? PreviewEngine.getCareerById(normalizedActiveId)
        : null;
      const profile = this.getProfile();
      const activeRecalculation = activeCareer && profile
        ? PreviewEngine.recalculateForCareer(profile, activeCareer.id)
        : null;
      const undecidedPreview = !activeCareer && profile
        ? PreviewEngine.generatePreviewPlan({ ...profile, desiredCareerId: "not_sure" })
        : null;

      return {
        ...parsed,
        recommendedCareers: undecidedPreview?.recommendedCareers || parsed.recommendedCareers || parsed.careerRecommendations || [],
        careerRecommendations: undecidedPreview?.careerRecommendations || parsed.recommendedCareers || parsed.careerRecommendations || [],
        activeCareerId: activeCareer?.id || null,
        selectedCareer: activeCareer
          ? {
              ...(parsed.selectedCareer || {}),
              ...activeCareer,
              matchScore: Number(parsed.selectedCareer?.matchScore) || activeRecalculation?.skillAnalysis?.overallReadinessScore || 0
            }
          : null,
        ...(activeCareer && activeRecalculation ? {
          activeCareerTitle: activeCareer.displayName,
          displayName: activeCareer.displayName,
          title: activeCareer.displayName,
          skillAnalysis: activeRecalculation.skillAnalysis,
          skillGaps: activeRecalculation.skillGaps,
          learningRoadmap: activeRecalculation.learningRoadmap,
          projectRecommendations: activeRecalculation.projectRecommendations,
          nextBestAction: activeRecalculation.nextBestAction,
          studentSummary: { ...(parsed.studentSummary || {}), targetRole: activeCareer.displayName }
        } : {}),
        ...(activeCareer ? {} : {
          activeCareerTitle: null,
          displayName: null,
          title: null,
          studentSummary: undecidedPreview?.studentSummary || { ...(parsed.studentSummary || {}), targetRole: null },
          skillAnalysis: undecidedPreview?.skillAnalysis || parsed.skillAnalysis,
          skillGaps: null,
          learningRoadmap: null,
          projectRecommendations: [],
          nextBestAction: undecidedPreview?.nextBestAction || parsed.nextBestAction
        })
      };
    } catch (e) {
      console.error("Error reading plan:", e);
      return null;
    }
  },

  /**
   * Check if user has an existing saved plan
   */
  hasSavedData() {
    return Boolean(this.getProfile() && this.getPlan());
  },

  /**
   * Active career ID - Single Source of Truth
   * Returns null if undecided or unselected
   */
  getActiveCareerId() {
    this._ensureMigrated();
    const current = localStorage.getItem(STORAGE_KEYS.ACTIVE_CAREER_ID);
    const legacy = localStorage.getItem(STORAGE_KEYS.LEGACY_CAREER_ID_V2);
    const stored = current !== null ? current : legacy;
    if (stored === null || stored === "") return null;
    // Normalize legacy labels, but reject unknown values instead of assigning a default role.
    return PreviewEngine.normalizeCareerId(stored);
  },

  setActiveCareerId(id) {
    this._ensureMigrated();
    const normalized = id ? PreviewEngine.normalizeCareerId(id) : null;
    if (!normalized) {
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_CAREER_ID);
      localStorage.removeItem(STORAGE_KEYS.LEGACY_CAREER_ID_V2);
      return null;
    }
    localStorage.setItem(STORAGE_KEYS.ACTIVE_CAREER_ID, normalized);
    localStorage.setItem(STORAGE_KEYS.LEGACY_CAREER_ID_V2, normalized);
    return normalized;
  },

  /**
   * Get active career object from database or plan
   * CRITICAL: Returns null when activeCareerId is null (e.g. "Not Sure" selected)
   * Never returns an unselected or hardcoded default!
   */
  getActiveCareer() {
    const activeId = this.getActiveCareerId();
    if (!activeId) return null;
    const career = PreviewEngine.getCareerById(activeId);
    if (!career) return null;
    return {
      ...career,
      id: career.id,
      displayName: career.displayName,
      title: career.displayName
    };
  },

  /**
   * Switch selected career:
   * 1. Normalizes and updates active career ID.
   * 2. Recalculates skill gaps, progressive roadmap, and projects for that career.
   * 3. Preserves original career recommendations without losing top 3.
   * 4. Persists the updated plan into localStorage.
   */
  switchSelectedCareer(careerId) {
    const rawCareerValue = careerId == null
      ? ""
      : String(careerId).trim().toLowerCase().replace(/[\s-]+/g, "_");
    if (!rawCareerValue || ["not_sure", "undecided", "none", "null", "undefined"].includes(rawCareerValue) || rawCareerValue.startsWith("not_sure_")) {
      this.setActiveCareerId(null);
      const plan = this.getPlan();
      if (plan) {
        plan.activeCareerId = null;
        plan.selectedCareer = null;
        plan.activeCareerTitle = null;
        plan.displayName = null;
        plan.title = null;
        plan.skillGaps = null;
        plan.learningRoadmap = null;
        plan.projectRecommendations = [];
        plan.nextBestAction = {
          headline: "Choose a career pathway",
          description: "Compare your recommendations and choose a target role to activate its skill-gap analysis and roadmap.",
          ctaText: "Explore Recommendations",
          actionType: "Career Selection",
          estimatedMinutes: 5
        };
        this.savePlan(plan);
      }
      return null;
    }

    const normalizedId = PreviewEngine.normalizeCareerId(careerId);
    const career = normalizedId ? PreviewEngine.getCareerById(normalizedId) : null;
    const plan = this.getPlan();
    const profile = this.getProfile();
    if (!career || !plan || !profile) return null;

    const recalculated = PreviewEngine.recalculateForCareer(profile, career.id);
    if (!recalculated) return null;

    // Commit only after validation and recalculation have succeeded.
    this.setActiveCareerId(career.id);
    plan.activeCareerId = career.id;
    plan.selectedCareer = { ...career, matchScore: recalculated.skillAnalysis?.overallReadinessScore || 85 };
    plan.activeCareerTitle = career.displayName;
    plan.displayName = career.displayName;
    plan.title = career.displayName;
    plan.skillAnalysis = recalculated.skillAnalysis;
    plan.skillGaps = recalculated.skillGaps;
    plan.learningRoadmap = recalculated.learningRoadmap;
    plan.projectRecommendations = recalculated.projectRecommendations;
    plan.nextBestAction = recalculated.nextBestAction;

    const recommendations = [...(plan.recommendedCareers || plan.careerRecommendations || [])];
    if (!recommendations.some(item => item.id === career.id)) {
      recommendations.push({
        id: career.id,
        displayName: career.displayName,
        title: career.displayName,
        tagline: career.tagline,
        description: career.description,
        requiredSkills: career.requiredSkills,
        skillsRequired: career.requiredSkills,
        matchScore: recalculated.skillAnalysis?.overallReadinessScore || 75,
        growthOutlook: career.growthOutlook || "High Demand",
        marketSalaryRange: career.marketSalaryRange || "Not specified",
        whyRecommended: "Selected by the student as their target career.",
        whyItMatches: "This pathway is now used to calculate your career-specific skill gaps and roadmap."
      });
    }
    plan.recommendedCareers = recommendations;
    plan.careerRecommendations = recommendations;
    this.savePlan(plan);

    return { ...career, displayName: career.displayName, title: career.displayName };
  },

  /**
   * Update student profile fields and recalculate dependent plan data
   * Preserves unrelated fields and isolates profile from career planning.
   */
  updateProfile(updatedFields) {
    const current = this.getProfile() || {};
    const updated = { ...current, ...updatedFields };

    // Normalize property names
    if (updatedFields.education && !updatedFields.educationLevel) {
      updated.educationLevel = updatedFields.education;
    }
    if (updatedFields.skills && !updatedFields.technicalSkills) {
      updated.technicalSkills = updatedFields.skills;
    }
    if (updatedFields.weeklyHours && !updatedFields.weeklyLearningHours) {
      updated.weeklyLearningHours = Number(updatedFields.weeklyHours);
    }

    this.saveProfile(updated);

    const activeCareer = this.getActiveCareer();
    if (activeCareer) {
      this.switchSelectedCareer(activeCareer.id);
    } else {
      // Undecided user: recalculate recommendations without selecting active career
      const newPlan = PreviewEngine.generatePreviewPlan(updated);
      this.savePlan(newPlan);
    }
    return updated;
  },

  /**
   * Completed Milestones (scoped per career to prevent cross-contamination)
   */
  getCompletedMilestones(careerId = null) {
    try {
      this._ensureMigrated();
      const activeId = careerId || this.getActiveCareerId();
      if (!activeId) return [];

      const raw = localStorage.getItem(STORAGE_KEYS.COMPLETED_MILESTONES) || localStorage.getItem(STORAGE_KEYS.LEGACY_MILESTONES_V2);
      if (!raw) return [];
      const parsed = JSON.parse(raw);

      if (Array.isArray(parsed)) {
        return parsed;
      } else if (typeof parsed === "object" && parsed !== null) {
        return parsed[activeId] || [];
      }
      return [];
    } catch (e) {
      return [];
    }
  },

  isMilestoneCompleted(weekNumber, careerId = null) {
    const completed = this.getCompletedMilestones(careerId);
    return completed.includes(Number(weekNumber));
  },

  toggleMilestone(weekNumber, careerId = null) {
    this._ensureMigrated();
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId) return [];

    const num = Number(weekNumber);
    let allMap = {};

    try {
      const raw = localStorage.getItem(STORAGE_KEYS.COMPLETED_MILESTONES) || localStorage.getItem(STORAGE_KEYS.LEGACY_MILESTONES_V2);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          allMap[activeId] = parsed;
        } else if (typeof parsed === "object" && parsed !== null) {
          allMap = parsed;
        }
      }
    } catch (e) {
      allMap = {};
    }

    let list = allMap[activeId] || [];
    if (list.includes(num)) {
      list = list.filter(w => w !== num);
    } else {
      list.push(num);
    }
    allMap[activeId] = list;

    localStorage.setItem(STORAGE_KEYS.COMPLETED_MILESTONES, JSON.stringify(allMap));
    localStorage.setItem(STORAGE_KEYS.LEGACY_MILESTONES_V2, JSON.stringify(allMap));
    return list;
  },

  /**
   * Completed Projects (scoped per career track)
   */
  getCompletedProjects(careerId = null) {
    try {
      this._ensureMigrated();
      const activeId = careerId || this.getActiveCareerId();
      if (!activeId) return [];

      const raw = localStorage.getItem(STORAGE_KEYS.COMPLETED_PROJECTS) || localStorage.getItem(STORAGE_KEYS.LEGACY_PROJECTS_V2);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
      if (typeof parsed === "object" && parsed !== null) return parsed[activeId] || [];
      return [];
    } catch (e) {
      return [];
    }
  },

  isProjectCompleted(projectId, careerId = null) {
    const completed = this.getCompletedProjects(careerId);
    return completed.includes(projectId);
  },

  toggleProject(projectId, careerId = null) {
    this._ensureMigrated();
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId) return [];

    let allMap = {};
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.COMPLETED_PROJECTS) || localStorage.getItem(STORAGE_KEYS.LEGACY_PROJECTS_V2);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) allMap[activeId] = parsed;
        else if (typeof parsed === "object") allMap = parsed;
      }
    } catch (e) {
      allMap = {};
    }

    let list = allMap[activeId] || [];
    if (list.includes(projectId)) {
      list = list.filter(id => id !== projectId);
    } else {
      list.push(projectId);
    }
    allMap[activeId] = list;

    localStorage.setItem(STORAGE_KEYS.COMPLETED_PROJECTS, JSON.stringify(allMap));
    localStorage.setItem(STORAGE_KEYS.LEGACY_PROJECTS_V2, JSON.stringify(allMap));
    return list;
  },

  /**
   * Update student skills directly in stored profile
   */
  updateSkills(skillsArray) {
    const profile = this.getProfile();
    if (profile) {
      profile.technicalSkills = skillsArray;
      profile.skills = skillsArray;
      this.saveProfile(profile);

      const activeCareer = this.getActiveCareer();
      if (activeCareer) {
        this.switchSelectedCareer(activeCareer.id);
      } else {
        const newPlan = PreviewEngine.generatePreviewPlan(profile);
        this.savePlan(newPlan);
      }
    }
  },

  /**
   * Mark a specific skill as verified
   */
  markSkillVerified(skillName) {
    const profile = this.getProfile();
    if (profile && Array.isArray(profile.technicalSkills)) {
      const target = profile.technicalSkills.find(s => (s.name || s).toLowerCase() === skillName.toLowerCase());
      if (target) {
        target.verified = true;
        this.saveProfile(profile);

        const activeCareer = this.getActiveCareer();
        if (activeCareer) {
          this.switchSelectedCareer(activeCareer.id);
        } else {
          const newPlan = PreviewEngine.generatePreviewPlan(profile);
          this.savePlan(newPlan);
        }
      }
    }
  },

  /**
   * Career Prep State Management (scoped per career track)
   */
  getPrepState(careerId = null) {
    try {
      this._ensureMigrated();
      const activeId = careerId || this.getActiveCareerId();
      if (!activeId) return { projects: {}, interviews: {}, resumeChecklist: {}, opportunityChecklist: {}, notes: "" };

      const raw = localStorage.getItem(STORAGE_KEYS.CAREER_PREP_STATE);
      if (!raw) return { projects: {}, interviews: {}, resumeChecklist: {}, opportunityChecklist: {}, notes: "" };
      const parsed = JSON.parse(raw);
      return parsed[activeId] || { projects: {}, interviews: {}, resumeChecklist: {}, opportunityChecklist: {}, notes: "" };
    } catch (e) {
      console.error("Error reading career prep state:", e);
      return { projects: {}, interviews: {}, resumeChecklist: {}, opportunityChecklist: {}, notes: "" };
    }
  },

  savePrepState(careerId, partialState) {
    try {
      this._ensureMigrated();
      const activeId = careerId || this.getActiveCareerId();
      if (!activeId) return false;

      const raw = localStorage.getItem(STORAGE_KEYS.CAREER_PREP_STATE);
      const allStates = raw ? JSON.parse(raw) : {};
      const currentState = allStates[activeId] || { projects: {}, interviews: {}, resumeChecklist: {}, opportunityChecklist: {}, notes: "" };

      allStates[activeId] = {
        ...currentState,
        ...partialState
      };

      localStorage.setItem(STORAGE_KEYS.CAREER_PREP_STATE, JSON.stringify(allStates));
      return true;
    } catch (e) {
      console.error("Error saving career prep state:", e);
      return false;
    }
  },

  toggleProjectMilestone(projectId, milestoneIndex, careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId) return false;

    const prep = this.getPrepState(activeId);
    const projState = prep.projects[projectId] || { started: false, completed: false, completedMilestones: [] };
    const milestones = new Set(projState.completedMilestones || []);

    if (milestones.has(milestoneIndex)) {
      milestones.delete(milestoneIndex);
    } else {
      milestones.add(milestoneIndex);
    }

    projState.started = true;
    projState.completedMilestones = Array.from(milestones);
    prep.projects[projectId] = projState;
    this.savePrepState(activeId, { projects: prep.projects });
    return milestones.has(milestoneIndex);
  },

  isProjectMilestoneCompleted(projectId, milestoneIndex, careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId) return false;
    const prep = this.getPrepState(activeId);
    const projState = prep.projects[projectId];
    if (!projState || !Array.isArray(projState.completedMilestones)) return false;
    return projState.completedMilestones.includes(milestoneIndex);
  },

  /**
   * Validate an optional portfolio URL.
   * Accepts only http:// and https:// URLs; rejects javascript:, data:, file:, and malformed URLs.
   */
  validatePortfolioUrl(rawUrl, fieldLabel = "URL") {
    if (rawUrl === undefined || rawUrl === null) {
      return { valid: true, url: "" };
    }
    const trimmed = String(rawUrl).trim();
    if (!trimmed) {
      return { valid: true, url: "" };
    }
    if (/\s/.test(trimmed)) {
      return { valid: false, error: `${fieldLabel} cannot contain spaces.` };
    }
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return { valid: false, error: `${fieldLabel} must use http:// or https:// (rejected ${parsed.protocol}).` };
      }
      if (!parsed.hostname) {
        return { valid: false, error: `${fieldLabel} must include a valid host.` };
      }
      return { valid: true, url: parsed.href };
    } catch (e) {
      return { valid: false, error: `${fieldLabel} is not a valid URL.` };
    }
  },

  /**
   * Save or update student-provided portfolio evidence for a project, scoped to careerId + projectId.
   * Preserves existing milestone progress.
   */
  saveProjectEvidence(projectId, evidenceInput, careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId || !projectId) {
      return { success: false, error: "Active career and project ID are required." };
    }

    const input = evidenceInput && typeof evidenceInput === "object" ? evidenceInput : {};
    const ghCheck = this.validatePortfolioUrl(input.githubUrl, "GitHub URL");
    if (!ghCheck.valid) return { success: false, error: ghCheck.error };

    const demoCheck = this.validatePortfolioUrl(input.demoUrl, "Live Demo URL");
    if (!demoCheck.valid) return { success: false, error: demoCheck.error };

    const docsCheck = this.validatePortfolioUrl(input.docsUrl, "Documentation URL");
    if (!docsCheck.valid) return { success: false, error: docsCheck.error };

    const description = String(input.description || "").trim().slice(0, 600);

    if (!ghCheck.url && !demoCheck.url && !docsCheck.url && !description) {
      return { success: false, error: "Provide at least one portfolio link (GitHub, Live Demo, or Documentation) or a short project description." };
    }

    const prep = this.getPrepState(activeId);
    const projState = prep.projects[projectId] || { started: false, completed: false, completedMilestones: [] };

    const evidence = {
      githubUrl: ghCheck.url,
      demoUrl: demoCheck.url,
      docsUrl: docsCheck.url,
      description,
      updatedAt: new Date().toISOString()
    };

    prep.projects[projectId] = {
      ...projState,
      started: true,
      evidence
    };

    const saved = this.savePrepState(activeId, { projects: prep.projects });
    return saved ? { success: true, evidence } : { success: false, error: "Failed to persist portfolio evidence." };
  },

  /**
   * Retrieve portfolio evidence for a single project scoped to careerId.
   */
  getProjectEvidence(projectId, careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId || !projectId) return null;
    const prep = this.getPrepState(activeId);
    return prep.projects[projectId]?.evidence || null;
  },

  /**
   * Delete portfolio evidence for a single project without affecting milestones or other projects.
   */
  deleteProjectEvidence(projectId, careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId || !projectId) return false;
    const prep = this.getPrepState(activeId);
    if (!prep.projects[projectId] || !prep.projects[projectId].evidence) return false;

    const { evidence, ...rest } = prep.projects[projectId];
    prep.projects[projectId] = rest;
    return this.savePrepState(activeId, { projects: prep.projects });
  },

  /**
   * List all projects with attached portfolio evidence for a given career track.
   */
  getCareerPortfolioEvidence(careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId) return [];
    const prep = this.getPrepState(activeId);
    return Object.entries(prep.projects || {})
      .filter(([, pState]) => Boolean(pState && pState.evidence))
      .map(([projectId, pState]) => ({
        careerId: activeId,
        projectId,
        evidence: pState.evidence
      }));
  },

  /**
   * ========================================================
   * AI CAREER SPRINT (7-DAY PLANNER) PERSISTENCE
   * ========================================================
   */
  getCareerSprint(careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId) return { activeSprint: null, history: [] };
    const prep = this.getPrepState(activeId);
    const sprintState = prep.careerSprint || { activeSprint: null, history: [] };
    return {
      activeSprint: sprintState.activeSprint || null,
      history: Array.isArray(sprintState.history) ? sprintState.history : []
    };
  },

  /**
   * Save a new 7-day Career Sprint for a canonical career.
   * Archives any existing activeSprint into bounded history (max 5) so previous progress is preserved.
   * Does NOT touch roadmap milestones, project milestones, or portfolio evidence.
   */
  saveCareerSprint(sprintRecord, careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId || !sprintRecord || typeof sprintRecord !== "object") return null;

    const current = this.getCareerSprint(activeId);
    const history = Array.isArray(current.history) ? [...current.history] : [];

    if (current.activeSprint && Array.isArray(current.activeSprint.tasks)) {
      const prev = current.activeSprint;
      const totalTasks = prev.tasks.length;
      const completedTasks = prev.tasks.filter(t => Boolean(t.completed)).length;
      const completionPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
      history.unshift({
        sprintId: prev.sprintId,
        careerId: activeId,
        startDate: prev.startDate,
        endDate: prev.endDate,
        totalTasks,
        completedTasks,
        completionPct,
        missedCategories: prev.tasks.filter(t => !t.completed).map(t => t.category),
        completedTitles: prev.tasks.filter(t => t.completed).map(t => t.title),
        reflection: prev.reflection || "",
        archivedAt: new Date().toISOString()
      });
    }

    const boundedHistory = history.slice(0, 5);
    const normalizedSprint = {
      sprintId: sprintRecord.sprintId || `sprint-${Date.now()}`,
      careerId: activeId,
      startDate: sprintRecord.startDate,
      endDate: sprintRecord.endDate,
      weeklyHours: Number(sprintRecord.weeklyHours) || 10,
      isLiveAI: Boolean(sprintRecord.isLiveAI),
      mode: sprintRecord.isLiveAI ? "gemini_live" : "deterministic_fallback",
      label: sprintRecord.isLiveAI ? "Gemini-Generated Career Sprint" : "Rule-based Sprint Preview",
      model: sprintRecord.model || null,
      weeklyOutcome: sprintRecord.weeklyOutcome || "",
      tasks: (Array.isArray(sprintRecord.tasks) ? sprintRecord.tasks : []).map((t, idx) => ({
        ...t,
        id: t.id || `sprint-task-${idx + 1}`,
        completed: Boolean(t.completed),
        completedAt: t.completed ? (t.completedAt || new Date().toISOString()) : null
      })),
      reflection: String(sprintRecord.reflection || ""),
      createdAt: sprintRecord.createdAt || new Date().toISOString()
    };

    this.savePrepState(activeId, {
      careerSprint: {
        activeSprint: normalizedSprint,
        history: boundedHistory
      }
    });

    return normalizedSprint;
  },

  /**
   * Toggle completion of a single sprint task.
   * Explicitly does NOT auto-increase skill proficiency or verification status.
   */
  toggleSprintTask(taskId, careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId || !taskId) return null;

    const current = this.getCareerSprint(activeId);
    if (!current.activeSprint || !Array.isArray(current.activeSprint.tasks)) return null;

    let updatedTask = null;
    const updatedTasks = current.activeSprint.tasks.map(t => {
      if (t.id === taskId) {
        const nextDone = !t.completed;
        updatedTask = {
          ...t,
          completed: nextDone,
          completedAt: nextDone ? new Date().toISOString() : null
        };
        return updatedTask;
      }
      return t;
    });

    if (!updatedTask) return null;

    this.savePrepState(activeId, {
      careerSprint: {
        ...current,
        activeSprint: {
          ...current.activeSprint,
          tasks: updatedTasks
        }
      }
    });

    return updatedTask;
  },

  saveSprintReflection(reflectionText, careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId) return false;
    const current = this.getCareerSprint(activeId);
    if (!current.activeSprint) return false;

    return this.savePrepState(activeId, {
      careerSprint: {
        ...current,
        activeSprint: {
          ...current.activeSprint,
          reflection: String(reflectionText || "").trim().slice(0, 500)
        }
      }
    });
  },

  getSprintMetrics(careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    const { activeSprint, history } = this.getCareerSprint(activeId);
    if (!activeSprint || !Array.isArray(activeSprint.tasks)) {
      return {
        hasSprint: false,
        careerId: activeId || null,
        totalTasks: 0,
        completedTasks: 0,
        remainingTasks: 0,
        completionPct: 0,
        totalMinutes: 0,
        completedMinutes: 0,
        remainingMinutes: 0,
        weeklyHours: 0,
        startDate: null,
        endDate: null,
        nextRecommendedTask: null,
        historyCount: history.length
      };
    }

    const tasks = activeSprint.tasks;
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => Boolean(t.completed)).length;
    const remainingTasks = totalTasks - completedTasks;
    const completionPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    const totalMinutes = tasks.reduce((sum, t) => sum + (Number(t.estimatedMinutes) || 0), 0);
    const completedMinutes = tasks.filter(t => Boolean(t.completed)).reduce((sum, t) => sum + (Number(t.estimatedMinutes) || 0), 0);
    const remainingMinutes = Math.max(0, totalMinutes - completedMinutes);
    const nextRecommendedTask = tasks.find(t => !t.completed) || null;

    return {
      hasSprint: true,
      sprintId: activeSprint.sprintId,
      careerId: activeId,
      totalTasks,
      completedTasks,
      remainingTasks,
      completionPct,
      totalMinutes,
      completedMinutes,
      remainingMinutes,
      weeklyHours: activeSprint.weeklyHours,
      startDate: activeSprint.startDate,
      endDate: activeSprint.endDate,
      isLiveAI: Boolean(activeSprint.isLiveAI),
      mode: activeSprint.mode,
      label: activeSprint.label,
      nextRecommendedTask,
      historyCount: history.length
    };
  },

  saveInterviewAttempt(questionId, data, careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId) return false;

    const prep = this.getPrepState(activeId);
    prep.interviews[questionId] = {
      ...(prep.interviews[questionId] || {}),
      ...data,
      lastAttempted: new Date().toISOString()
    };
    return this.savePrepState(activeId, { interviews: prep.interviews });
  },

  getInterviewAttempts(careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId) return {};
    const prep = this.getPrepState(activeId);
    return prep.interviews || {};
  },

  toggleOpportunityChecklist(itemId, careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId) return false;

    const prep = this.getPrepState(activeId);
    const opp = prep.opportunityChecklist || {};
    opp[itemId] = !opp[itemId];
    this.savePrepState(activeId, { opportunityChecklist: opp });
    return opp[itemId];
  },

  getOpportunityChecklist(careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId) return {};
    const prep = this.getPrepState(activeId);
    return prep.opportunityChecklist || {};
  },

  toggleResumeChecklist(itemId, careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId) return false;

    const prep = this.getPrepState(activeId);
    const res = prep.resumeChecklist || {};
    res[itemId] = !res[itemId];
    this.savePrepState(activeId, { resumeChecklist: res });
    return res[itemId];
  },

  getResumeChecklist(careerId = null) {
    const activeId = careerId || this.getActiveCareerId();
    if (!activeId) return {};
    const prep = this.getPrepState(activeId);
    return prep.resumeChecklist || {};
  },

  /**
   * Calculate dynamic career readiness score
   */
  calculateReadinessMetrics() {
    const plan = this.getPlan();
    const profile = this.getProfile();
    const activeCareer = this.getActiveCareer();

    if (!plan || !profile) {
      return {
        score: 0,
        completedMilestones: 0,
        totalMilestones: 0,
        roadmapProgressPct: 0,
        completedProjectsCount: 0,
        totalProjectsCount: 0,
        interviewReadinessPct: 0,
        opportunityReadinessPct: 0,
        resumeReadinessPct: 0,
        prepMilestonesCompleted: 0,
        portfolioEvidenceCount: 0
      };
    }

    if (!activeCareer) {
      // Baseline score for undecided student based on evaluated profile skills
      const baseScore = plan.skillAnalysis?.overallReadinessScore || 50;
      return {
        score: baseScore,
        baseScore,
        completedMilestones: 0,
        totalMilestones: 0,
        roadmapProgressPct: 0,
        completedProjectsCount: 0,
        totalProjectsCount: 0,
        interviewReadinessPct: 0,
        opportunityReadinessPct: 0,
        resumeReadinessPct: 0,
        prepMilestonesCompleted: 0,
        portfolioEvidenceCount: 0
      };
    }

    const milestones = plan.learningRoadmap?.milestones || [];
    const totalMilestones = milestones.length;
    const completedMilestones = this.getCompletedMilestones(activeCareer.id);
    const completedCount = completedMilestones.length;

    const roadmapProgressPct = totalMilestones > 0 ? Math.round((completedCount / totalMilestones) * 100) : 0;
    
    // Prep metrics calculation
    const prepState = this.getPrepState(activeCareer.id);
    
    // 1. Interview Readiness (5 core questions per career)
    const interviews = prepState.interviews || {};
    const interviewCount = Object.keys(interviews).filter(k => interviews[k].selfScore && interviews[k].selfScore >= 3).length;
    const interviewReadinessPct = Math.min(100, Math.round((interviewCount / 5) * 100));

    // 2. Opportunity Readiness (11 standard items)
    const oppChecklist = prepState.opportunityChecklist || {};
    const oppCount = Object.values(oppChecklist).filter(Boolean).length;
    const opportunityReadinessPct = Math.min(100, Math.round((oppCount / 11) * 100));

    // 3. Resume Readiness (6 standard items)
    const resChecklist = prepState.resumeChecklist || {};
    const resCount = Object.values(resChecklist).filter(Boolean).length;
    const resumeReadinessPct = Math.min(100, Math.round((resCount / 6) * 100));

    // 4. Prep Projects Completed Milestones & Portfolio Evidence Count
    let prepMilestonesCompleted = 0;
    let portfolioEvidenceCount = 0;
    Object.values(prepState.projects || {}).forEach(p => {
      if (Array.isArray(p.completedMilestones)) {
        prepMilestonesCompleted += p.completedMilestones.length;
      }
      if (p && p.evidence) {
        portfolioEvidenceCount += 1;
      }
    });

    // Base readiness score + completion boost (combining roadmap & prep)
    const baseScore = plan.skillAnalysis?.overallReadinessScore || 50;
    const roadmapBoost = Math.round((completedCount / Math.max(totalMilestones, 1)) * (100 - baseScore) * 0.7);
    const prepBoost = Math.round(((interviewReadinessPct + opportunityReadinessPct) / 200) * (100 - baseScore) * 0.3);
    const dynamicScore = Math.min(100, baseScore + roadmapBoost + prepBoost);

    return {
      score: dynamicScore,
      baseScore,
      completedMilestones: completedCount,
      totalMilestones,
      roadmapProgressPct,
      completedProjectsCount: this.getCompletedProjects(activeCareer.id).length,
      totalProjectsCount: (plan.projectRecommendations || []).length,
      interviewReadinessPct,
      opportunityReadinessPct,
      resumeReadinessPct,
      prepMilestonesCompleted,
      portfolioEvidenceCount
    };
  },

  /**
   * Clear all stored data
   */
  resetAll() {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
  }
};
