# PathPilot AI 🧭

**Your career. Your direction. Your next move.**

PathPilot AI is an intelligent, transparent student career architect and opportunity-readiness platform built for the **UnsaidTalks Build Your Career AI Hackathon 2026**.

---

## 🎯 The Problem Being Solved

Engineering and computer science students today navigate an overwhelming, fragmented career preparation landscape:
- **Generic Advice & Hallucinated Roadmaps:** Students rely on disconnected blogs, generic LLM prompts, or commercial bootcamps that lack grounded milestone deliverables.
- **Conflation of Interests and Role Requirements:** Expressing an interest (such as *Distributed Systems*) frequently gets confused with a career role (such as *Backend Developer*), leading to confusing, unfocused preparation.
- **The Self-Reported Skill Trap:** Resumes list dozens of unverified keywords without objective benchmarking against actual industry role requirements.
- **Lack of Integrated Career Execution:** Learning curricula, portfolio building, interview practice, and opportunity readiness (LinkedIn, GitHub, outreach) live in separate silos.

**PathPilot AI bridges this divide** by uniting objective student profiling, grounded curriculum roadmaps, verifiable skill diagnostics, portfolio project execution, interview coaching, and opportunity readiness into one cohesive, production-grade application powered by Google Gemini AI with resilient deterministic fallbacks.

---

## 🌟 Core Product Capabilities

1. **Student Onboarding & Aptitude Profiling**
   - Captures degree level, field of study, available weekly study hours, target timeline (4, 8, 12, or 16 weeks), and student interests strictly separate from career choices.
   - Accepts initial self-reported skills across Beginner, Intermediate, and Advanced tiers.
   - Features **Fast Demo Evaluator Presets** (Profile A: AI & Math • 10h/wk; Profile B: Web & UI • 6h/wk) for instant one-click demonstration.

2. **Career Explorer & Career Path Simulator**
   - Curated competency matrix across 7 industry-standard tech tracks.
   - Delivers top-3 recommended career tracks synthesized by Google Gemini AI or the deterministic engine.
   - **Interactive Career Path Simulator:** Allows students to select up to 3 careers side by side to compare aligned strengths, missing skills, starter portfolio projects, weekly commitments, and official resources. Includes **✨ Compare with Gemini AI** for comparative strategic reasoning and a safe, confirmed **Set as Active Goal 🎯** action.

3. **Diagnostic Skill Assessment & Knowledge Verification**
   - Distinguishes self-reported claims from objectively tested knowledge.
   - Diagnostic technical challenges elevate baseline skills to **Verified Knowledge** status with transparent educational scoring.

4. **Actionable 4-Question Skill-Gap Experience**
   - Real-time comparison between student proficiency and target career benchmarks.
   - Categorizes gaps into **Critical Missing Fundamentals**, **Secondary Missing Capabilities**, and **Competitive Edge Differentiators**.
   - Every gap card explicitly answers 4 critical questions:
     1. *What is missing?* (Competency name, category, urgency, hours)
     2. *Why is it important?* (Real-world industry hiring rationale)
     3. *How to learn it?* (Direct link to corresponding roadmap milestone and official documentation)
     4. *How to demonstrate in project?* (Recommended portfolio project deliverable with link to Project Studio)
   - One-click **AI Closing Strategy** powered by Google Gemini for each specific skill deficit.

5. **Connected Student Journey & AI Career Sprint — Your Next 7 Days**
   - Scalable weekly progressive curricula adapted to 4-, 8-, 12-, or 16-week placement cycles (`✨ Adapt Roadmap with Gemini AI`).
   - **AI Career Sprint (Your Next 7 Days):** Integrated directly into the Dashboard, generating 4–7 concrete tasks across 7 daily cards powered by `career_sprint_generation`, strictly bounded by the student's weekly study hours, with completion/undo tracking, task details modal, weekly reflection, and career-scoped history.
   - Seamless cross-journey integration: Roadmap milestones and Sprint tasks link directly to deliverables in Project Studio.

6. **Career Prep Studio, Portfolio Evidence Tracker & 9-Pillar Opportunity Readiness**
   - Full-lifecycle placement suite covering **Project Studio** (with **Portfolio Evidence Tracker** for student-provided HTTP/HTTPS GitHub, Live Demo, and Documentation links plus descriptions), **Interview Practice** with STAR feedback, **Resume Builder**, **9-Pillar Opportunity Readiness Checklist**, and **Official Documentation**.

7. **Career Readiness Passport & PDF Export**
   - Structured tracking summary synthesizing student background, roadmap milestone completions, self-assessed interview attempts, diagnostic quiz checks, 9-pillar opportunity readiness, **Portfolio Evidence** (`Student-provided portfolio evidence`), and **AI Career Sprint** (`Student-tracked progress`).
   - One-click **Print / Save Passport PDF** via browser print stylesheet (`@media print`).

---

## 💼 All 5 Career Prep Studio Areas

Within the **Career Prep** module, students access five specialized preparation areas:

1. **Area 1: Project Studio**
   - 3 progressive, real-world portfolio projects per track: Starter, Intermediate, and Capstone.
   - Granular milestone checklists, GitHub README architecture guidelines, and Gemini AI project guidance.
2. **Area 2: Interview Practice**
   - 5 vetted conceptual and scenario-based interview questions per career track.
   - Interactive practice workspace with STAR-method answer evaluation powered by Google Gemini AI and self-assessment scoring (1–5 scale).
3. **Area 3: Resume Builder**
   - Role-tailored technical resume checklists ensuring ATS compliance and technical depth.
   - Gemini AI STAR bullet-point generator creating quantified, impact-driven resume bullets from student project milestones.
4. **Area 4: Opportunity Readiness Framework (9 Pillars)**
   - Systematic checklist across the 9 essential pillars of placement success:
     1. Resume & Credentials
     2. Portfolio & Live Demos
     3. GitHub & Code Quality
     4. Technical Fundamentals
     5. System Architecture
     6. Behavioral Readiness
     7. Technical Mock Interviews
     8. Company & Industry Research
     9. Application Pipeline & Tracking
5. **Area 5: Official Documentation Hub**
   - Curated high-signal official resources and documentation links per career track.

---

## 🧭 7 Supported Canonical Career Tracks

PathPilot AI features full end-to-end curriculum, project, interview, and skill-gap definitions for seven canonical tracks:

| Canonical Career ID | Track Title | Core Focus |
| :--- | :--- | :--- |
| `career-ai-ml` | **AI/ML Engineer** | Mathematics, PyTorch, Transformers, Model Deployment, MLOps |
| `career-data-science` | **Data Scientist** | Statistics, Python/R, Pandas, SQL, Hypothesis Testing, Dashboards |
| `career-fullstack` | **Full Stack Developer** | React, Node.js, REST/GraphQL APIs, Databases, Containerization |
| `career-frontend` | **Frontend Developer** | Modern JavaScript/TypeScript, React/Vue, Web Performance, A11y, CSS Architecture |
| `career-backend` | **Backend Developer** | Distributed Systems, Microservices, Relational & NoSQL DBs, Caching, Concurrency |
| `career-cybersecurity` | **Cybersecurity Analyst** | Threat Modeling, Network Security, SIEM, Incident Response, Cryptography, Pentesting |
| `career-cloud-devops` | **Cloud & DevOps Engineer** | Linux, Docker, Kubernetes, CI/CD Pipelines, Terraform, Cloud Architecture |

---

## 🤖 Genuine Google Gemini AI Integration

PathPilot AI integrates natively with Google Gemini using a resilient dual-endpoint architecture designed for enterprise reliability and absolute credential security.

### Supported Gemini Models & Protocols
- **Primary Protocol:** Google Gemini Interactions API (`https://generativelanguage.googleapis.com/v1beta/interactions`)
  - **Active Production Model:** `gemini-3-flash-preview` (responds in ~1.8s with HTTP 200)
  - Accepts string prompt input and extracts verified completed text from `steps[].content[].text`.
- **Runtime REST Fallback:** Google Gemini `generateContent` API (`https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`)
  - **Cascade:** `gemini-3-flash-preview` ➔ `gemini-3.1-flash-lite-preview` ➔ `gemini-3.8-flash` ➔ `gemini-flash-latest`
  - Authentication via `x-goog-api-key` header (never in URLs).
- **Offline Deterministic Fallback:**
  - If `GEMINI_API_KEY` is omitted or Google endpoints experience upstream outages, PathPilot automatically serves verified deterministic responses.
  - Truthful metadata labeling is enforced at all times:
    - Live Gemini response: `isLiveAI: true`, `mode: "gemini_live"`
    - Deterministic fallback: `isLiveAI: false`, `mode: "deterministic_fallback"`
    - **Fallback output is NEVER labeled as Gemini output.**

### Supported AI Actions
1. `career_recommendations` — Analyzes student profile to suggest up to 3 canonical tracks with strengths and next actions.
2. `personalized_roadmap` — Adapts milestones to student's weekly study hours and placement timeline.
3. `career_comparison` — Compares up to 3 canonical tracks side by side, evaluating strengths alignment, critical gaps, estimated duration, and comparative strategic verdict.
4. `career_sprint_generation` — Synthesizes a 7-day action plan (`4–7` tasks) strictly bounded by available weekly study hours and grounded in existing curriculum weeks, Project Studio IDs, and official resources.
5. `skill_gap_recommendation` — Delivers targeted learning plans to close specific skill deficits.
6. `career_explanation` — Provides architectural mentor rationale for career alignment.
7. `interview_feedback` — Evaluates practice answers using STAR principles against key concepts.
8. `project_guidance` — Provides lead architect tips, pitfalls, and documentation guidelines.
9. `resume_suggestions` — Generates quantified STAR-format resume bullet points from project achievements.

---

## 🏗️ System Architecture

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                      CLIENT LAYER (Browser)                             │
│  Semantic HTML5  •  Dark Navy CSS3 System  •  Vanilla ES Modules        │
│  Controllers: app.js, ai.js, storage.js, preview-engine.js              │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                     POST /api/ai-assist (JSON Payload)
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│               SERVERLESS API GATEWAY (Node.js / Netlify)                │
│  dev-server.mjs (Local)  •  netlify/functions/ai-assist.mjs (Cloud)     │
│  ├─ 50KB Payload Guard & JSON Validation                                │
│  ├─ 15-Second Bounded AbortController Timeout                           │
│  └─ Secret Shield: process.env.GEMINI_API_KEY (Server-Side Only)        │
└───────────────┬─────────────────────────────────────────┬───────────────┘
                │                                         │
        API Key Configured                        API Key Missing /
                │                                 Outage Fallback
                ▼                                         ▼
┌───────────────────────────────────────┐ ┌───────────────────────────────┐
│       GOOGLE GEMINI CLOUD API         │ │ DETERMINISTIC FALLBACK ENGINE │
│  Primary: v1beta/interactions         │ │  preview-engine.js            │
│  Model: gemini-3-flash-preview        │ │  career-prep-data.js          │
│  Fallback: v1beta/models/...          │ │  Truthful metadata:           │
│  Headers: x-goog-api-key              │ │  isLiveAI: false              │
│  Truthful metadata: isLiveAI: true    │ │  mode: deterministic_fallback │
└───────────────────────────────────────┘ └───────────────────────────────┘
```

---

## 🛠️ Technologies & Third-Party Services

- **Frontend:** Semantic HTML5, CSS3 Custom Properties (Dark Navy Theme), Vanilla JavaScript (ES2022 Modules). Zero UI framework bloat.
- **Backend / Serverless:** Node.js HTTP dev server (`dev-server.mjs`), Netlify Serverless Functions (`netlify/functions/ai-assist.mjs`, `netlify/functions/career-plan.mjs`).
- **AI Models:** Google Gemini 3 Flash (`gemini-3-flash-preview`) via Google Generative Language API.
- **Local Persistence:** Career-scoped `localStorage` engine with multi-track isolation.
- **Dependencies:** **Zero runtime npm dependencies** — fast startup, immune to dependency vulnerabilities.

---

## 💻 Local Installation Instructions

### Prerequisites
- **Node.js 20 or newer** (check with `node -v`).

### Steps
1. Open terminal in the workspace root or `PATHPILOT-AI`:
   ```bash
   cd PATHPILOT-AI
   ```
2. Start the local development server:
   ```bash
   npm start
   ```
3. Open the exact URL displayed in the terminal:
   ```text
   http://localhost:3000
   ```
   *(If port 3000 is occupied, the server automatically binds to port 3001 and prints the active URL).*

---

## 🔐 Secure Gemini API Configuration

PathPilot strictly shields API secrets. The API key is maintained exclusively server-side and is never exposed in client bundles, git history, or logs.

### Local Setup
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Edit `.env` and set your Google Gemini API key:
   ```env
   GEMINI_API_KEY=AIzaSyYourActualKeyHere
   ```
3. Restart the server (`npm start`). `dev-server.mjs` automatically loads `.env` into `process.env`.
4. Run the opt-in live test to verify connectivity:
   ```bash
   npm run test:live
   ```

> **Security Note:** `.env` is ignored by Git in `.gitignore`. Never commit API keys or private secrets.

### Netlify Cloud Deployment Setup
1. In Netlify Site Dashboard: **Site configuration → Environment variables**.
2. Add variable:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** `AIzaSy...` (your Gemini key)
   - **Scope:** Functions, Builds
3. Deploy the application. `netlify/functions/ai-assist.mjs` reads the key from `process.env`.

---

## 🧪 Automated Test Commands

Run the full automated test suite (62 specifications):
```bash
npm test
```

### Test Suite Structure
- **Part 1: 17 Core Data-Mapping & Canonical State Tests** — Verifies interest independence, career isolation, Not Sure state handling, and reload persistence.
- **Part 2: 20 Master Production Scenarios (A–T)** — Validates full student lifecycle across all 7 tracks, curriculum uniqueness across 112 weeks, and error contracts.
- **Part 3: 4 Phase 8 Career Prep & Opportunity Readiness Tests** — Validates 7-track projects, 35 interview questions, 9-pillar checklist, and readiness metric calculations.
- **Part 4: 6 Gemini AI Integration & Reasoning Tests** — Validates `career_recommendations`, `personalized_roadmap`, metadata truthfulness, payload guards, malformed response safety, and zero secret leakage.
- **Part 5: 3 Phase 3 Intelligent Experience & Simulator Tests** — Validates synthetic demo profile personalization disparity, multi-track Career Path Simulator contracts, and 4-question gap card project cross-links.
- **Part 6: 7 Portfolio Evidence Tracker Tests** — Validates adding/editing/deleting evidence, HTTP/HTTPS URL validation, dangerous scheme rejection, career/project isolation, milestone preservation, and Passport/Print inclusion.
- **Part 7: 5 AI Career Sprint Tests** — Validates `career_sprint_generation`, 7-day date windows, weekly-hour budget caps, grounded IDs, completion/undo without skill inflation, regeneration history, and Passport/mobile rules.
- **DOM Rendering & UI Event Integration Tests** (`test-dom-rendering.mjs`) — Simulates DOM interactions, XSS escaping, Portfolio Evidence, and Career Sprint rendering against a DOM shim.
- **API Contract Tests** (`test-api.mjs`) — Validates serverless API contracts, payload boundaries, and legacy aliases.

### Opt-In Live Provider Test
```bash
npm run test:live
```
- If `GEMINI_API_KEY` is not set: Exits cleanly with code 0 and logs an informational notice.
- If `GEMINI_API_KEY` is set: Executes live provider calls (`interview_feedback`, `career_recommendations`, `personalized_roadmap`, and `career_sprint_generation`) and validates genuine AI responses with zero key leakage.

---

## 🔗 Project Links

- **Demo Video:** *[Watch the PATHPILOT AI Demo (4:35)](https://drive.google.com/file/d/1fCAbCsqH90-xMCWtIfeqmxlX9rsK9tRx/view?usp=sharing)*
- **Live Website:** https://pathpilot-ai-2026.netlify.app/
- **GitHub:** https://github.com/dhruvion/pathpilot-ai

### Deployment Readiness
- **Local Development Server:** Verified running at `http://localhost:3000`.
- **Netlify Serverless Deployment:** Configuration included (`netlify.toml` and `netlify/functions/`).

---

## 🎬 3–5 Minute Demo Recording Plan

Follow this concise, high-impact recording script for the hackathon video submission:

| Time | Section | Screen Action | Narration / Key Talking Points |
| :--- | :--- | :--- | :--- |
| **0:00 – 0:30** | **Problem & Welcome** | Show Landing Page (`#view-landing`). | *"Welcome to PathPilot AI. Engineering students often face generic advice and fragmented preparation. PathPilot is a transparent, connected career companion that bridges academic knowledge with industry-ready engineering standards."* |
| **0:30 – 1:00** | **Onboarding & Fast Demo Presets** | Click **Build My Career Plan**. Point to **Fast Demo Evaluator Presets**. Click **🤖 Load Profile A (AI & Math • 10h/wk)**. | *"PathPilot includes one-click evaluator presets. Loading Profile A immediately calibrates recommendations, skill gaps, and milestone schedules without manual typing."* |
| **1:00 – 1:45** | **Career Discovery & Simulator** | Show Dashboard and navigate to **Career Explorer**. Scroll to **Career Path Simulator**. Select **AI/ML Engineer**, **Data Scientist**, and **Full Stack Developer**. Click **✨ Compare with Gemini AI**. | *"Inside Career Explorer, our new Career Path Simulator compares up to 3 tracks side by side on matching strengths, missing competencies, starter projects, and study duration. Gemini synthesizes strategic advice on which path to prioritize."* |
| **1:45 – 2:30** | **4-Question Gap Cards & Cross-Journey Jumps** | Navigate to **Skill Assessment**. Show 4 questions per gap card (What is missing? Why important? How to learn? How to demonstrate?). Click **📅 View in Roadmap (Week X)** or **🛠️ Build Project in Studio**. | *"Skill gaps answer 4 critical industry questions. Clicking View in Roadmap immediately jumps to the exact curriculum week; clicking Build Project jumps straight to the matching deliverable in Project Studio."* |
| **2:30 – 3:15** | **AI-Personalized Roadmap & Project Links** | Show Roadmap timeline. Click **✨ Adapt Roadmap with Gemini AI**. Check off Week 1 milestone. Click **🛠️ Build Milestone Portfolio Project in Studio →**. | *"Our milestone roadmap scales to the student's study hours. Each stage connects directly to portfolio deliverables in Project Studio, creating a seamless, closed-loop student journey."* |
| **3:15 – 4:00** | **Career Prep Studio** | Navigate to **Career Prep**. Tab through **Project Studio** (show Capstone), **Interview Practice** (type an answer, click AI feedback), and **Opportunity Readiness** (9 pillars). | *"Career Prep gives students an unfair advantage: 3 portfolio projects with README architecture guidelines, 5 interview questions evaluated using the STAR framework, and an actionable 9-pillar opportunity readiness checklist."* |
| **4:00 – 4:30** | **Career Readiness Passport** | Navigate to **Passport**. Show readiness metrics (Readiness Score, Milestones, Projects). Click **Print to PDF** to demonstrate export. | *"All progress aggregates into the Career Readiness Passport—a transparent summary of completed milestones, self-assessed interview practice, diagnostic quiz checks, and portfolio projects ready to export as a PDF or share via clipboard."* |
| **4:30 – 5:00** | **Conclusion & Technology** | Return to Dashboard or README. | *"PathPilot AI: Built with semantic vanilla web standards, zero runtime dependencies, Google Gemini 3 Flash, and comprehensive automated test coverage for the UnsaidTalks 2026 Hackathon."* |

---

## 📄 License & Attribution

Developed for the **UnsaidTalks Build Your Career AI Hackathon 2026**.  
Licensed under the [MIT License](LICENSE).
