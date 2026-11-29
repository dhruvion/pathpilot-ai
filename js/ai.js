/**
 * js/ai.js
 * PATHPILOT AI - Roadmap Preview & Skill Assessment Engine
 * 
 * Generates transparent, deterministic career roadmap previews without calling external AI APIs.
 * Clearly labeled: "Personalized Roadmap Preview — Rule-based, not AI-generated."
 * Notice: Live AI integration is pending approval of a suitable provider.
 */

import { PreviewEngine, CAREER_DATABASE } from "./preview-engine.js";
import { PREP_DATA } from "./career-prep-data.js";

export const AIClient = {
  /**
   * Check status
   */
  async checkServerStatus() {
    return {
      status: "online",
      mode: "preview",
      label: "Preview Engine (Rule-based)"
    };
  },

  /**
   * Generate transparent local roadmap preview
   * Never calls Gemini API or pretends to be AI-generated.
   */
  async generateCareerPlan(profileData) {
    if (!profileData) {
      throw new Error("Student profile data is required.");
    }

    // Small natural delay so user sees smooth transition
    await new Promise(resolve => setTimeout(resolve, 600));

    // Generate deterministic rule-based plan
    const previewPlan = PreviewEngine.generatePreviewPlan(profileData);
    return previewPlan;
  },

  /**
   * Diagnostic objective questions for skill verification
   * Allows students to transition from "Self-Reported" to "Verified Knowledge"
   */
  getVerificationQuestion(skillName) {
    const normalized = skillName.toLowerCase().trim();
    
    const questionBank = {
      python: {
        question: "In Python, which built-in data structure guarantees unique, unordered elements and provides O(1) average lookup time?",
        options: ["List", "Dictionary Keys / Set", "Tuple", "Linked List"],
        correctIndex: 1,
        explanation: "Python `set` uses an underlying hash table to guarantee unique elements and O(1) average complexity lookups."
      },
      javascript: {
        question: "What is the primary difference between `==` and `===` in modern JavaScript?",
        options: [
          "No difference; both perform type coercion",
          "`===` checks both value and type without coercion, whereas `==` coerces types",
          "`==` is used for objects, `===` for primitives",
          "`===` creates a deep copy before comparing"
        ],
        correctIndex: 1,
        explanation: "The strict equality operator `===` checks both value and type without performing implicit type coercion."
      },
      react: {
        question: "When should the `useEffect` cleanup function run in React?",
        options: [
          "Only when the entire browser window is refreshed",
          "Before the component unmounts and before re-running the effect on dependency change",
          "Only when state variables are reset to null",
          "Directly inside the render phase before DOM updates"
        ],
        correctIndex: 1,
        explanation: "React executes the cleanup return function of `useEffect` before the component unmounts and prior to re-executing the effect when dependencies change."
      },
      sql: {
        question: "Which SQL clause is used to filter the results of an aggregate function (e.g., `COUNT(*) > 5`)?",
        options: ["WHERE", "HAVING", "GROUP BY", "ORDER BY"],
        correctIndex: 1,
        explanation: "`HAVING` filters aggregated data after `GROUP BY`, while `WHERE` filters rows before aggregation."
      },
      docker: {
        question: "What is the role of a Docker container compared to an image?",
        options: [
          "An image is a running instance of a container",
          "A container is a runnable, isolated instance created from an immutable image",
          "Containers store images on Docker Hub",
          "Images compile kernel binaries into virtual disks"
        ],
        correctIndex: 1,
        explanation: "A container is an isolated execution environment running a specific instance of a Docker image."
      },
      git: {
        question: "Which Git command incorporates changes from a remote repository into your current branch by fetching and merging?",
        options: ["git push", "git pull", "git fork", "git checkout"],
        correctIndex: 1,
        explanation: "`git pull` is shorthand for `git fetch` followed by `git merge FETCH_HEAD`."
      },
      "machine learning": {
        question: "What common technique is specifically used to prevent overfitting in deep neural networks by randomly deactivating neurons during training?",
        options: ["Gradient Descent", "Dropout", "Batch Normalization", "Min-Max Scaling"],
        correctIndex: 1,
        explanation: "Dropout randomly sets a fraction of input units to 0 at each update during training time to prevent co-adaptation."
      },
      cybersecurity: {
        question: "What type of attack involves an attacker injecting malicious scripts into trusted websites that execute in a victim's browser?",
        options: ["Cross-Site Scripting (XSS)", "SQL Injection", "Distributed Denial of Service (DDoS)", "Man-in-the-Middle (MitM)"],
        correctIndex: 0,
        explanation: "Cross-Site Scripting (XSS) occurs when an application includes untrusted data in a web page without proper validation or escaping."
      }
    };

    for (const [key, q] of Object.entries(questionBank)) {
      if (normalized.includes(key) || key.includes(normalized)) {
        return { skill: skillName, ...q };
      }
    }

    return {
      skill: skillName,
      question: `In modern software engineering, which practice best ensures robust maintainability and reliable adoption of ${skillName}?`,
      options: [
        "Writing modular code with comprehensive automated unit/integration tests and version control",
        "Deploying unreviewed changes directly to production servers",
        "Avoiding documentation to maintain development velocity",
        "Relying solely on runtime manual checks without logging"
      ],
      correctIndex: 0,
      explanation: `Engineering standards for ${skillName} emphasize modular design, automated test suites, and strict version control.`
    };
  },

  /**
   * Request intelligent assistance for Career Prep, Recommendations & Roadmap modules.
   * Tries local API endpoint (/api/ai-assist), falling back seamlessly to verified rules.
   */
  async getAiAssistance(action, careerId, payload = {}) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 16000);

    try {
      const response = await fetch("/api/ai-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, careerId, ...payload }),
        signal: controller.signal
      });
      clearTimeout(timeout);

      if (response.ok) {
        const data = await response.json();
        return data;
      }
    } catch (e) {
      // Network failure, offline, or timeout - fall through to local fallback
    } finally {
      clearTimeout(timeout);
    }

    // Local deterministic fallback
    return this._localAiFallback(action, careerId, payload);
  },

  _localAiFallback(action, careerId, payload) {
    const track = PREP_DATA[careerId] || PREP_DATA["career-fullstack"];
    if (action === "career_recommendations") {
      const plan = PreviewEngine.generatePreviewPlan(payload);
      return {
        isLiveAI: false,
        mode: "deterministic_fallback",
        feedback: "Career recommendations calculated via rule-based preview engine.",
        recommendations: (plan.recommendedCareers || []).slice(0, 3).map(c => ({
          id: c.id,
          displayName: c.displayName,
          reason: c.whyRecommended || "Strong alignment with educational background and interests.",
          strengths: ["Foundational Computing", "Algorithm Design"],
          skillsToDevelop: c.requiredSkills?.slice(0, 3) || [],
          nextAction: `Explore ${c.displayName} roadmap and skill gaps.`
        }))
      };
    }

    if (action === "personalized_roadmap") {
      const career = PreviewEngine.getCareerById(careerId) || CAREER_DATABASE[0];
      const hours = Number(payload.weeklyLearningHours) || 10;
      const timeline = payload.targetTimeline || "3 Months Semester";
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
      return {
        isLiveAI: false,
        mode: "deterministic_fallback",
        feedback: "Personalized roadmap generated from grounded curriculum.",
        roadmap: { milestones }
      };
    }

    if (action === "interview_feedback") {
      const q = (track?.interviews || []).find(i => i.id === payload.questionId);
      const answer = (payload.userAnswer || "").trim();
      const wordCount = answer.split(/\s+/).filter(Boolean).length;
      return {
        isLiveAI: false,
        mode: "deterministic_fallback",
        feedback: wordCount > 25
          ? `Strong structured answer. Ensure you touch upon key concepts: ${q?.expectedConcepts?.join(", ") || "core technical fundamentals"}.`
          : `Your answer is brief (${wordCount} words). Elaborate on practical trade-offs and real-world examples to demonstrate mastery.`,
        suggestedScore: wordCount > 50 ? 4 : (wordCount > 20 ? 3 : 2),
        keyConcepts: q?.expectedConcepts || []
      };
    }

    if (action === "resume_suggestions") {
      return {
        isLiveAI: false,
        mode: "deterministic_fallback",
        summaryTemplate: track?.resumeGuidance?.summaryTemplate || "",
        actionVerbs: ["Architected", "Engineered", "Implemented", "Optimized", "Spearheaded", "Secured"],
        starExamples: track?.resumeGuidance?.bulletTemplates || []
      };
    }

    if (action === "career_comparison") {
      const selectedIds = Array.isArray(payload.careerIds) && payload.careerIds.length > 0
        ? payload.careerIds.slice(0, 3)
        : [careerId || "career-ai-ml"];
      const studentSkills = (payload.technicalSkills || payload.skills || []).map(s => (s.name || s).toLowerCase());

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
        isLiveAI: false,
        mode: "deterministic_fallback",
        feedback: "Career comparison generated via rule-based comparison engine.",
        comparison,
        comparativeVerdict: `Based on your current skill profile, ${best.displayName} provides the fastest time-to-competence with ${best.strengthsAligned.length} aligned core skill(s). Target ${best.recommendedStartingProject} as your initial milestone.`,
        bestFitCareerId: best.careerId
      };
    }

    if (action === "career_sprint_generation") {
      const career = PreviewEngine.getCareerById(careerId) || CAREER_DATABASE.find(c => c.id === careerId) || CAREER_DATABASE[0];
      const resolvedId = career.id;
      const resolvedTrack = PREP_DATA[resolvedId] || {};
      const curriculum = career.curriculum || [];
      const projects = resolvedTrack.projects || [];
      const interviews = resolvedTrack.interviews || [];
      const resources = resolvedTrack.resources || [];
      const completed = Array.isArray(payload.completedMilestones) ? payload.completedMilestones.map(Number) : [];
      const incomplete = curriculum.filter(m => !completed.includes(Number(m.week)));
      const milestone = incomplete[0] || curriculum[0] || { week: 1, title: "Core Foundations", deliverable: "Hands-on exercise" };
      const weeklyHours = Math.max(1, Math.min(60, Number(payload.weeklyLearningHours) || 10));
      const maxMinutes = Math.round(weeklyHours * 60);

      const start = payload.startDate ? new Date(payload.startDate) : new Date();
      const startIso = (Number.isNaN(start.getTime()) ? new Date() : start).toISOString().slice(0, 10);
      const baseUtc = new Date(`${startIso}T00:00:00.000Z`);
      const dates = Array.from({ length: 7 }, (_, i) => new Date(baseUtc.getTime() + i * 86400000).toISOString().slice(0, 10));

      const gaps = Array.isArray(payload.developingSkills) && payload.developingSkills.length > 0
        ? payload.developingSkills
        : (career.requiredSkills || []).slice(0, 3).map(s => typeof s === "string" ? s : s.name);
      const topGap = gaps[0] || "Core Architecture";
      const secondGap = gaps[1] || topGap;
      const firstProj = projects[0] || null;

      let tasks = [
        {
          id: "sprint-task-1", day: 1, date: dates[0],
          title: `Study ${topGap} Fundamentals (Week ${milestone.week})`,
          description: `Review core concepts for ${milestone.title} and take structured notes.`,
          category: "Learning", priority: "High", estimatedMinutes: 60,
          learningObjective: `Understand ${topGap} principles applied in ${career.displayName}.`,
          completionCriteria: "Written summary of key concepts and 3 takeaways.",
          relatedSkill: topGap, relatedMilestoneWeek: milestone.week, relatedProjectId: null,
          resourceTitle: resources[0]?.title || null, resourceUrl: resources[0]?.url || null, completed: false
        },
        {
          id: "sprint-task-2", day: 2, date: dates[1],
          title: `Hands-on Exercise: ${milestone.deliverable || topGap}`,
          description: `Implement a focused practice exercise covering ${topGap}.`,
          category: "Practical Exercise", priority: "High", estimatedMinutes: 90,
          learningObjective: `Apply ${topGap} in a working local code snippet.`,
          completionCriteria: "Working exercise verified locally.",
          relatedSkill: topGap, relatedMilestoneWeek: milestone.week, relatedProjectId: null,
          resourceTitle: null, resourceUrl: null, completed: false
        },
        {
          id: "sprint-task-3", day: 4, date: dates[3],
          title: firstProj ? `Project Milestone: ${firstProj.title}` : `Build ${secondGap} Module`,
          description: firstProj ? `Complete the next milestone for ${firstProj.title}.` : `Practice ${secondGap} in code.`,
          category: "Project Work", priority: "High", estimatedMinutes: 120,
          learningObjective: `Translate ${secondGap} into portfolio code.`,
          completionCriteria: "Milestone code committed locally with README notes.",
          relatedSkill: secondGap, relatedMilestoneWeek: milestone.week, relatedProjectId: firstProj ? firstProj.id : null,
          resourceTitle: null, resourceUrl: null, completed: false
        },
        {
          id: "sprint-task-4", day: 5, date: dates[4],
          title: `Interview Drill: ${interviews[0]?.topic || "Core Technical Trade-offs"}`,
          description: "Draft a STAR-structured answer in Career Prep → Interview Practice.",
          category: "Interview Preparation", priority: "Medium", estimatedMinutes: 45,
          learningObjective: `Articulate architecture trade-offs for ${career.displayName}.`,
          completionCriteria: "Self-evaluated answer logged.",
          relatedSkill: secondGap, relatedMilestoneWeek: null, relatedProjectId: null,
          resourceTitle: null, resourceUrl: null, completed: false
        },
        {
          id: "sprint-task-5", day: 6, date: dates[5],
          title: "Attach Portfolio Evidence & README Polish",
          description: "Document setup steps and attach GitHub/demo links in Project Studio.",
          category: "Portfolio Improvement", priority: "Medium", estimatedMinutes: 60,
          learningObjective: "Make completed work easy for reviewers to inspect.",
          completionCriteria: "Updated README and portfolio evidence saved.",
          relatedSkill: topGap, relatedMilestoneWeek: null, relatedProjectId: firstProj ? firstProj.id : null,
          resourceTitle: null, resourceUrl: null, completed: false
        },
        {
          id: "sprint-task-6", day: 7, date: dates[6],
          title: "Weekly Review & Readiness Check",
          description: "Review completed sprint tasks and write a brief weekly reflection.",
          category: "Career Preparation", priority: "Low", estimatedMinutes: 30,
          learningObjective: "Consolidate weekly progress and next priority.",
          completionCriteria: "Weekly reflection saved.",
          relatedSkill: topGap, relatedMilestoneWeek: milestone.week, relatedProjectId: null,
          resourceTitle: null, resourceUrl: null, completed: false
        }
      ];

      if (weeklyHours <= 3) tasks = tasks.slice(0, 4);
      let totalMins = tasks.reduce((s, t) => s + t.estimatedMinutes, 0);
      if (totalMins > maxMinutes) {
        const scale = maxMinutes / totalMins;
        tasks = tasks.map(t => ({ ...t, estimatedMinutes: Math.max(15, Math.floor((t.estimatedMinutes * scale) / 5) * 5) }));
      }

      const weeklyOutcome = `Advance ${career.displayName} Week ${milestone.week} (${topGap}) within ${weeklyHours}h.`;
      return {
        isLiveAI: false,
        mode: "deterministic_fallback",
        feedback: weeklyOutcome,
        sprint: {
          sprintId: `sprint-${dates[0]}-${resolvedId}`,
          careerId: resolvedId,
          startDate: dates[0],
          endDate: dates[6],
          weeklyHours,
          weeklyOutcome,
          tasks
        }
      };
    }

    return {
      isLiveAI: false,
      mode: "deterministic_fallback",
      message: `Personalized career guidance for ${careerId}. Review your milestones and official resources.`,
      timestamp: new Date().toISOString()
    };
  }
};
