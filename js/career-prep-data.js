/**
 * js/career-prep-data.js
 * PATHPILOT AI — Career Prep & Opportunity Readiness Knowledge Base
 * 
 * Comprehensive dataset supporting:
 * 1. Project Studio (3 progressive portfolio projects per track with milestone breakdowns)
 * 2. Interview Practice (Technical, Conceptual, Scenario, Problem-Solving, Behavioral questions)
 * 3. Resume & Portfolio Builder (Summaries, STAR bullet templates, GitHub checklist)
 * 4. Opportunity Readiness Checklist (Phased career preparation tasks)
 * 5. Learning Resources (Curated official docs & reputable learning guides with valid URLs)
 */

export const PREP_DATA = {
  "career-ai-ml": {
    displayName: "AI/ML Engineer",
    projects: [
      {
        id: "prep-aiml-1",
        title: "Semantic Search & Question-Answering API with Vector Embeddings",
        difficulty: "Beginner",
        skillsRequired: ["Python", "Sentence-Transformers", "ChromaDB / FAISS", "FastAPI"],
        description: "Build an end-to-end semantic search engine that ingests technical PDF documents, partitions them into semantic chunks, generates dense vector embeddings, and answers queries with citations.",
        learningObjectives: [
          "Understand dense vector embeddings versus lexical keyword search (BM25)",
          "Implement chunking strategies with sliding windows to preserve context",
          "Deploy an asynchronous FastAPI service with OpenAPI documentation",
          "Benchmark query latency and cosine similarity retrieval precision"
        ],
        milestones: [
          "Ingest and extract clean text from multi-page PDF documents",
          "Implement recursive text chunking (500 tokens with 50-token overlap)",
          "Generate embeddings using sentence-transformers (all-MiniLM-L6-v2) and index in vector database",
          "Construct FastAPI endpoint `/api/search` with top-k nearest neighbors",
          "Add Dockerfile and create README with curl/Postman usage examples"
        ],
        deliverable: "Containerized FastAPI microservice with interactive Swagger UI and indexed documentation dataset.",
        estimatedHours: 15,
        portfolioGuidance: "Highlight query latency benchmarks (<100ms) and explain your chunking trade-offs in your GitHub README with an architecture diagram."
      },
      {
        id: "prep-aiml-2",
        title: "Computer Vision Defect Detection Pipeline with Transfer Learning",
        difficulty: "Intermediate",
        skillsRequired: ["PyTorch", "Torchvision", "OpenCV", "Docker", "Albumentations"],
        description: "Fine-tune a lightweight convolutional architecture (ResNet-50 / EfficientNet) on an industrial surface defect dataset with data augmentation, early stopping, and ROC-AUC evaluation.",
        learningObjectives: [
          "Apply transfer learning with frozen backbone layers and fine-tuned heads",
          "Mitigate class imbalance using focal loss and targeted augmentations",
          "Generate Grad-CAM activation heatmaps to interpret model decisions",
          "Export model weights to ONNX format for optimized inference"
        ],
        milestones: [
          "Curate and clean defective vs non-defective image dataset with stratified splits",
          "Build PyTorch Dataset and DataLoader with Albumentations augmentation pipeline",
          "Train model with learning rate scheduling and checkpointing on validation loss",
          "Compute Confusion Matrix, Precision-Recall curve, and generate Grad-CAM visualizations",
          "Export trained model to ONNX runtime and measure inference speedup"
        ],
        deliverable: "Jupyter training experiment log, trained ONNX artifact, and interactive Streamlit inspection dashboard.",
        estimatedHours: 25,
        portfolioGuidance: "Include visual Grad-CAM heatmaps showing which pixels triggered classification decisions. Recruiters value interpretability."
      },
      {
        id: "prep-aiml-3",
        title: "Distributed LLM Agent with Tool Calling & Memory Store",
        difficulty: "Advanced",
        skillsRequired: ["Python", "LangChain / LlamaIndex", "Redis", "Docker Compose", "PostgreSQL"],
        description: "Architect an autonomous reasoning agent that breaks down multi-step user questions, calls external SQL and weather APIs, maintains conversational memory in Redis, and streams responses.",
        learningObjectives: [
          "Implement function-calling / tool-use orchestration protocols",
          "Design persistent multi-session agent memory buffers with Redis",
          "Enforce guardrails against prompt injection and runaway recursion loops",
          "Instrument distributed tracing and token cost monitoring"
        ],
        milestones: [
          "Define OpenAPI tool schemas and Python execution wrappers for tools",
          "Implement ReAct (Reason + Act) loop with max iteration boundaries",
          "Integrate Redis-backed sliding window conversational memory",
          "Add security sanitizer for user inputs and output validation schemas",
          "Docker Compose setup orchestrating API service, Redis cache, and mock tools"
        ],
        deliverable: "Multi-container agent workspace with automated integration tests, execution traces, and cost audit log.",
        estimatedHours: 35,
        portfolioGuidance: "Emphasize guardrail security and error-recovery mechanisms when tools return 500 errors or malformed payloads."
      }
    ],
    interviews: [
      {
        id: "qa-aiml-1",
        category: "Technical",
        difficulty: "Intermediate",
        topic: "Overfitting vs Underfitting & Regularization",
        question: "How do you systematically identify and resolve severe overfitting in a deep neural network when training loss keeps dropping but validation loss diverges?",
        keyConcepts: [
          "Validation loss divergence signals poor generalization to unseen distributions",
          "Data-centric remedies: Data augmentation, gathering more diverse samples",
          "Architectural remedies: Dropout layers, reducing model capacity / layer count",
          "Mathematical regularization: L1/L2 weight decay, Batch Normalization",
          "Training mechanics: Early stopping on validation loss plateau"
        ],
        explanation: "Overfitting occurs when a high-capacity model memorizes noise in the training set rather than learning generalized features. Diagnosing this involves monitoring training versus validation metrics epoch-by-epoch. Remediations should start with data augmentation and weight decay before architectural shrinkage.",
        suggestedAnswerStructure: [
          "1. Define the symptom (divergence between training and validation loss curves)",
          "2. Diagnostic verification (check for data leakage, label noise, batch composition)",
          "3. Layered interventions: Data strategies (augmentation) -> Training strategies (early stopping, LR scheduling) -> Model regularization (Dropout, L2 decay, BatchNorm)",
          "4. Validation verification metric (evaluating on a completely held-out test split)"
        ]
      },
      {
        id: "qa-aiml-2",
        category: "Conceptual",
        difficulty: "Beginner",
        topic: "Precision vs Recall Trade-offs",
        question: "In what real-world machine learning application is High Recall significantly more important than High Precision, and what metric balances the two?",
        keyConcepts: [
          "Recall = TP / (TP + FN); measures the proportion of actual positives successfully captured",
          "Precision = TP / (TP + FP); measures the accuracy of positive predictions",
          "High Recall is critical when the cost of a False Negative is catastrophic (e.g. cancer diagnosis, fraud detection)",
          "F-beta score (F1 when beta=1, F2 when recall is weighted twice as heavily as precision)",
          "PR-AUC (Precision-Recall Area Under Curve) for imbalanced datasets"
        ],
        explanation: "When missing a positive case (False Negative) carries immense danger, such as in early disease screening or credit card theft, high recall is prioritized. An additional secondary manual review can weed out False Positives, whereas an undetected False Negative is never reviewed.",
        suggestedAnswerStructure: [
          "1. Mathematical definitions of Precision and Recall",
          "2. Concrete real-world high-recall example (e.g., medical diagnostics)",
          "3. Cost asymmetry analysis (False Negative cost vs False Positive cost)",
          "4. Threshold tuning and composite metrics (F1 score, F2 score, PR-AUC)"
        ]
      },
      {
        id: "qa-aiml-3",
        category: "Scenario",
        difficulty: "Advanced",
        topic: "Production Model Drift & Monitoring",
        question: "Your image classification model has been deployed in production for 6 months, and business stakeholders report a 15% drop in conversion. How do you diagnose whether this is Data Drift, Concept Drift, or an infrastructure bug?",
        keyConcepts: [
          "Data Drift: Distribution of input features P(X) changes over time (covariate shift)",
          "Concept Drift: Relationship between features and target P(Y|X) changes",
          "Statistical tests: Population Stability Index (PSI), Kolmogorov-Smirnov test, Wasserstein distance",
          "Infrastructure checks: Image preprocessing changes, compression, aspect ratio distortion, library version mismatch",
          "Retraining pipelines: Shadow deployment, canary release, automated rollback triggers"
        ],
        explanation: "Begin by ruling out infrastructure anomalies (e.g., mobile client camera updates, unexpected image compression). Next, compare production feature distributions against training baseline using Kolmogorov-Smirnov or PSI. If inputs match but outputs degrade, concept drift is occurring.",
        suggestedAnswerStructure: [
          "1. Immediate triage: Isolate infrastructure/pipeline errors first (logging, preprocessing transforms)",
          "2. Data Drift investigation: Calculate statistical divergence (PSI, KS-test) on input distributions",
          "3. Concept Drift investigation: Review recent ground-truth sample annotations against model predictions",
          "4. Mitigation plan: Automated retraining with recent data, shadow testing, and canary rollout"
        ]
      },
      {
        id: "qa-aiml-4",
        category: "Problem-Solving",
        difficulty: "Intermediate",
        topic: "Vector Search Scaling",
        question: "How does Hierarchical Navigable Small World (HNSW) indexing compare to flat exact search for vector similarity, and what trade-off does it make?",
        keyConcepts: [
          "Flat exact search: O(N * D) brute-force cosine distance comparison; 100% recall but unscalable for N > 100k",
          "HNSW: Approximate Nearest Neighbor (ANN) graph with skip-list layers; logarithmic search complexity O(log N)",
          "Trade-off: Trades a tiny percentage of recall (e.g. 97-99% vs 100%) for 100x-1000x faster query latency",
          "Memory footprint: HNSW requires significant RAM to store graph connectivity edges",
          "Hyperparameters: M (connections per node) and efConstruction (construction search depth)"
        ],
        explanation: "Exact search requires computing distance against every single stored vector. HNSW builds a multi-layer graph where upper layers have sparse, long-distance edges and lower layers have dense, local edges. Querying hops quickly through upper layers before refining locally.",
        suggestedAnswerStructure: [
          "1. Contrast brute-force search with Approximate Nearest Neighbors",
          "2. HNSW graph architecture (multi-layer skip-list graph analogy)",
          "3. Time complexity vs Space complexity trade-off (RAM consumption)",
          "4. Production tuning parameters (M, efSearch, recall benchmarks)"
        ]
      },
      {
        id: "qa-aiml-5",
        category: "Behavioral",
        difficulty: "Beginner",
        topic: "Handling Model Underperformance",
        question: "Describe a time when your machine learning model or code failed to achieve the target performance benchmark. How did you diagnose the bottleneck and communicate the delay to stakeholders?",
        keyConcepts: [
          "STAR structure: Situation, Task, Action, Result",
          "Objective error analysis rather than defensive rationalization",
          "Transparent communication with realistic revised timelines",
          "Systematic root cause analysis: data hygiene, label quality, hyperparameter search",
          "Business-focused resolution"
        ],
        explanation: "Interviewers look for mature problem-solving when algorithms underperform. Strong answers demonstrate rigorous error analysis (e.g., inspecting the top 50 misclassified examples) rather than blind hyperparameter tweaking.",
        suggestedAnswerStructure: [
          "1. Situation: Project goal and initial target metric (e.g., needed 90% F1, reached only 78%)",
          "2. Task: My responsibility to find the root cause and advise the team",
          "3. Action: Manual error taxonomy, discovering label ambiguity, restructuring training splits",
          "4. Result: Communicated findings transparently, reached 92% F1 on clean validation, delivered on time"
        ]
      }
    ],
    resumeGuidance: {
      title: "AI/ML Engineer Resume Profile",
      summaryTemplate: "Results-driven Machine Learning Engineer with strong foundations in Python, PyTorch, and distributed vector systems. Proven track record building end-to-end inference APIs, fine-tuning deep learning models, and optimizing vector search pipelines with <100ms latency.",
      keyActionVerbs: ["Architected", "Engineered", "Fine-tuned", "Trained", "Containerized", "Benchmarked", "Deployed", "Optimized", "Instrumented"],
      bulletTemplates: [
        "Architected an end-to-end vector search API using FastAPI and ChromaDB, reducing semantic document retrieval latency from 450ms to 85ms across 50,000 documents.",
        "Fine-tuned a ResNet-50 computer vision pipeline with custom data augmentations, boosting defect classification F1-score from 74% to 91% on imbalanced industrial imagery.",
        "Implemented automated model evaluation and ONNX runtime export in Docker, cutting cloud compute costs by 35% while maintaining 99.4% inference precision."
      ]
    },
    resources: [
      {
        title: "PyTorch Official Tutorials & Documentation",
        provider: "PyTorch Foundation",
        type: "Official Documentation",
        url: "https://pytorch.org/tutorials/",
        isFree: true,
        description: "Comprehensive step-by-step guides covering tensors, autograd, neural networks, transfer learning, and model deployment."
      },
      {
        title: "FastAPI Documentation & Asynchronous Tutorial",
        provider: "FastAPI / Tiangolo",
        type: "Official Documentation",
        url: "https://fastapi.tiangolo.com/tutorial/",
        isFree: true,
        description: "Production guide for building high-performance asynchronous Python REST APIs with automatic OpenAPI generation."
      },
      {
        title: "Hugging Face Deep Learning & NLP Course",
        provider: "Hugging Face",
        type: "Interactive Guide",
        url: "https://huggingface.co/learn/nlp-course/chapter1/1",
        isFree: true,
        description: "Hands-on curriculum on tokenization, transformer architectures, transfer learning, and deploying language models."
      },
      {
        title: "Google Machine Learning Crash Course",
        provider: "Google Developers",
        type: "Interactive Course",
        url: "https://developers.google.com/machine-learning/crash-course",
        isFree: true,
        description: "Foundational machine learning concepts with interactive exercises, loss functions, gradient descent, and evaluation metrics."
      }
    ]
  },

  "career-data-science": {
    displayName: "Data Scientist",
    projects: [
      {
        id: "prep-ds-1",
        title: "Customer Churn Prediction & Revenue Risk Attribution",
        difficulty: "Beginner",
        skillsRequired: ["Python", "Pandas", "Scikit-Learn", "Matplotlib / Seaborn", "SQL"],
        description: "Perform exploratory data analysis on a multi-table telecommunications database, engineer usage and tenure features, train ensemble classifiers, and estimate revenue at risk.",
        learningObjectives: [
          "Extract and aggregate relational customer records with analytical SQL queries",
          "Detect multicollinearity using Variance Inflation Factor (VIF)",
          "Train Logistic Regression vs Random Forest classifiers with cross-validation",
          "Translate model predictions into commercial financial impact"
        ],
        milestones: [
          "Join customer demographics, billing history, and support tickets in SQLite/PostgreSQL",
          "Conduct EDA, identify missing data patterns, and visualize churn correlation heatmap",
          "Engineer tenure bins, billing spikes, and support escalation indicators",
          "Train models, evaluate ROC-AUC, and calculate optimal decision threshold",
          "Deliver executive markdown report highlighting high-risk customer segments"
        ],
        deliverable: "Reproducible Jupyter notebook, SQL feature extraction scripts, and 5-slide executive briefing summary.",
        estimatedHours: 15,
        portfolioGuidance: "Always emphasize business value: specify how many dollars or accounts your model preserves at the chosen operating threshold."
      },
      {
        id: "prep-ds-2",
        title: "A/B Testing Experimentation Platform with Bayesian & Frequentist Inference",
        difficulty: "Intermediate",
        skillsRequired: ["Python", "SciPy", "Statsmodels", "Streamlit", "NumPy"],
        description: "Build an interactive experimentation dashboard that calculates sample sizes for statistical power, evaluates two-sample hypothesis tests (t-test & chi-square), and visualizes posterior beta distributions.",
        learningObjectives: [
          "Compute minimum detectable effect (MDE) and sample sizes to avoid underpowered tests",
          "Evaluate p-values, Type I / Type II error rates, and confidence intervals",
          "Model conversion rates with Beta-Binomial conjugate priors",
          "Detect sample ratio mismatch (SRM) before interpreting experiment results"
        ],
        milestones: [
          "Develop sample size calculator supporting varying alpha, statistical power (1-beta), and baseline rates",
          "Implement frequentist hypothesis tests with assumption verification (normality, variance homogeneity)",
          "Implement Bayesian analysis sampling posterior distributions and computing probability to beat control",
          "Build interactive Streamlit web interface for marketing/product team simulation",
          "Write documentation explaining how to avoid p-hacking and premature stopping"
        ],
        deliverable: "Streamlit experimentation app and technical methodology paper detailing sample ratio mismatch detection.",
        estimatedHours: 25,
        portfolioGuidance: "Recruiters love rigorous A/B testing knowledge because product teams run experiments constantly. Highlight statistical pitfalls you guarded against."
      },
      {
        id: "prep-ds-3",
        title: "Multi-Store Retail Demand Forecasting with Temporal Cross-Validation",
        difficulty: "Advanced",
        skillsRequired: ["Python", "Prophet / LightGBM", "Statsmodels", "Time-Series Analysis"],
        description: "Forecast weekly SKU-level sales across 45 retail stores incorporating promotional calendars, holiday lags, seasonality, and regional economic indicators using temporal walk-forward splits.",
        learningObjectives: [
          "Handle non-stationarity, seasonal decomposition, and autoregressive lag features",
          "Prevent temporal data leakage using rolling window cross-validation",
          "Benchmark LightGBM gradient boosted trees against classical ARIMA/SARIMAX",
          "Evaluate Mean Absolute Percentage Error (MAPE) and Weighted Root Mean Squared Error (WMAE)"
        ],
        milestones: [
          "Clean historical sales series, impute missing store weeks, and analyze seasonal decomposition",
          "Engineer rolling moving averages, exponential smoothing, and holiday lead/lag flags",
          "Establish expanding-window walk-forward validation split scheme",
          "Train baseline ARIMA model and fine-tune LightGBM regressor with hyperopt",
          "Generate residual diagnostics and deliver inventory replenishment recommendation report"
        ],
        deliverable: "Production time-series pipeline with automated walk-forward backtesting and inventory ordering suggestions.",
        estimatedHours: 35,
        portfolioGuidance: "Show clear graphs comparing historical ground truth with your forecast confidence intervals. Explain why temporal splits prevent lookahead bias."
      }
    ],
    interviews: [
      {
        id: "qa-ds-1",
        category: "Conceptual",
        difficulty: "Beginner",
        topic: "Central Limit Theorem & P-Values",
        question: "Explain the Central Limit Theorem in plain English, and clarify the common misconception about what a p-value actually represents.",
        keyConcepts: [
          "CLT: As sample size increases, the sampling distribution of the sample mean approaches a normal distribution, regardless of the population distribution shape",
          "Requires independent and identically distributed (i.i.d.) observations with finite variance",
          "Misconception: A p-value is NOT the probability that the null hypothesis is true",
          "Definition: The p-value is the probability of observing results as extreme as or more extreme than the observed data, assuming the null hypothesis is strictly true",
          "A small p-value (<0.05) indicates the observed data would be rare under the null hypothesis"
        ],
        explanation: "The Central Limit Theorem provides the foundation for hypothesis testing by allowing normal-distribution math even when underlying populations are skewed. Misinterpreting p-values as 'the odds of being wrong' is a frequent mistake that interviewers test for.",
        suggestedAnswerStructure: [
          "1. State the Central Limit Theorem clearly with its core condition (sample size, i.i.d.)",
          "2. Explain why CLT matters in practice (allows t-tests and z-tests on non-normal real-world data)",
          "3. State the formal definition of a p-value precisely",
          "4. Contrast with the common misconception and explain the difference"
        ]
      },
      {
        id: "qa-ds-2",
        category: "Technical",
        difficulty: "Intermediate",
        topic: "Feature Engineering & Multicollinearity",
        question: "How do you detect multicollinearity among independent variables in a regression model, why is it problematic, and how do you remediate it?",
        keyConcepts: [
          "Multicollinearity: High correlation among two or more predictor variables",
          "Problem: Inflates coefficient standard errors, makes coefficients unstable and uninterpretable",
          "Detection: Correlation matrix inspection, Variance Inflation Factor (VIF > 5-10 indicates high collinearity)",
          "Remediation: Drop redundant features, combine features into composites (ratios / differences)",
          "Dimensionality reduction: Principal Component Analysis (PCA) or Ridge / Lasso regularization"
        ],
        explanation: "While multicollinearity does not necessarily hurt overall model prediction accuracy on unseen data, it severely degrades interpretability. When two features provide redundant information, the regression algorithm cannot isolate each feature's individual contribution.",
        suggestedAnswerStructure: [
          "1. Define multicollinearity and explain why it destabilizes regression coefficients",
          "2. Diagnostic tools: Correlation heatmaps and Variance Inflation Factor (VIF)",
          "3. Explain the formula for VIF: 1 / (1 - R_i^2)",
          "4. Practical remediation: Feature dropping, ratio engineering, L2 Ridge regularization, or PCA"
        ]
      },
      {
        id: "qa-ds-3",
        category: "Scenario",
        difficulty: "Advanced",
        topic: "A/B Test Novelty Effect & Sample Ratio Mismatch",
        question: "An A/B test for an e-commerce checkout redesign shows a 14% lift in conversion during week 1, but by week 4 the lift drops to 1.5%. Additionally, traffic allocation was intended to be 50/50 but actual logs show 54% variant and 46% control. What happened?",
        keyConcepts: [
          "Novelty Effect: Existing users interact more with a new UI simply because it looks different, but this excitement fades",
          "Sample Ratio Mismatch (SRM): Chi-square goodness-of-fit test reveals that the randomizer or telemetry dropped control users",
          "Invalid experiment: An SRM invalidates all statistical significance conclusions until fixed",
          "Root causes of SRM: Browser caching, bot filtering discrepancies, redirection latency errors",
          "Action: Halt the experiment, debug routing logs, test specifically on new versus returning users"
        ],
        explanation: "Two major experimental phenomena are occurring simultaneously: the initial spike was driven by the Novelty Effect among returning users. Worse, the 54/46 split is a textbook Sample Ratio Mismatch (SRM), meaning user assignment was systematically biased, rendering the experiment invalid.",
        suggestedAnswerStructure: [
          "1. Diagnose the traffic imbalance as Sample Ratio Mismatch (SRM) with a Chi-square check",
          "2. Explain why SRM invalidates test results (selection bias, broken randomization)",
          "3. Diagnose the decay in conversion as the Novelty Effect (users exploring new buttons)",
          "4. Immediate next steps: Invalidate test, investigate logging/caching bug, re-run with segmenting new vs returning users"
        ]
      },
      {
        id: "qa-ds-4",
        category: "Problem-Solving",
        difficulty: "Intermediate",
        topic: "SQL Aggregation & Window Functions",
        question: "Write or explain the SQL query structure to identify the top 3 spending customers within each country over the past 90 days from an orders table.",
        keyConcepts: [
          "Window functions: `DENSE_RANK() OVER (PARTITION BY country ORDER BY total_spend DESC)`",
          "Common Table Expression (CTE) or subquery to filter on the ranked rank column",
          "WHERE clause filtering on order date: `order_date >= CURRENT_DATE - INTERVAL '90 days'`",
          "GROUP BY customer_id, country with SUM(order_amount)",
          "DENSE_RANK vs RANK: Handles ties without skipping subsequent rank numbers"
        ],
        explanation: "Aggregating customer spend requires grouping by customer and country, followed by partitioning over country with a window ranking function. Filtering on rank must occur in an outer query or CTE because window functions evaluate after WHERE/HAVING clauses.",
        suggestedAnswerStructure: [
          "1. Step 1: Filter orders within the 90-day window",
          "2. Step 2: Group by customer and country to compute total sum of purchases",
          "3. Step 3: Apply `DENSE_RANK() OVER (PARTITION BY country ORDER BY total_spent DESC)`",
          "4. Step 4: Wrap in a CTE and select `WHERE rank <= 3`"
        ]
      },
      {
        id: "qa-ds-5",
        category: "Behavioral",
        difficulty: "Beginner",
        topic: "Communicating Insights to Non-Technical Leaders",
        question: "How do you explain a complex model recommendation (like a gradient-boosted pricing model) to a VP of Sales who distrusts 'black box' machine learning?",
        keyConcepts: [
          "Translate model parameters into business drivers, risks, and financial impacts",
          "Use feature importance plots and SHAP dependency plots rather than mathematical formulas",
          "Acknowledge the stakeholder's domain expertise and validate model outputs against their intuition",
          "Propose a controlled pilot test rather than an overnight full rollout",
          "Emphasize transparency, fallback guardrails, and human-in-the-loop overrides"
        ],
        explanation: "Non-technical executives distrust algorithms when they feel out of control or when the model cannot explain 'why'. Effective data scientists use SHAP value waterfalls to explain individual decisions in plain business language and offer gradual pilot rollouts.",
        suggestedAnswerStructure: [
          "1. Empathy: Understand the executive's underlying concern (risk, revenue loss, client dissatisfaction)",
          "2. Demystify the model: Use intuitive visual analogies and SHAP waterfall plots for specific accounts",
          "3. Benchmark against existing rules: Compare model suggestions to their current manual spreadsheets",
          "4. Lower the stakes: Propose a 5% pilot with manual veto power to build trust gradually"
        ]
      }
    ],
    resumeGuidance: {
      title: "Data Scientist Resume Profile",
      summaryTemplate: "Analytical Data Scientist with deep expertise in Python, SQL, statistical modeling, and experimental design (A/B testing). Proven track record extracting actionable commercial insights from multi-million row datasets and building high-precision predictive classifiers that preserve customer revenue.",
      keyActionVerbs: ["Analyzed", "Modeled", "Engineered", "Synthesized", "Formulated", "Hypothesized", "Quantified", "Extracted", "Automated"],
      bulletTemplates: [
        "Constructed an automated customer churn prediction pipeline using SQL and LightGBM, achieving 0.88 ROC-AUC and identifying $420K in high-risk recurring revenue.",
        "Designed and executed an A/B experimentation platform in Python, establishing sample size power calculations that reduced test cycle times by 3 weeks.",
        "Engineered 35+ behavioral and transactional features from 2M+ records in PostgreSQL, improving demand forecasting MAPE from 22% to 11.4%."
      ]
    },
    resources: [
      {
        title: "Pandas Documentation & 10 Minutes to Pandas",
        provider: "Pandas Development Team",
        type: "Official Documentation",
        url: "https://pandas.pydata.org/docs/user_guide/10min.html",
        isFree: true,
        description: "Official introductory and reference manual for high-performance data manipulation and DataFrame indexing in Python."
      },
      {
        title: "Scikit-Learn Machine Learning in Python",
        provider: "Scikit-Learn Community",
        type: "Official Documentation",
        url: "https://scikit-learn.org/stable/user_guide.html",
        isFree: true,
        description: "Exhaustive user guide covering classification, regression, clustering, preprocessing, and model evaluation metrics."
      },
      {
        title: "PostgreSQL Tutorial & Analytical Window Functions",
        provider: "PostgreSQL Tutorial",
        type: "Interactive Guide",
        url: "https://www.postgresqltutorial.com/postgresql-window-function/",
        isFree: true,
        description: "Clear guides and interactive SQL examples for window functions, common table expressions, and complex analytical grouping."
      },
      {
        title: "Penn State Eberly College of Science Stat 500",
        provider: "Penn State University",
        type: "Academic Course Notes",
        url: "https://online.stat.psu.edu/stat500/",
        isFree: true,
        description: "Rigorous, open-access academic notes on applied statistics, hypothesis testing, ANOVA, and regression diagnostics."
      }
    ]
  },

  "career-fullstack": {
    displayName: "Full Stack Developer",
    projects: [
      {
        id: "prep-fs-1",
        title: "Multi-Tenant Team Workspace with Real-Time Collaboration & Role-Based Access Control",
        difficulty: "Beginner",
        skillsRequired: ["React", "Node.js", "Express", "PostgreSQL", "Socket.IO"],
        description: "Build an agile workspace application featuring JWT authentication, project boards, drag-and-drop task reordering, and live bi-directional updates via WebSockets.",
        learningObjectives: [
          "Implement secure token-based authentication with HTTP-only refresh cookies",
          "Design normalized relational schemas for organizations, users, and task boards",
          "Manage optimistic UI updates and live state synchronization across browser tabs",
          "Enforce role-based access control (Admin, Member, Viewer) on API endpoints"
        ],
        milestones: [
          "Setup PostgreSQL database with foreign keys, cascading deletes, and Knex/Prisma migrations",
          "Build Express authentication routes with bcrypt password hashing and JWT validation",
          "Construct responsive React Kanban interface with drag-and-drop support",
          "Integrate Socket.IO server to broadcast task position changes to active workspace rooms",
          "Implement automated API integration tests with Jest and Supertest"
        ],
        deliverable: "Live deployed full-stack web application with seeded demo accounts and automated CI test suite.",
        estimatedHours: 20,
        portfolioGuidance: "Include a link to a live deployed demo and provide two pre-filled login credentials (Admin and Viewer) in your GitHub README."
      },
      {
        id: "prep-fs-2",
        title: "High-Throughput E-Commerce Platform with Stripe Checkout & Idempotency",
        difficulty: "Intermediate",
        skillsRequired: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Stripe API"],
        description: "Architect a modern digital marketplace with server-rendered product catalogs, atomic inventory reservations in Redis, and asynchronous webhook handling for payment reconciliation.",
        learningObjectives: [
          "Prevent inventory race conditions using atomic Redis decrement operations",
          "Implement resilient Stripe webhook listeners with signature verification and idempotency keys",
          "Leverage Server-Side Rendering (SSR) for SEO-optimized product catalogs",
          "Instrument structured request logging and database connection pooling"
        ],
        milestones: [
          "Configure Next.js project with TypeScript, Tailwind CSS, and Server Components",
          "Model relational product inventory, carts, orders, and payment audit logs",
          "Implement Redis-backed temporary cart reservations with TTL expiration",
          "Integrate Stripe Checkout session creation and handle `checkout.session.completed` webhooks",
          "Write idempotency middleware preventing duplicate order charges on network retries"
        ],
        deliverable: "Production-grade Next.js application with live Stripe sandbox integration and Docker Compose environment.",
        estimatedHours: 30,
        portfolioGuidance: "Demonstrate how your application handles edge cases: duplicate webhook retries, expired cart holds, and payment failures."
      },
      {
        id: "prep-fs-3",
        title: "Event-Driven Distributed Microservices Architecture with Message Queue",
        difficulty: "Advanced",
        skillsRequired: ["Node.js", "TypeScript", "RabbitMQ / Kafka", "Docker", "MongoDB", "PostgreSQL"],
        description: "Split a monolithic application into isolated auth, ordering, and notification services communicating via asynchronous AMQP message queues with eventual consistency and dead-letter queues.",
        learningObjectives: [
          "Implement publisher/subscriber messaging patterns with RabbitMQ topic exchanges",
          "Design idempotent consumer workers with exponential backoff retry mechanisms",
          "Handle eventual consistency between heterogeneous databases (PostgreSQL + MongoDB)",
          "Orchestrate multi-service development with Docker Compose and API gateway routing"
        ],
        milestones: [
          "Define OpenAPI specifications for decoupled Order and Notification services",
          "Implement RabbitMQ message publisher with durable queues and acknowledgments",
          "Build email/SMS consumer worker with dead-letter queue (DLQ) for poisoned messages",
          "Implement health check endpoints and centralized Docker logging",
          "Write end-to-end integration tests validating cross-service asynchronous workflows"
        ],
        deliverable: "Multi-service microservices repo with docker-compose.yml, architecture diagrams, and chaos test runner.",
        estimatedHours: 40,
        portfolioGuidance: "Create an architecture sequence diagram showing message flows between services. Hiring managers value distributed system design maturity."
      }
    ],
    interviews: [
      {
        id: "qa-fs-1",
        category: "Technical",
        difficulty: "Intermediate",
        topic: "REST vs GraphQL & Data Overfetching",
        question: "Compare REST and GraphQL architectures. What technical problem led to GraphQL's creation, and what challenges does GraphQL introduce on the backend?",
        keyConcepts: [
          "Overfetching: Client receives unnecessary fields in fixed REST response payloads",
          "Underfetching: Client must make multiple chained roundtrips to fetch related resources (N+1 HTTP calls)",
          "GraphQL allows the client to specify exact query fields in a single POST request",
          "Backend challenges: N+1 database queries require DataLoader batching, complex caching (cannot rely on HTTP GET caching)",
          "Security challenges: Arbitrary nested queries can cause Denial of Service (query complexity depth limits required)"
        ],
        explanation: "Facebook developed GraphQL to solve mobile network constraints where overfetching wasted cellular bandwidth and underfetching caused sluggish user experiences. However, GraphQL shifts complexity to the server, requiring query cost analysis and batching.",
        suggestedAnswerStructure: [
          "1. Core problem: Overfetching and underfetching in traditional REST endpoints",
          "2. How GraphQL resolves it (client-specified query payloads and unified endpoint)",
          "3. Backend challenges: The N+1 database problem and DataLoader solution",
          "4. Caching and security trade-offs (HTTP caching vs client-side normalized cache; query depth limits)"
        ]
      },
      {
        id: "qa-fs-2",
        category: "Conceptual",
        difficulty: "Beginner",
        topic: "JWT vs Stateful Sessions",
        question: "When should you choose JSON Web Tokens (JWT) over traditional stateful server sessions stored in Redis, and what are the security trade-offs?",
        keyConcepts: [
          "Stateful sessions: Server stores session ID in Redis/DB; easy instant revocation, but requires server memory lookup",
          "JWT: Stateless, cryptographically signed payload; server validates signature without database lookup, but cannot be easily revoked before expiration",
          "Security best practice: Short-lived access tokens (15 mins) paired with stateful refresh tokens stored in HTTP-only, SameSite cookies",
          "Local storage vulnerability: Storing JWTs in localStorage exposes them to Cross-Site Scripting (XSS)",
          "Token revocation strategies: Blacklisting in Redis defeats pure statelessness"
        ],
        explanation: "JWTs excel in decoupled, distributed microservice architectures where services independently verify signatures using a public key without querying a centralized session database. However, instant token revocation is notoriously difficult without reintroducing state.",
        suggestedAnswerStructure: [
          "1. Compare architectural mechanics: Stateful session IDs vs Self-contained signed JWTs",
          "2. Scalability advantages of JWTs in distributed microservices",
          "3. The revocation dilemma: Why invalidating a leaked JWT is difficult",
          "4. Production hybrid approach: Short-lived JWT access token + secure HTTP-only refresh token"
        ]
      },
      {
        id: "qa-fs-3",
        category: "Scenario",
        difficulty: "Advanced",
        topic: "Database Concurrency & Race Conditions",
        question: "Two users click 'Buy Now' on the last remaining item in stock at the exact same millisecond. Describe how a race condition occurs at the database layer and two distinct ways to prevent overselling.",
        keyConcepts: [
          "Race condition: Concurrent read-modify-write transactions read quantity=1 and both write quantity=0, resulting in two sales",
          "Pessimistic Locking: `SELECT quantity FROM inventory WHERE id = 1 FOR UPDATE;` locks the row until transaction commit",
          "Optimistic Locking: Version column `UPDATE inventory SET quantity = 0, version = version + 1 WHERE id = 1 AND version = 5;`",
          "Atomic operations: `UPDATE inventory SET quantity = quantity - 1 WHERE id = 1 AND quantity > 0;` (check affected rows count)",
          "In-memory Redis atomic locks or Lua scripts before touching database"
        ],
        explanation: "Without database-level synchronization, two concurrent transactions read the balance before either commits. Pessimistic locking blocks concurrent transactions, while optimistic locking verifies version markers. Atomic conditional updates are often the simplest high-performance solution.",
        suggestedAnswerStructure: [
          "1. Explain the race condition execution trace (Thread A and Thread B read 1 simultaneously)",
          "2. Solution 1: Atomic conditional update (`WHERE quantity > 0` and checking affected rows)",
          "3. Solution 2: Pessimistic locking (`FOR UPDATE`) and its throughput trade-offs",
          "4. Solution 3: Optimistic concurrency control with version tags or Redis distributed locks"
        ]
      },
      {
        id: "qa-fs-4",
        category: "Problem-Solving",
        difficulty: "Intermediate",
        topic: "Optimistic UI Updates",
        question: "How do you implement Optimistic UI updates on the frontend for a social 'Like' button, and how should your application recover if the backend network request fails?",
        keyConcepts: [
          "Optimistic UI: Immediately updates the DOM state before the server response returns for snappy user feel",
          "State management: Store previous state snapshot prior to applying speculative change",
          "Success path: Keep speculative state or sync with server ID",
          "Failure rollback: Catch network error, revert state to snapshot, and display user-friendly toast notification",
          "Idempotency: Ensure duplicate clicks do not produce multiple likes"
        ],
        explanation: "Users perceive applications as significantly faster when UI state updates synchronously. The critical engineering requirement is storing the pre-mutation state so that if the HTTP promise rejects, the component rolls back seamlessly without corrupted counts.",
        suggestedAnswerStructure: [
          "1. Concept definition: Speculative state update vs waiting on network spinner",
          "2. Step-by-step React implementation: Snapshot previous state -> Optimistically toggle boolean and increment count -> Dispatch async API call",
          "3. Rollback mechanism: In `.catch()`, restore snapshot state and trigger toast warning",
          "4. Debouncing and rapid-click prevention"
        ]
      },
      {
        id: "qa-fs-5",
        category: "Behavioral",
        difficulty: "Beginner",
        topic: "Managing Technical Debt vs Delivery Deadlines",
        question: "Tell me about a situation where you had to balance shipping a critical feature quickly against writing clean, fully tested code. How did you make the compromise?",
        keyConcepts: [
          "STAR structure: Situation, Task, Action, Result",
          "Pragmatic engineering mindset rather than dogmatic perfectionism",
          "Documenting technical debt explicitly in tickets for scheduled refactoring",
          "Non-negotiable core invariants (data integrity, security, authentication) vs secondary polish",
          "Delivery accountability"
        ],
        explanation: "Startups and engineering teams constantly trade speed for perfect architecture. Strong candidates demonstrate that they distinguish dangerous shortcuts (e.g., skipping input validation or database constraints) from acceptable shortcuts (e.g., deferring automated visual regression tests).",
        suggestedAnswerStructure: [
          "1. Situation: Urgent release deadline for a client or hackathon demonstration",
          "2. Task: Needed to ship complete checkout flow within 48 hours",
          "3. Action: Identified non-negotiable core (atomic payments, error logs) versus deferrable items (modular UI refactoring); logged tech-debt issues",
          "4. Result: Shipped on time with zero data corruption; completed scheduled refactoring in the following sprint"
        ]
      }
    ],
    resumeGuidance: {
      title: "Full Stack Developer Resume Profile",
      summaryTemplate: "Full Stack Software Engineer proficient in React, TypeScript, Node.js, and PostgreSQL. Experienced in designing resilient relational schemas, building real-time WebSocket applications, and implementing secure role-based access control with robust automated test coverage.",
      keyActionVerbs: ["Architected", "Engineered", "Implemented", "Refactored", "Integrated", "Containerized", "Streamlined", "Optimized", "Tested"],
      bulletTemplates: [
        "Engineered a real-time collaborative workspace with React, Express, and Socket.IO, cutting board synchronization latency to under 50ms across concurrent sessions.",
        "Designed and migrated normalized PostgreSQL database schemas with Prisma, implementing atomic transactions that eliminated inventory race conditions.",
        "Built responsive client interface with Next.js and Tailwind CSS, achieving 98+ Google Lighthouse accessibility and performance ratings."
      ]
    },
    resources: [
      {
        title: "MDN Web Docs — Web Developer Guide",
        provider: "Mozilla Developer Network",
        type: "Official Documentation",
        url: "https://developer.mozilla.org/en-US/docs/Learn",
        isFree: true,
        description: "The gold standard reference for HTML5, CSS3, modern JavaScript standards, Web APIs, and browser accessibility."
      },
      {
        title: "React Official Documentation (react.dev)",
        provider: "Meta / React Team",
        type: "Official Documentation",
        url: "https://react.dev/learn",
        isFree: true,
        description: "Modern documentation covering hooks, component lifecycle, state management, and server components."
      },
      {
        title: "Node.js Official Documentation & API Reference",
        provider: "Node.js Foundation",
        type: "Official Documentation",
        url: "https://nodejs.org/en/docs",
        isFree: true,
        description: "Complete API manual for Node.js runtime, asynchronous event loop, streams, buffers, and HTTP modules."
      },
      {
        title: "Prisma ORM & PostgreSQL Data Modeling Guide",
        provider: "Prisma",
        type: "Interactive Guide",
        url: "https://www.prisma.io/docs/getting-started",
        isFree: true,
        description: "Modern relational database modeling, type-safe queries, connection pooling, and migration workflows."
      }
    ]
  },

  "career-frontend": {
    displayName: "Frontend Developer",
    projects: [
      {
        id: "prep-fe-1",
        title: "Accessible Design System Component Library with Storybook & WCAG AAA Compliance",
        difficulty: "Beginner",
        skillsRequired: ["React", "TypeScript", "Tailwind CSS", "Storybook", "ARIA"],
        description: "Construct a reusable, accessible UI component library (Modals, Dropdowns, Tooltips, Tabs) with strict keyboard navigation, ARIA attributes, and Storybook documentation.",
        learningObjectives: [
          "Master WAI-ARIA authoring practices for interactive modal dialogs and dropdown menus",
          "Implement keyboard focus traps and focus-restoration mechanisms",
          "Automate accessibility testing using axe-core and Storybook test-runner",
          "Package and publish TypeScript definitions with zero bundle bloat"
        ],
        milestones: [
          "Configure Vite + React + TypeScript with Storybook documentation environment",
          "Build Dialog/Modal component with focus trapping, Escape key closing, and `aria-modal` attributes",
          "Build Combobox/Select component with arrow-key navigation and `aria-activedescendant`",
          "Implement automated axe accessibility audit checks across all component stories",
          "Write documentation detailing color contrast ratios and keyboard interaction matrices"
        ],
        deliverable: "Published Storybook static showcase and npm-ready TypeScript component package.",
        estimatedHours: 15,
        portfolioGuidance: "Recruiters and senior frontend leads love accessible design systems because accessibility is legally mandated and demonstrates deep DOM mastery."
      },
      {
        id: "prep-fe-2",
        title: "High-Performance Analytics Dashboard with Virtualized Tables & Web Workers",
        difficulty: "Intermediate",
        skillsRequired: ["React", "TypeScript", "TanStack Virtual", "Web Workers", "Chart.js / Recharts"],
        description: "Render and filter 100,000 real-time financial data points smoothly at 60 FPS by offloading sorting and calculations to background Web Workers and virtualizing DOM elements.",
        learningObjectives: [
          "Eliminate browser main-thread jank by executing CPU-heavy sorting in Web Workers",
          "Implement DOM virtualization rendering only visible rows within the viewport scroll window",
          "Profile rendering bottlenecks using Chrome DevTools Performance profiler",
          "Build responsive charting components with theme switching (dark/light mode)"
        ],
        milestones: [
          "Generate synthetic 100K-row dataset and measure baseline DOM freezing in standard tables",
          "Integrate TanStack Virtual to render only the visible 20-30 DOM rows during rapid scrolling",
          "Offload multi-column filtering and regex queries to a dedicated Web Worker via `postMessage`",
          "Add interactive aggregated time-series charts using Recharts with synchronized tooltips",
          "Measure and record 60 FPS performance profiles and Core Web Vitals in README"
        ],
        deliverable: "Blazing fast analytics web app with live benchmark metrics comparing virtualized vs unvirtualized render times.",
        estimatedHours: 25,
        portfolioGuidance: "Include a GIF or side-by-side performance video in your GitHub repo showing zero frame drops while scrolling through 100,000 rows."
      },
      {
        id: "prep-fe-3",
        title: "Offline-First Progressive Web App (PWA) with Background Sync & IndexedDB",
        difficulty: "Advanced",
        skillsRequired: ["TypeScript", "Service Workers", "Workbox", "IndexedDB", "Web Manifest"],
        description: "Build an offline-capable task and note management PWA with Service Worker caching strategies, local IndexedDB persistence, and background sync reconciliation on network reconnect.",
        learningObjectives: [
          "Configure Service Worker cache strategies: Stale-While-Revalidate vs Cache-First",
          "Persist complex document models and binary attachments locally using IndexedDB (idb)",
          "Queue offline mutations and trigger background synchronization upon reconnect",
          "Achieve a 100/100 PWA score on Google Lighthouse audits"
        ],
        milestones: [
          "Implement web app manifest with responsive adaptive icons and installability prompts",
          "Write Service Worker caching app shell, static fonts, and API responses",
          "Create transactional IndexedDB storage layer with search indexing",
          "Implement offline mutation outbox queue that replays HTTP requests on `online` event",
          "Add conflict resolution dialog when remote and local edits clash"
        ],
        deliverable: "Installable Progressive Web App with verified offline operation in airplane mode and 100% Lighthouse audit.",
        estimatedHours: 35,
        portfolioGuidance: "Record a screen video demonstrating the app working seamlessly with DevTools Network tab throttled to 'Offline'."
      }
    ],
    interviews: [
      {
        id: "qa-fe-1",
        category: "Technical",
        difficulty: "Intermediate",
        topic: "Event Loop, Microtasks & Rendering Pipeline",
        question: "Explain how modern browsers execute JavaScript tasks, microtasks (Promises), and requestAnimationFrame callbacks relative to the DOM render pipeline.",
        keyConcepts: [
          "Call Stack executes synchronous JavaScript execution frames to completion",
          "Macrotask queue (Task queue): `setTimeout`, `setInterval`, I/O, UI events",
          "Microtask queue: `Promise.then`, `queueMicrotask`, `MutationObserver`",
          "Priority: All microtasks are completely drained immediately after the current stack empties, BEFORE any macrotask",
          "`requestAnimationFrame` runs immediately before browser styling, layout calculation, and pixel painting"
        ],
        explanation: "After synchronous code finishes, the runtime executes every queued microtask. If microtasks schedule more microtasks, they continue draining until the queue is empty. Only then does the browser consider rendering or taking the next macrotask.",
        suggestedAnswerStructure: [
          "1. Outline the main actors: Call stack, Macrotask queue, Microtask queue, Render pipeline",
          "2. Step-by-step lifecycle: Synchronous stack -> Drain ALL microtasks -> RAF callbacks -> Layout/Paint -> Next macrotask",
          "3. Common pitfall: Infinite microtask loop starving the render pipeline (freezing the page)",
          "4. Practical implication: Why `requestAnimationFrame` is ideal for visual animation updates"
        ]
      },
      {
        id: "qa-fe-2",
        category: "Conceptual",
        difficulty: "Beginner",
        topic: "CSS Specificity & Stacking Context",
        question: "How is CSS specificity calculated, and what causes an element with `z-index: 9999` to appear underneath an element with `z-index: 1`?",
        keyConcepts: [
          "Specificity triad: (Inline styles = 1,0,0,0) -> (IDs = 0,1,0,0) -> (Classes, attributes, pseudo-classes = 0,0,1,0) -> (Elements, pseudo-elements = 0,0,0,1)",
          "`!important` overrides normal specificity cascades",
          "Stacking Context: Elements are grouped into independent 3D rendering contexts",
          "Causes of new stacking context: `opacity < 1`, `transform`, `filter`, `will-change`, `position: relative/absolute` with z-index",
          "z-index only has meaning within the same parent stacking context; a child in a lower parent context cannot out-stack a higher parent context"
        ],
        explanation: "z-index is not a global browser-wide hierarchy. If an element's ancestor creates a stacking context with z-index: 1, all of its descendants are trapped inside that context. Even with z-index: 9999, it cannot appear above a sibling container whose context is z-index: 2.",
        suggestedAnswerStructure: [
          "1. Specificity formula breakdown (Inline -> ID -> Class -> Tag)",
          "2. Introduce the Stacking Context concept (tree analogy)",
          "3. Triggers that generate a new stacking context (transforms, opacity, filters)",
          "4. Resolution: Inspect DOM parent hierarchy and move the element or hoist the stacking context"
        ]
      },
      {
        id: "qa-fe-3",
        category: "Scenario",
        difficulty: "Advanced",
        topic: "Core Web Vitals & Cumulative Layout Shift (CLS)",
        question: "A news website suffers from poor Core Web Vitals with a CLS (Cumulative Layout Shift) score of 0.45. What are the three most common causes of layout shift and how do you remediate them?",
        keyConcepts: [
          "CLS measures visual stability; target benchmark is <= 0.1",
          "Cause 1: Images and videos without explicit `width` and `height` aspect ratio dimensions",
          "Cause 2: Dynamic ad banners or third-party widgets injecting into the DOM without reserved placeholder boxes",
          "Cause 3: Web fonts causing Flash of Invisible Text (FOIT) or Flash of Unstyled Text (FOUT)",
          "Remediations: `aspect-ratio` CSS property, `font-display: swap` with size-adjusted fallback fonts, min-height reservation containers"
        ],
        explanation: "Layout shift happens when visible DOM elements move unexpectedly as asynchronous resources load. Giving images explicit dimensions allows the browser to compute aspect ratio boxes before download completes. Reserving ad container heights prevents sudden jumping.",
        suggestedAnswerStructure: [
          "1. Define CLS and target threshold (0.1 threshold according to Google guidelines)",
          "2. Cause 1 & Fix: Image dimension omission -> Use CSS `aspect-ratio` or width/height attributes",
          "3. Cause 2 & Fix: Dynamic ads/embeds -> Reserve slot dimensions with `min-height` skeleton loaders",
          "4. Cause 3 & Fix: Web font swapping -> Use `font-display: optional` or `@font-face` metric overrides"
        ]
      },
      {
        id: "qa-fe-4",
        category: "Problem-Solving",
        difficulty: "Intermediate",
        topic: "React Re-render Optimization",
        question: "A React component re-renders sluggishly whenever a search input updates. How do you distinguish between legitimate re-renders and unnecessary re-renders using React Profiler, and how do you optimize it?",
        keyConcepts: [
          "React Profiler in DevTools highlights component render duration and 'Why did this render?' reasons",
          "Unnecessary re-renders: Children re-rendering because parent created new object/function references",
          "Remediations: `useCallback` for event handler stability, `useMemo` for heavy calculations",
          "`React.memo` wraps child components to skip re-rendering if props are shallowly equal",
          "State Colocation: Move rapid search input state down into a dedicated child component instead of root parent"
        ],
        explanation: "Avoid blindly wrapping everything in useMemo/useCallback. First measure with React Profiler to identify which component takes milliseconds to render. Often, pushing state down to the leaf node (state colocation) eliminates parent-level render cascades entirely.",
        suggestedAnswerStructure: [
          "1. Profiling first: Enable 'Record why each component rendered' in React DevTools",
          "2. Architectural fix: State colocation (move input state down to where it is needed)",
          "3. Component memoization: `React.memo` on expensive children combined with `useCallback` on handlers",
          "4. Debouncing/Throttling: Use `useDeferredValue` (React 18) or debounced change handlers"
        ]
      },
      {
        id: "qa-fe-5",
        category: "Behavioral",
        difficulty: "Beginner",
        topic: "Cross-Functional Collaboration with Product Designers",
        question: "Describe an experience where a Figma design mockup contained an interaction or layout that was technically impractical or severely harmful to web performance. How did you negotiate an alternative with the designer?",
        keyConcepts: [
          "STAR structure: Situation, Task, Action, Result",
          "Constructive partnership rather than antagonistic rejection ('No, we can't build that')",
          "Demonstrate the problem with empirical evidence (e.g., prototype showing 15 FPS drop)",
          "Propose 2-3 viable alternatives that preserve the designer's intent while honoring technical constraints",
          "Shared dedication to user experience"
        ],
        explanation: "Designers value frontend engineers who care about UX and visual polish. Instead of saying 'CSS cannot do that', strong engineers build a quick interactive prototype showing the performance hit and recommend a CSS-native alternative that achieves the same aesthetic goal.",
        suggestedAnswerStructure: [
          "1. Situation: Designer provided complex backdrop blur filters and heavy nested animations for mobile",
          "2. Task: Needed to maintain the polished feel without melting mobile battery life",
          "3. Action: Created a sandbox demo demonstrating the frame drop on mid-tier Android; suggested pre-rendered CSS gradients and GPU-accelerated transforms",
          "4. Result: Designer loved the 60 FPS prototype; shipped ahead of schedule with zero performance regressions"
        ]
      }
    ],
    resumeGuidance: {
      title: "Frontend Developer Resume Profile",
      summaryTemplate: "User-focused Frontend Engineer specializing in React, TypeScript, modern CSS architectures, and WCAG accessibility standards. Proven track record building high-performance web applications, reducing bundle sizes, and achieving 95+ Core Web Vitals performance scores.",
      keyActionVerbs: ["Developed", "Engineered", "Optimized", "Refactored", "Architected", "Virtualizes", "Standardized", "Styled", "Profiled"],
      bulletTemplates: [
        "Architected an accessible component library with React and TypeScript, achieving 100% WCAG AAA compliance and reducing UI defect tickets by 40%.",
        "Optimized client-side rendering with virtualized lists and Web Workers, rendering 100,000 data rows at a continuous 60 FPS with zero main-thread jank.",
        "Engineered an offline-first Progressive Web App with Service Worker caching and IndexedDB, boosting mobile engagement by 28% in low-bandwidth regions."
      ]
    },
    resources: [
      {
        title: "web.dev — Core Web Vitals & Web Performance",
        provider: "Google Chrome Team",
        type: "Official Documentation",
        url: "https://web.dev/learn",
        isFree: true,
        description: "Official guides on Largest Contentful Paint (LCP), Cumulative Layout Shift (CLS), and Interaction to Next Paint (INP)."
      },
      {
        title: "W3C WAI-ARIA Authoring Practices Guide (APG)",
        provider: "W3C Web Accessibility Initiative",
        type: "Official Specification",
        url: "https://www.w3.org/WAI/ARIA/apg/",
        isFree: true,
        description: "Authoritative design patterns, keyboard interactions, and ARIA roles for modals, tabs, accordions, and comboboxes."
      },
      {
        title: "TypeScript Official Handbook for Web Developers",
        provider: "Microsoft",
        type: "Official Documentation",
        url: "https://www.typescriptlang.org/docs/handbook/intro.html",
        isFree: true,
        description: "Comprehensive guide to TypeScript types, interfaces, generics, utility types, and strict compiler configurations."
      },
      {
        title: "Tailwind CSS Documentation & Utility-First Workflow",
        provider: "Tailwind Labs",
        type: "Official Documentation",
        url: "https://tailwindcss.com/docs",
        isFree: true,
        description: "Exhaustive reference for utility classes, responsive breakpoints, flexbox/grid layouts, and custom design tokens."
      }
    ]
  },

  "career-backend": {
    displayName: "Backend Developer",
    projects: [
      {
        id: "prep-be-1",
        title: "High-Throughput URL Shortener & Analytics Service with Redis Caching",
        difficulty: "Beginner",
        skillsRequired: ["Go / Node.js", "PostgreSQL", "Redis", "Docker", "REST API"],
        description: "Build an ultra-fast URL shortening service capable of handling 5,000 requests/second with Base62 encoding, Redis caching for hot redirects, and asynchronous click analytics logging.",
        learningObjectives: [
          "Design unique ID generation algorithms (Base62 + MurmurHash vs Snowflake)",
          "Implement Cache-Aside pattern with Redis for sub-5ms redirect latency",
          "Aggregate click telemetry asynchronously without blocking user redirection",
          "Write load testing scripts using k6 or Autocannon"
        ],
        milestones: [
          "Design PostgreSQL schema with unique short code indexes and analytics counters",
          "Implement Base62 encoding service with collision handling",
          "Add Redis cache layer returning HTTP 302 redirects with cache-aside invalidation",
          "Implement asynchronous event queue logging user agent, IP, and timestamp",
          "Run k6 load test simulating 1,000 concurrent virtual users and verify zero database lockups"
        ],
        deliverable: "Containerized backend API with benchmark report proving >3,000 req/sec throughput at p99 < 15ms.",
        estimatedHours: 15,
        portfolioGuidance: "Include k6 latency percentiles (p50, p95, p99) and CPU utilization charts in your GitHub README. Performance numbers stand out immediately."
      },
      {
        id: "prep-be-2",
        title: "Distributed Rate Limiter & API Gateway with Token Bucket Algorithm",
        difficulty: "Intermediate",
        skillsRequired: ["Python / Go", "Redis", "Lua Scripting", "Docker", "HTTP Middleware"],
        description: "Develop an API gateway reverse-proxy middleware that enforces tiered per-IP and per-API-key rate limits using atomic Redis Lua scripts implementing the Token Bucket algorithm.",
        learningObjectives: [
          "Implement Token Bucket and Sliding Window Log rate limiting algorithms",
          "Write atomic Lua scripts executed directly within Redis to eliminate race conditions",
          "Set standard HTTP rate limiting headers (`X-RateLimit-Remaining`, `Retry-After`)",
          "Support multiple tiered subscription limits (Free, Pro, Enterprise)"
        ],
        milestones: [
          "Construct reverse proxy forwarding requests to downstream HTTP services",
          "Write atomic Redis Lua script calculating token refill rates based on elapsed epoch milliseconds",
          "Return HTTP 429 Too Many Requests with accurate Retry-After headers when quota is exhausted",
          "Implement API key authentication middleware querying cached tenant permission sets",
          "Run concurrent unit tests verifying that parallel requests cannot bypass the burst ceiling"
        ],
        deliverable: "Deployable gateway middleware package with automated concurrency test suite and k6 stress benchmarks.",
        estimatedHours: 25,
        portfolioGuidance: "Explain why standard non-Lua Redis calls suffer from race conditions under high concurrency and how your atomic Lua script solved it."
      },
      {
        id: "prep-be-3",
        title: "Financial Ledger & Payment Reconciliation Engine with Double-Entry Bookkeeping",
        difficulty: "Advanced",
        skillsRequired: ["PostgreSQL", "Node.js / Go", "ACID Transactions", "Docker", "Idempotency"],
        description: "Engineer an immutable double-entry accounting ledger system where debits and credits must always balance to zero, with pessimistic row locking and tamper-evident audit trails.",
        learningObjectives: [
          "Enforce accounting invariants: Every transaction consists of balanced debit and credit entries",
          "Utilize PostgreSQL transaction isolation levels (SERIALIZABLE) and pessimistic locking",
          "Implement distributed idempotency keys guaranteeing zero duplicate balance deductions",
          "Construct audit hashing verifying that historic ledger rows have not been modified"
        ],
        milestones: [
          "Design relational ledger schemas: Accounts, Journals, Ledger Entries with check constraints",
          "Implement transactional transfer endpoint ensuring sum of debits == sum of credits",
          "Add idempotency key table storing hash of request payloads to prevent double-charging",
          "Simulate concurrent transfers between identical accounts and verify balance consistency",
          "Write automated reconciliation verification job that audits all account balances daily"
        ],
        deliverable: "Bank-grade ledger API with zero-discrepancy mathematical proofs and automated chaos tests.",
        estimatedHours: 35,
        portfolioGuidance: "Highlight how you prevent floating-point rounding errors (using integer cents/micro-units) and handle database deadlocks."
      }
    ],
    interviews: [
      {
        id: "qa-be-1",
        category: "Technical",
        difficulty: "Intermediate",
        topic: "Database Indexing & B-Trees",
        question: "How does a B-Tree database index accelerate SELECT queries, when does an index hurt performance, and why is `SELECT * WHERE age = 25` unable to use an index on `(name, age)`?",
        keyConcepts: [
          "B-Tree index maintains sorted key pointers allowing logarithmic O(log N) binary search lookup",
          "Composite index Leftmost Prefix rule: An index on `(name, age)` is sorted by `name` first, then `age`",
          "Searching for `age` without specifying `name` cannot utilize the primary sort order of the B-Tree, requiring a full index or table scan",
          "Drawbacks: Indexes consume disk space and slow down INSERT, UPDATE, and DELETE operations due to index page splits",
          "Selectivity: Low-cardinality columns (e.g. boolean gender) make poor indexes compared to high-cardinality UUIDs or emails"
        ],
        explanation: "Think of a composite index on (name, age) like a phone book sorted by Last Name then First Name. If you only know someone's first name, having the phone book sorted by last name does not help you skip pages.",
        suggestedAnswerStructure: [
          "1. B-Tree mechanics: Balanced tree structure enabling O(log N) tree traversal to leaf pages",
          "2. The Leftmost Prefix Rule: Explain why skipping the first column in a composite index invalidates binary search",
          "3. The write penalty: Explain why indexes add write amplification on INSERT/UPDATE/DELETE",
          "4. Low cardinality vs high cardinality index effectiveness"
        ]
      },
      {
        id: "qa-be-2",
        category: "Conceptual",
        difficulty: "Beginner",
        topic: "TCP 3-Way Handshake & Connection Pooling",
        question: "Explain the TCP 3-Way Handshake. Why is establishing a new database connection for every incoming HTTP request an anti-pattern, and how do connection pools solve it?",
        keyConcepts: [
          "Handshake: SYN -> SYN-ACK -> ACK establishes sequence numbers and window sizes across the network",
          "Cost of connection: 3 network packets + TLS handshake (1-2 additional roundtrips) + backend process allocation",
          "Anti-pattern: Spinning up connections per request causes latency spikes and exhausts database connection limits (`max_connections`)",
          "Connection Pool: Keeps a warm set of established database connections open in memory",
          "Pool parameters: Minimum idle connections, maximum active connections, connection checkout timeout"
        ],
        explanation: "Creating a connection requires multiple roundtrips and allocates memory buffers in both the client and database server. Connection pools borrow an already-open connection, execute the query, and return it to the pool, reducing connection overhead from 50ms to <1ms.",
        suggestedAnswerStructure: [
          "1. Detail the TCP 3-Way Handshake steps (SYN, SYN-ACK, ACK)",
          "2. Add the TLS negotiation overhead if encrypted",
          "3. The bottleneck: Server socket limits and memory pressure when establishing 1,000 conn/sec",
          "4. Connection pool architecture: Borrow, execute, release lifecycle and configuration guidelines"
        ]
      },
      {
        id: "qa-be-3",
        category: "Scenario",
        difficulty: "Advanced",
        topic: "Cache Invalidation & Thundering Herd Problem",
        question: "Your Redis cache holds a trending homepage leaderboard with a 5-minute TTL. At minute 5:00:00 the key expires, and 10,000 concurrent user requests immediately hit your backend, causing the database to crash. What is this phenomenon called and how do you prevent it?",
        keyConcepts: [
          "Thundering Herd Problem (Cache Stampede): When a popular cached key expires, thousands of concurrent threads all miss the cache simultaneously and bombard the database",
          "Solution 1: Mutex Lock (Probabilistic early expiration / single-flight pattern): Only the first worker acquires a lock to query the DB and refresh cache; others wait or receive stale data",
          "Solution 2: Background Cron Refresh (Cache Warming): Re-generate the key asynchronously before expiration",
          "Solution 3: Soft TTL with stale-while-revalidate: Serve slightly stale cache while one thread refreshes in background",
          "Solution 4: Jittered TTLs: Add random variance to expiration times to avoid synchronized mass expirations"
        ],
        explanation: "When a hot key expires under load, every incoming request sees a cache miss and attempts to run the expensive database query. Implementing a single-flight mutex lock ensures only one query reaches the database while remaining clients await the fresh cache entry.",
        suggestedAnswerStructure: [
          "1. Identify the phenomenon: Cache Stampede / Thundering Herd",
          "2. Explain why it crashes databases (thousands of expensive queries execute in parallel)",
          "3. Solution 1: Mutex locking (Singleflight pattern in Go or Redis distributed lock)",
          "4. Solution 2: Stale-While-Revalidate with background asynchronous warming"
        ]
      },
      {
        id: "qa-be-4",
        category: "Problem-Solving",
        difficulty: "Intermediate",
        topic: "API Idempotency Implementation",
        question: "How do you design an API endpoint `POST /api/payments/charge` so that if a mobile client disconnects mid-request and retries 3 times, the customer's credit card is only charged once?",
        keyConcepts: [
          "Idempotency: An operation produces the exact same outcome whether executed once or multiple times",
          "Client provides unique `Idempotency-Key` header (UUIDv4) with each payment attempt",
          "Server checks database/Redis for existing idempotency key before processing charge",
          "State management: Key is saved with status `PROCESSING`. Concurrent duplicate requests are rejected or wait",
          "When payment succeeds, store response payload alongside key; subsequent identical requests return the cached response immediately"
        ],
        explanation: "Network timeouts often happen after the server has processed the charge but before the response reaches the mobile phone. By including an Idempotency-Key, the server detects that the retry belongs to the same intent and returns the saved result without executing a second charge.",
        suggestedAnswerStructure: [
          "1. Define the network failure mode (client timeout after server-side charge completion)",
          "2. The Idempotency-Key protocol: Client generates UUID for the transaction",
          "3. Server execution lifecycle: Insert key with `status = PENDING` (using atomic constraint) -> Call payment gateway -> Update key with `status = SUCCESS` and store response JSON",
          "4. Replay behavior: If key exists with SUCCESS, return saved response immediately"
        ]
      },
      {
        id: "qa-be-5",
        category: "Behavioral",
        difficulty: "Beginner",
        topic: "Production Outage Post-Mortem & Ownership",
        question: "Describe a production outage or critical software bug you introduced. How did you remediate the issue, communicate with users, and prevent recurrence?",
        keyConcepts: [
          "STAR structure: Situation, Task, Action, Result",
          "Blameless post-mortem culture focused on system resilience rather than finger-pointing",
          "Immediate priority: Mitigate user impact (rollback or disable feature flag) before deep debugging",
          "Root cause analysis: Why did automated tests fail to catch this?",
          "Preventive improvements: Better integration tests, canary deployments, automated alert thresholds"
        ],
        explanation: "Every experienced engineer has caused an outage. Interviewers want to see honesty, rapid emergency triage, and a commitment to systemic prevention (e.g. adding automated migration checks so human error cannot repeat the failure).",
        suggestedAnswerStructure: [
          "1. Situation: Shipped database migration that locked a critical table under peak traffic",
          "2. Task: Needed to restore system availability within minutes",
          "3. Action: Executed immediate rollback, notified customer support with status page updates, diagnosed the table lock",
          "4. Result: Wrote blameless post-mortem, integrated zero-downtime migration linter into CI/CD"
        ]
      }
    ],
    resumeGuidance: {
      title: "Backend Developer Resume Profile",
      summaryTemplate: "Performance-oriented Backend Engineer with expertise in Go, Node.js, PostgreSQL, and distributed caching systems. Experienced in designing high-throughput REST APIs, architecting ACID-compliant transaction ledgers, and optimizing database query performance under heavy concurrent load.",
      keyActionVerbs: ["Engineered", "Architected", "Optimized", "Scaled", "Benchmarked", "Containerized", "Refactored", "Secured", "Instrumented"],
      bulletTemplates: [
        "Engineered an asynchronous URL redirection and analytics service with Go and Redis, sustaining 4,500 req/sec at p99 latency under 12ms.",
        "Architected an immutable double-entry financial ledger in PostgreSQL with strict row-level locking, ensuring zero accounting discrepancies across 50,000+ daily transactions.",
        "Implemented distributed rate-limiting gateway using Redis Lua scripts, protecting microservice backends from abusive traffic spikes and DDoS attempts."
      ]
    },
    resources: [
      {
        title: "PostgreSQL Official Documentation",
        provider: "PostgreSQL Global Development Group",
        type: "Official Documentation",
        url: "https://www.postgresql.org/docs/current/",
        isFree: true,
        description: "Authoritative reference for relational database design, transactions, locking strategies, B-tree indexes, and query planning."
      },
      {
        title: "Redis Official Documentation & Data Types",
        provider: "Redis Ltd.",
        type: "Official Documentation",
        url: "https://redis.io/docs/",
        isFree: true,
        description: "Comprehensive guide to in-memory data structures, caching patterns, pub/sub, Lua scripting, and persistence."
      },
      {
        title: "The Go Programming Language Tour & Documentation",
        provider: "Google / Go Authors",
        type: "Interactive Guide",
        url: "https://go.dev/tour/",
        isFree: true,
        description: "Interactive browser walkthrough of Go concurrency (goroutines and channels), interfaces, memory pointers, and packages."
      },
      {
        title: "Docker Official Get Started Tutorial",
        provider: "Docker Inc.",
        type: "Official Documentation",
        url: "https://docs.docker.com/get-started/",
        isFree: true,
        description: "Container fundamentals, multi-stage Dockerfiles, image caching, container networking, and Docker Compose orchestration."
      }
    ]
  },

  "career-cybersecurity": {
    displayName: "Cybersecurity Analyst",
    projects: [
      {
        id: "prep-sec-1",
        title: "Automated Web Application Vulnerability & Header Scanner CLI",
        difficulty: "Beginner",
        skillsRequired: ["Python", "HTTP Protocols", "OWASP Top 10", "Security Automation"],
        description: "Develop a defensive Python command-line security auditing tool that inspects web servers for missing security headers (HSTS, CSP, X-Frame-Options), exposed `.git` directories, and outdated TLS ciphers.",
        learningObjectives: [
          "Understand HTTP security response headers and their browser defense mechanisms",
          "Automate non-intrusive security posture assessments using Python `requests` and `socket`",
          "Generate structured vulnerability reports formatted in Markdown and JSON",
          "Categorize findings against CVSS (Common Vulnerability Scoring System) severity levels"
        ],
        milestones: [
          "Build CLI argument parser accepting target URLs and concurrency parameters",
          "Implement security header verification checks (CSP, HSTS, X-Content-Type-Options, Permissions-Policy)",
          "Inspect TLS certificate validity dates, cipher strength, and SSL protocol versions",
          "Scan for common accidentally exposed sensitive files (`.git/HEAD`, `.env`, `wp-config.php.bak`)",
          "Export professional executive audit report with clear mitigation recommendations"
        ],
        deliverable: "Tested Python CLI tool with modular audit plugins and sample executive vulnerability assessment report.",
        estimatedHours: 15,
        portfolioGuidance: "Include an example PDF/Markdown executive report generated by your scanner in your repository. Security managers look for professional communication."
      },
      {
        id: "prep-sec-2",
        title: "Intrusion Detection Lab & Automated SIEM Alert Rule Implementation",
        difficulty: "Intermediate",
        skillsRequired: ["Linux", "Snort / Suricata", "Elasticsearch / Splunk", "Wireshark", "Syslog"],
        description: "Configure an isolated virtual network lab, deploy an open-source Intrusion Detection System (Snort/Suricata), simulate brute-force SSH and SQL injection attacks, and author SIEM detection rules.",
        learningObjectives: [
          "Analyze network packet captures (.pcap) using Wireshark and tcpdump",
          "Author custom Snort/Suricata signature detection rules for protocol anomalies",
          "Ingest and normalize system authentication logs into a centralized SIEM",
          "Implement correlation rules that alert on brute-force login thresholds"
        ],
        milestones: [
          "Deploy virtual machine topology with isolated victim server and monitoring sensor",
          "Configure Suricata IDS and verify packet capture capture on promiscuous network interface",
          "Simulate hydra SSH password spraying and nikto vulnerability scanning against target",
          "Author custom Suricata rules detecting specific SQL injection patterns (`UNION SELECT`)",
          "Build Kibana/Splunk dashboard tracking alert severity and attacker IP geolocation"
        ],
        deliverable: "Complete lab documentation with custom Snort/Suricata rules, sample .pcap captures, and incident detection dashboard.",
        estimatedHours: 25,
        portfolioGuidance: "Write an Incident Response Report detailing step-by-step how you investigated an alert from initial packet capture to firewall IP ban."
      },
      {
        id: "prep-sec-3",
        title: "Zero-Trust Identity & Access Management (IAM) Audit & Threat Model",
        difficulty: "Advanced",
        skillsRequired: ["IAM Policies", "OAuth2 / OIDC", "Threat Modeling (STRIDE)", "Python", "Cloud Security"],
        description: "Perform a comprehensive security architecture review and threat model on a cloud microservices infrastructure, auditing least-privilege IAM policies, token validation flaws, and data encryption.",
        learningObjectives: [
          "Conduct systematic threat modeling using the Microsoft STRIDE methodology",
          "Audit cloud IAM role permissions to identify privilege escalation paths",
          "Verify OAuth2 Proof Key for Code Exchange (PKCE) implementation against token interception",
          "Design defense-in-depth zero-trust network segmentation and mutual TLS (mTLS) policies"
        ],
        milestones: [
          "Create architecture data-flow diagram (DFD) identifying trust boundaries and external inputs",
          "Execute STRIDE threat analysis documenting Spoofing, Tampering, and Information Disclosure vectors",
          "Write Python automated script that audits AWS/GCP IAM policies for wildcard (`*`) admin permissions",
          "Define mutual TLS (mTLS) certificate rotation guidelines and network segmentation rules",
          "Produce Enterprise Threat Modeling & Remediation Manifesto for engineering leadership"
        ],
        deliverable: "Exhaustive Threat Model specification document with data-flow diagrams, STRIDE risk matrix, and IAM audit script.",
        estimatedHours: 35,
        portfolioGuidance: "Hiring managers look for analytical rigor. A detailed STRIDE threat model demonstrates that you understand software architecture, not just automated scanning."
      }
    ],
    interviews: [
      {
        id: "qa-sec-1",
        category: "Technical",
        difficulty: "Intermediate",
        topic: "Cross-Site Scripting (XSS) vs CSRF",
        question: "Explain the fundamental difference between Cross-Site Scripting (XSS) and Cross-Site Request Forgery (CSRF). What modern browser mechanisms defend against each?",
        keyConcepts: [
          "XSS: Attacker injects malicious JavaScript that executes in victim's browser context (steals session tokens, manipulates DOM)",
          "CSRF: Attacker tricks authenticated victim's browser into executing an unauthorized HTTP action against a vulnerable site",
          "XSS Defense: Context-aware HTML escaping, Content Security Policy (CSP), storing auth tokens in HTTP-only cookies",
          "CSRF Defense: Anti-CSRF synchronization tokens, `SameSite=Strict/Lax` cookie attribute, checking Origin/Referer headers",
          "Relationship: If an attacker has XSS on your domain, they can bypass CSRF defenses because they control script execution"
        ],
        explanation: "In XSS, the attacker runs code inside your site's origin, giving them access to everything the user can see or do. In CSRF, the attacker cannot read the response, but borrows the user's ambient credentials (cookies) to execute unwanted state-changing transactions.",
        suggestedAnswerStructure: [
          "1. Clear distinction: XSS executes unauthorized script; CSRF executes unauthorized actions",
          "2. XSS taxonomy: Stored, Reflected, DOM-based",
          "3. Defenses against XSS: Output encoding + Content Security Policy (CSP)",
          "4. Defenses against CSRF: SameSite cookie attributes + Anti-CSRF tokens",
          "5. Critical insight: XSS defeats CSRF protections because the attacker has script execution"
        ]
      },
      {
        id: "qa-sec-2",
        category: "Conceptual",
        difficulty: "Beginner",
        topic: "Asymmetric vs Symmetric Encryption",
        question: "Compare Symmetric and Asymmetric encryption. How do they collaborate during a modern HTTPS (TLS) connection?",
        keyConcepts: [
          "Symmetric encryption (AES-256): Same key used to encrypt and decrypt; extremely fast and computationally efficient",
          "Asymmetric encryption (RSA / ECC): Key pair (public key encrypts, private key decrypts); slower computational overhead",
          "The Key Exchange problem: Symmetric keys cannot be safely sent in plain text over the internet",
          "TLS Hybrid collaboration: Asymmetric encryption (ECDHE) securely negotiates a shared symmetric session key",
          "Data phase: Bulk web traffic is encrypted using the negotiated symmetric key for maximum throughput"
        ],
        explanation: "Asymmetric encryption solves the secure key-sharing problem, while symmetric encryption solves the speed problem. Modern HTTPS combines them: asymmetric cryptography authenticates the server and negotiates a session key, then symmetric AES encrypts the ongoing data stream.",
        suggestedAnswerStructure: [
          "1. Define Symmetric encryption (single shared secret; fast; key distribution challenge)",
          "2. Define Asymmetric encryption (public/private keypair; identity verification; slower)",
          "3. Explain the TLS handshake collaboration: Asymmetric key exchange negotiates a session secret",
          "4. Explain the session data phase: High-speed symmetric encryption protects the bulk traffic"
        ]
      },
      {
        id: "qa-sec-3",
        category: "Scenario",
        difficulty: "Advanced",
        topic: "Ransomware Containment & Incident Response",
        question: "At 2:00 AM, an alert triggers indicating that an employee workstation is attempting to rapidly encrypt files on a corporate network share. What are your immediate first 3 actions as an incident responder?",
        keyConcepts: [
          "Containment first: Isolate the infected endpoint from the network immediately (disable network interface / pull ethernet cable) DO NOT power off",
          "Preserve volatile memory: Powering off destroys RAM where encryption keys and active malware process injection reside",
          "Revoke credentials: Revoke the compromised employee's Active Directory / SSO session tokens and rotate passwords",
          "Identify blast radius: Inspect network share audit logs to identify which file shares were touched and isolate shared storage volumes",
          "Eradication & Recovery: Restore affected network shares from immutable, air-gapped backups after identifying entry vector"
        ],
        explanation: "The initial impulse of non-professionals is to turn off the computer. This is a severe mistake because volatile RAM contains vital forensic evidence, active command-and-control IP addresses, and potentially the decryption key in memory.",
        suggestedAnswerStructure: [
          "1. Immediate containment: Disconnect host from network (isolate network adapter) WITHOUT powering down",
          "2. Identity revocation: Revoke user credentials and Active Directory sessions across the domain",
          "3. Memory preservation & forensic triage: Capture memory dump (RAM) for forensic investigation",
          "4. Containment of shares: Snapshot and temporarily lock affected network file shares; prepare air-gapped backup restoration"
        ]
      },
      {
        id: "qa-sec-4",
        category: "Problem-Solving",
        difficulty: "Intermediate",
        topic: "SQL Injection Detection & Defense",
        question: "Identify the vulnerability in this code snippet: `cursor.execute(f'SELECT * FROM users WHERE email = \"{user_email}\"')` and write the secure parameterized alternative.",
        keyConcepts: [
          "Vulnerability: Python f-string formats raw user input directly into SQL command string (SQL Injection)",
          "Exploitation: Attacker inputs `' OR 1=1; --` which alters query logic to return all user records",
          "Remediation: Parameterized queries (Prepared Statements) where the database engine treats input strictly as data, never executable code",
          "Secure code: `cursor.execute('SELECT * FROM users WHERE email = %s', (user_email,))`",
          "Defense in depth: Input validation, principle of least privilege on database user accounts"
        ],
        explanation: "String concatenation allows user data to alter SQL syntax. When parameterized queries are used, the database compiles the SQL query structure first, and then binds user input parameters as literal scalar values, making SQL injection impossible.",
        suggestedAnswerStructure: [
          "1. Point out the flaw: String formatting breaks the boundary between SQL code and user data",
          "2. Provide exploit payload example (`' OR '1'='1` to bypass authentication)",
          "3. Provide the corrected parameterized code snippet using placeholders",
          "4. Explain why prepared statements work (query compilation happens before data binding)"
        ]
      },
      {
        id: "qa-sec-5",
        category: "Behavioral",
        difficulty: "Beginner",
        topic: "Security vs Developer Velocity",
        question: "Software developers frequently complain that security reviews slow down product launches. How do you integrate security checks into developer workflows without becoming viewed as a roadblock?",
        keyConcepts: [
          "STAR structure: Situation, Task, Action, Result",
          "Shift-Left Security: Integrate security checks early into CI/CD pipelines rather than gatekeeping at release time",
          "Developer enablement: Provide secure pre-approved libraries, automated linters (SAST), and dependency scanning",
          "Empathy and communication: Educate on vulnerability impact rather than issuing bureaucratic denials",
          "Clear SLAs: Commit to fast turnaround times on manual threat reviews"
        ],
        explanation: "Security teams fail when they act like police officers saying 'no'. Modern security analysts act as enablers by embedding automated security scanners into GitHub pull requests and providing pre-vetted code libraries so doing the secure thing is the easiest thing.",
        suggestedAnswerStructure: [
          "1. Situation: Engineering team frustrated by week-long security review bottlenecks prior to production releases",
          "2. Task: Needed to maintain rigorous security compliance while accelerating feature deployment",
          "3. Action: Shift-left strategy: Integrated automated SAST and dependency scanning into PR checks; provided secure coding templates",
          "4. Result: Resolved 80% of routine flaws automatically in CI; reduced manual review turnaround from 7 days to 4 hours"
        ]
      }
    ],
    resumeGuidance: {
      title: "Cybersecurity Analyst Resume Profile",
      summaryTemplate: "Vigilant Cybersecurity Analyst with practical experience in vulnerability assessment, threat modeling (STRIDE), network traffic analysis, and SIEM security operations. Proven ability to audit web application protocols against OWASP standards and configure automated detection rules.",
      keyActionVerbs: ["Audited", "Investigated", "Mitigated", "Remediated", "Configured", "Monitored", "Analyzed", "Documented", "Hardened"],
      bulletTemplates: [
        "Constructed an automated Python security auditing CLI tool scanning web applications for OWASP Top 10 vulnerabilities, misconfigured headers, and exposed credentials.",
        "Configured Suricata Intrusion Detection System in an isolated lab, authoring custom signature detection rules for network anomalies and brute-force attacks.",
        "Conducted STRIDE threat modeling on cloud web architectures, identifying least-privilege IAM vulnerabilities and remediating critical data exposure risks."
      ]
    },
    resources: [
      {
        title: "OWASP Top 10 Web Application Security Risks",
        provider: "Open Web Application Security Project",
        type: "Official Specification",
        url: "https://owasp.org/www-project-top-ten/",
        isFree: true,
        description: "The globally recognized consensus standard for developers and security analysts covering the most critical web application vulnerabilities."
      },
      {
        title: "NIST Computer Security Resource Center (CSRC)",
        provider: "National Institute of Standards and Technology",
        type: "Official Standards",
        url: "https://csrc.nist.gov/",
        isFree: true,
        description: "Authoritative United States federal cybersecurity publications, cryptographic standards, and the NIST Cybersecurity Framework."
      },
      {
        title: "PortSwigger Web Security Academy",
        provider: "PortSwigger (Creators of Burp Suite)",
        type: "Interactive Training",
        url: "https://portswigger.net/web-security",
        isFree: true,
        description: "Outstanding, completely free interactive cybersecurity training labs covering SQL injection, XSS, CSRF, and authentication bypasses."
      },
      {
        title: "Wireshark User Guide & Packet Analysis",
        provider: "Wireshark Foundation",
        type: "Official Documentation",
        url: "https://www.wireshark.org/docs/",
        isFree: true,
        description: "Essential guide to deep network packet inspection, protocol analysis, TCP streams, and packet capture filtering."
      }
    ]
  },

  "career-cloud-devops": {
    displayName: "Cloud & DevOps Engineer",
    projects: [
      {
        id: "prep-cloud-1",
        title: "Automated Zero-Downtime Microservice CI/CD Pipeline with GitHub Actions",
        difficulty: "Beginner",
        skillsRequired: ["Docker", "GitHub Actions", "Linux / Bash", "Container Registry"],
        description: "Construct an automated continuous integration and continuous deployment (CI/CD) pipeline that lints code, executes unit tests, builds minimal multi-stage Docker images, and publishes versioned tags.",
        learningObjectives: [
          "Design efficient multi-stage Dockerfiles optimizing layer caching and reducing image size",
          "Configure GitHub Actions workflow triggers, secrets, and environment matrix tests",
          "Implement semantic version tagging and container registry publishing (GHCR / Docker Hub)",
          "Enforce pipeline branch protection rules and automated test coverage thresholds"
        ],
        milestones: [
          "Write multi-stage Dockerfile with non-root user execution for security hardening",
          "Author GitHub Actions workflow running automated unit and integration tests upon pull request",
          "Implement Docker layer caching using GitHub Actions cache action to cut build times",
          "Automate semantic release tagging and push images to GitHub Container Registry (GHCR)",
          "Simulate failed tests and verify that pipeline halts before building broken container images"
        ],
        deliverable: "Production GitHub Actions workflow repository with automated multi-platform container builds and badges.",
        estimatedHours: 15,
        portfolioGuidance: "Highlight build optimization numbers: mention how multi-stage Docker builds reduced image size from 800MB to 45MB and cut CI run time by 60%."
      },
      {
        id: "prep-cloud-2",
        title: "Terraform Infrastructure as Code (IaC) for Multi-Tier Cloud VPC",
        difficulty: "Intermediate",
        skillsRequired: ["Terraform", "AWS / GCP / Cloud", "HCL", "Networking (VPC)", "Security Groups"],
        description: "Provision a reproducible, secure cloud virtual private cloud (VPC) with public and private subnets, NAT gateways, security groups, and automated state locking with S3 and DynamoDB.",
        learningObjectives: [
          "Structure modular Infrastructure as Code using Terraform modules (HCL)",
          "Isolate backend state with remote storage, encryption, and distributed state locking",
          "Design multi-tier network topologies with public ingress and air-gapped private databases",
          "Validate infrastructure configurations using `terraform plan`, `tflint`, and `checkov`"
        ],
        milestones: [
          "Configure remote Terraform state backend with S3 bucket and DynamoDB lock table",
          "Develop reusable VPC module with public/private subnet pairs across 2 Availability Zones",
          "Provision Internet Gateway, NAT Gateway, and configure isolated route tables",
          "Configure security groups following principle of least privilege (no open 0.0.0.0/0 SSH)",
          "Execute automated infrastructure security scans with Checkov and document clean findings"
        ],
        deliverable: "Modular Terraform codebase with documented architecture diagram and automated linting scripts.",
        estimatedHours: 25,
        portfolioGuidance: "Include a clear network architecture diagram showing route tables and NAT gateways. Infrastructure engineers must communicate topology clearly."
      },
      {
        id: "prep-cloud-3",
        title: "Kubernetes Microservice Cluster with Auto-Scaling & Prometheus/Grafana Monitoring",
        difficulty: "Advanced",
        skillsRequired: ["Kubernetes (k8s)", "Helm", "Prometheus", "Grafana", "Horizontal Pod Autoscaler"],
        description: "Deploy a production-grade Kubernetes cluster (using minikube / k3s / cloud) with ingress routing, rolling updates, Horizontal Pod Autoscaling (HPA) under CPU load, and Prometheus alerting.",
        learningObjectives: [
          "Package and deploy applications using Helm charts with environment values overrides",
          "Configure Kubernetes Liveness, Readiness, and Startup probes to ensure zero downtime",
          "Implement Horizontal Pod Autoscaling (HPA) that dynamically scales replicas under simulated load",
          "Build centralized Prometheus metrics collection and Grafana operational dashboards"
        ],
        milestones: [
          "Author Kubernetes Deployment, Service, ConfigMap, and Secret manifests",
          "Configure HTTP liveness and readiness health check probes with initial delays",
          "Deploy Ingress Controller and configure path-based routing rules",
          "Configure Horizontal Pod Autoscaler (HPA) targeting 70% CPU utilization threshold",
          "Deploy Prometheus and Grafana stack, import cluster metrics dashboard, and run k6 load stress test"
        ],
        deliverable: "Production Helm chart repository with live Grafana dashboard screenshots proving automated pod auto-scaling.",
        estimatedHours: 35,
        portfolioGuidance: "Show screenshots of Grafana graphs during a load test, highlighting the exact moment the Horizontal Pod Autoscaler detected CPU spikes and spawned new pods."
      }
    ],
    interviews: [
      {
        id: "qa-cloud-1",
        category: "Technical",
        difficulty: "Intermediate",
        topic: "Kubernetes Liveness vs Readiness Probes",
        question: "What is the critical functional difference between a Kubernetes Liveness Probe and a Readiness Probe, and what happens if you misconfigure a Readiness probe as a Liveness probe?",
        keyConcepts: [
          "Liveness Probe: Checks if the container process is alive and healthy. If it fails, Kubernetes KILLS the container and restarts it",
          "Readiness Probe: Checks if the container is ready to accept incoming user traffic. If it fails, Kubernetes REMOVES the pod's IP from Service endpoints",
          "The Trap: If an application is temporarily overloaded or connecting to a slow database, a failing Liveness probe causes an endless crash-loop restart cycle",
          "A failing Readiness probe simply pauses traffic, giving the container time to recover or warm up",
          "Startup Probe: Protects slow-starting legacy applications from being killed before initialization finishes"
        ],
        explanation: "Liveness answers 'Should I reboot this container?'. Readiness answers 'Can this container handle requests right now?'. If your backend takes 20 seconds to connect to a database or is under heavy temporary load, a failing liveness probe will kill it repeatedly, making an outage permanent.",
        suggestedAnswerStructure: [
          "1. Clear distinction of actions: Liveness restarts the pod; Readiness removes the pod from the Service load balancer",
          "2. The crash-loop disaster scenario: Explain how a slow database makes a liveness probe trigger endless restart loops",
          "3. Correct configuration: Use Readiness probe for database connectivity/cache warming; use Liveness only for fatal deadlocks",
          "4. Mention Startup probes for slow-initializing workloads"
        ]
      },
      {
        id: "qa-cloud-2",
        category: "Conceptual",
        difficulty: "Beginner",
        topic: "Infrastructure as Code (IaC) & Immutable Infrastructure",
        question: "Explain the philosophy of Immutable Infrastructure versus Mutable Infrastructure, and why configuration drift makes manual server changes dangerous.",
        keyConcepts: [
          "Mutable infrastructure: Servers are modified, patched, and updated in-place over months/years",
          "Configuration Drift: In-place manual updates cause servers that were once identical to diverge unpredictably ('snowflake servers')",
          "Immutable infrastructure: Servers or containers are never patched in place; any change generates a brand new image and replaces the old instance",
          "Rollback safety: If a deployment fails, rolling back simply points traffic back to the previous immutable image",
          "Reproducibility: Test environments are identical bit-for-bit to production environments"
        ],
        explanation: "Treat servers like cattle, not pets. In mutable infrastructure, administrators log into servers via SSH to tweak configs, creating systems that cannot be recreated if they crash. Immutable infrastructure guarantees that the code repository is the sole source of truth.",
        suggestedAnswerStructure: [
          "1. Define Mutable (pets) vs Immutable (cattle) infrastructure paradigms",
          "2. The danger of Configuration Drift: Explain why disaster recovery fails on snowflake servers",
          "3. How Immutable deployments work (deploy new image -> health check -> switch traffic -> terminate old)",
          "4. Benefits: Instant rollback, predictable testing, audit compliance"
        ]
      },
      {
        id: "qa-cloud-3",
        category: "Scenario",
        difficulty: "Advanced",
        topic: "Zero-Downtime Deployment Strategies",
        question: "Compare Rolling Deployments, Blue/Green Deployments, and Canary Releases. Which strategy would you recommend for deploying a breaking database schema migration, and why?",
        keyConcepts: [
          "Rolling: Gradually replaces old pods with new pods; saves infrastructure cost, but two different application versions run concurrently",
          "Blue/Green: Two identical environments; switch router traffic all at once from Blue to Green; instant rollback, but requires 2x infrastructure resources",
          "Canary: Routes 5-10% of real user traffic to the new version to monitor error rates before full rollout",
          "The Database Migration dilemma: If a schema change is breaking, old and new versions cannot run simultaneously",
          "The Expand/Contract (Parallel Run) pattern: Decouple database changes into backward-compatible phases (Add new column -> Write to both -> Migrate old -> Drop old)"
        ],
        explanation: "No deployment strategy can safely execute a breaking database change in a single step. The proper solution is the Expand/Contract pattern: first expand the database with a backward-compatible schema that works for both versions, deploy the application, and only contract (clean up) the old schema later.",
        suggestedAnswerStructure: [
          "1. Compare Rolling, Blue/Green, and Canary deployment mechanics",
          "2. Address the breaking database problem: Neither Blue/Green nor Canary saves you if both share a mutated database",
          "3. The Expand/Contract pattern: Phase 1 (backward-compatible additive migration) -> Phase 2 (application deployment) -> Phase 3 (cleanup old column)",
          "4. Recommendation: Blue/Green or Canary combined with the Expand/Contract database pattern"
        ]
      },
      {
        id: "qa-cloud-4",
        category: "Problem-Solving",
        difficulty: "Intermediate",
        topic: "Docker Multi-Stage Build Optimization",
        question: "Explain why building a Go or Node.js application in a single Dockerfile stage without multi-stage builds results in bloated, insecure container images.",
        keyConcepts: [
          "Single-stage problem: Image retains build tools (compilers, npm cache, header files, devDependencies)",
          "Security risk: Retaining compilers (gcc, git) inside production containers provides attackers with tools to compile malware if compromised",
          "Image bloat: Single-stage images can exceed 1 GB, slowing down container download and autoscaling spin-up times",
          "Multi-stage solution: Stage 1 builds the binary/assets; Stage 2 copies ONLY the built binary into a minimal distroless or alpine base image",
          "Production result: Final image is < 30 MB with no package managers or compilers"
        ],
        explanation: "Single-stage builds bundle build-time compilers and dev dependencies into production. Multi-stage builds use `FROM golang AS builder`, compile a static binary, and then start fresh `FROM alpine` or `scratch`, copying only the compiled executable. This cuts image size by 95% and removes attack vectors.",
        suggestedAnswerStructure: [
          "1. Identify the problems in single-stage builds: Image size bloat and expanded attack surface",
          "2. Security implications of having gcc, python, and git inside production containers",
          "3. Multi-stage mechanics: Walk through Stage 1 (builder) and Stage 2 (runtime runner)",
          "4. Impact on autoscaling: A 25MB container pulls and boots in seconds versus minutes for a 1GB image"
        ]
      },
      {
        id: "qa-cloud-5",
        category: "Behavioral",
        difficulty: "Beginner",
        topic: "Post-Incident Automation & Reliability Engineering",
        question: "Tell me about a recurring manual operations task you automated. How did you identify the opportunity, and how much time or downtime did it save?",
        keyConcepts: [
          "STAR structure: Situation, Task, Action, Result",
          "Eliminating 'Toil' (repetitive, predictable, manual operational work)",
          "Identify root cause: Manual certificate renewal, manual database backups, manual server patching",
          "Action: Automated script with alerts and monitoring in CI/CD or cron",
          "Quantifiable impact: Saved X hours per week and eliminated human error outages"
        ],
        explanation: "Site Reliability Engineering (SRE) defines toil as manual, repetitive operational work that scales linearly as services grow. Highlighting an automation project shows that you possess the SRE mindset of replacing human checklists with resilient code.",
        suggestedAnswerStructure: [
          "1. Situation: Team manually provisioned staging environments and rotated SSL certificates, taking 4 hours per release",
          "2. Task: My goal was to automate staging environment lifecycle and certificate rotation to zero manual touches",
          "3. Action: Wrote Terraform module with automated Let's Encrypt certbot integration and GitHub Actions dispatch trigger",
          "4. Result: Reduced staging spin-up time from 4 hours to 6 minutes; eliminated certificate expiration outages completely"
        ]
      }
    ],
    resumeGuidance: {
      title: "Cloud & DevOps Engineer Resume Profile",
      summaryTemplate: "DevOps and Cloud Infrastructure Engineer experienced in Docker, Kubernetes, Terraform, and GitHub Actions CI/CD automation. Proven track record provisioning scalable multi-tier cloud architectures, eliminating deployment toil, and configuring Prometheus monitoring for high availability.",
      keyActionVerbs: ["Automated", "Provisioned", "Containerized", "Architected", "Orchestrated", "Streamlined", "Deployed", "Instrumented", "Optimized"],
      bulletTemplates: [
        "Architected an automated multi-stage GitHub Actions CI/CD pipeline, reducing container build times by 55% and enabling zero-downtime rolling deployments.",
        "Provisioned multi-tier VPC infrastructure across 2 availability zones using Terraform, securing state files with S3 and DynamoDB distributed locks.",
        "Deployed Kubernetes microservice cluster with Horizontal Pod Autoscaling (HPA) and Prometheus monitoring, maintaining 99.95% uptime under simulated load spikes."
      ]
    },
    resources: [
      {
        title: "Kubernetes Official Documentation & Interactive Tutorials",
        provider: "Cloud Native Computing Foundation (CNCF)",
        type: "Official Documentation",
        url: "https://kubernetes.io/docs/tutorials/",
        isFree: true,
        description: "Official guide to pods, deployments, services, ingress controllers, config maps, and autoscaling."
      },
      {
        title: "Terraform Documentation & HashiCorp Tutorials",
        provider: "HashiCorp",
        type: "Official Documentation",
        url: "https://developer.hashicorp.com/terraform/tutorials",
        isFree: true,
        description: "Comprehensive step-by-step guides for Infrastructure as Code, remote backends, state management, and cloud modules."
      },
      {
        title: "GitHub Actions Documentation & CI/CD Workflow Syntax",
        provider: "GitHub / Microsoft",
        type: "Official Documentation",
        url: "https://docs.github.com/en/actions",
        isFree: true,
        description: "Production guide for workflow syntax, environment secrets, runners, matrix builds, and container registry integrations."
      },
      {
        title: "Prometheus Monitoring System & Alerting Guide",
        provider: "Prometheus Authors / CNCF",
        type: "Official Documentation",
        url: "https://prometheus.io/docs/introduction/overview/",
        isFree: true,
        description: "Dimensional data model, PromQL query language, exporter configuration, and Grafana dashboard integration."
      }
    ]
  }
};

/**
 * Standard Opportunity Readiness Checklist Items across 9 Essential Pillars
 */
export const OPPORTUNITY_CHECKLIST_DEFINITIONS = [
  {
    id: "opp-resume-1",
    pillar: "Resume & Credentials",
    title: "Format Single-Page ATS-Friendly Resume",
    description: "Format resume as a clean, single-column PDF with readable fonts, clear section headers, and standard margins."
  },
  {
    id: "opp-resume-2",
    pillar: "Resume & Credentials",
    title: "Quantify Project & Work Bullets (STAR Format)",
    description: "Rewrite bullet points using Action Verb + Task + Quantifiable Impact (e.g., 'reduced latency by 40%')."
  },
  {
    id: "opp-portfolio-1",
    pillar: "Portfolio & Live Demos",
    title: "Publish 2+ Complete, Documented Projects on GitHub",
    description: "Each project repository must feature a detailed README with architecture diagrams, setup instructions, and live demo links."
  },
  {
    id: "opp-portfolio-2",
    pillar: "Portfolio & Live Demos",
    title: "Deploy Live Working Demonstrations",
    description: "Deploy portfolio projects to accessible public URLs (Vercel, Netlify, Render, Railway, or GitHub Pages)."
  },
  {
    id: "opp-github-1",
    pillar: "GitHub & Code Quality",
    title: "Polish GitHub Profile README & Contribution Graph",
    description: "Create a GitHub profile repository README showcasing technical interests, core tech stack, and pinned repositories."
  },
  {
    id: "opp-technical-1",
    pillar: "Technical Fundamentals",
    title: "Master Core Data Structures & Algorithms",
    description: "Practice arrays, hash maps, binary trees, breadth-first/depth-first search, and time-space Big-O complexity."
  },
  {
    id: "opp-arch-1",
    pillar: "System Architecture",
    title: "Review Role-Specific System Architecture Concepts",
    description: "Review HTTP status codes, REST/JSON standards, database indexing, caching strategies, and concurrency patterns."
  },
  {
    id: "opp-behavioral-1",
    pillar: "Behavioral Readiness",
    title: "Prepare 5 Behavioral Stories (STAR Method)",
    description: "Craft stories demonstrating leadership, conflict resolution, technical hurdles, failure recovery, and team collaboration."
  },
  {
    id: "opp-interview-1",
    pillar: "Technical Mock Interviews",
    title: "Complete 10 Mock Technical & Scenario Questions",
    description: "Practice speaking through technical problem-solving aloud to articulate trade-offs clearly to an interviewer."
  },
  {
    id: "opp-research-1",
    pillar: "Company & Industry Research",
    title: "Identify 15 Target Companies & Industry Sectors",
    description: "Research entry-level openings, hiring managers, and technology stacks at 15 target tech organizations."
  },
  {
    id: "opp-tracking-1",
    pillar: "Application Pipeline & Tracking",
    title: "Setup Application Tracker Spreadsheet or Board",
    description: "Track company name, role, application date, referral contact, interview stages, and follow-up deadlines."
  }
];
