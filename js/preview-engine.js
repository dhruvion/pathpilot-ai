/**
 * js/preview-engine.js
 * PATHPILOT AI - Transparent Rule-Based Roadmap Preview Engine
 * 
 * Generates transparent, deterministic career matching, skill-gap analysis,
 * and progressive weekly learning roadmaps without calling external AI APIs.
 * 
 * Labeled explicitly: "Personalized Roadmap Preview — Rule-based, not AI-generated."
 */

/**
 * Central Interest Registry
 * Separates student interests from career tracks while providing transparent relevance mapping.
 */
export const INTEREST_REGISTRY = {
  "Distributed Systems": {
    id: "interest-distributed-systems",
    name: "Distributed Systems",
    relatedCareers: ["career-backend", "career-cloud-devops"],
    description: "High-scale backend architectures, consensus, concurrency, and microservice clustering."
  },
  "Artificial Intelligence": {
    id: "interest-ai",
    name: "Artificial Intelligence",
    relatedCareers: ["career-ai-ml", "career-data-science"],
    description: "Deep learning, neural networks, natural language processing, and computer vision."
  },
  "Data Science & Analytics": {
    id: "interest-data-science",
    name: "Data Science & Analytics",
    relatedCareers: ["career-data-science", "career-ai-ml"],
    description: "Statistical modeling, predictive analytics, exploratory data analysis, and SQL pipelines."
  },
  "Web Development": {
    id: "interest-web-dev",
    name: "Web Development",
    relatedCareers: ["career-frontend", "career-fullstack"],
    description: "Modern web applications, responsive interfaces, APIs, and client-server interactions."
  },
  "Cybersecurity": {
    id: "interest-cybersecurity",
    name: "Cybersecurity",
    relatedCareers: ["career-cybersecurity"],
    description: "Network defense, vulnerability assessments, security operations, and zero-trust IAM."
  },
  "Cloud Computing": {
    id: "interest-cloud",
    name: "Cloud Computing",
    relatedCareers: ["career-cloud-devops", "career-backend"],
    description: "Cloud-native infrastructure, container orchestration, CI/CD automation, and cloud services."
  },
  "Full-Stack Systems": {
    id: "interest-fullstack",
    name: "Full-Stack Systems",
    relatedCareers: ["career-fullstack", "career-frontend", "career-backend"],
    description: "End-to-end software engineering spanning interactive UIs, databases, and APIs."
  },
  "System Architecture & APIs": {
    id: "interest-apis",
    name: "System Architecture & APIs",
    relatedCareers: ["career-backend", "career-cloud-devops"],
    description: "High-throughput asynchronous services, caching, API gateways, and message brokers."
  }
};

/**
 * Resolve related careers for a given student interest
 */
export function getRelatedCareersForInterest(interestName) {
  if (!interestName) return [];
  const clean = interestName.trim().toLowerCase();
  for (const [key, item] of Object.entries(INTEREST_REGISTRY)) {
    if (key.toLowerCase() === clean || item.name.toLowerCase() === clean) {
      return item.relatedCareers;
    }
  }
  // Tolerant fallbacks for common synonyms and substrings
  if (clean.includes("distributed")) return ["career-backend", "career-cloud-devops"];
  if (clean.includes("intelligence") || clean.includes("ai & machine")) return ["career-ai-ml", "career-data-science"];
  if (clean.includes("data science") || clean.includes("analytics")) return ["career-data-science", "career-ai-ml"];
  if (clean.includes("frontend")) return ["career-frontend", "career-fullstack"];
  if (clean.includes("backend")) return ["career-backend", "career-cloud-devops"];
  if (clean.includes("web")) return ["career-frontend", "career-fullstack"];
  if (clean.includes("cyber") || clean.includes("security")) return ["career-cybersecurity"];
  if (clean.includes("cloud") || clean.includes("devops")) return ["career-cloud-devops", "career-backend"];
  return [];
}

export const CAREER_DATABASE = [
  {
    id: "career-ai-ml",
    displayName: "AI/ML Engineer",
    title: "AI/ML Engineer",
    tagline: "Engineering machine learning pipelines, deep learning models, and scalable inference services",
    description: "Transforms real-world datasets into predictive machine learning pipelines, trains and fine-tunes deep neural architectures, and deploys scalable production inference APIs.",
    interestKeywords: ["ai & machine learning", "ai", "machine learning", "deep learning", "neural networks", "data science"],
    skillCategories: ["Core Foundations", "Frameworks & Deep Learning", "Model Evaluation & Tuning", "MLOps & Deployment"],
    requiredSkills: [
      { name: "Python for Scientific Computing", category: "Core Foundations", importance: "Critical", defaultHours: 20 },
      { name: "Linear Algebra & Calculus Foundations", category: "Core Foundations", importance: "Critical", defaultHours: 25 },
      { name: "Data Ingestion & Feature Engineering (Pandas / SQL)", category: "Core Foundations", importance: "Critical", defaultHours: 22 },
      { name: "Classical Machine Learning (Scikit-Learn)", category: "Core Foundations", importance: "Critical", defaultHours: 25 },
      { name: "Deep Learning Architectures (PyTorch)", category: "Frameworks & Deep Learning", importance: "Critical", defaultHours: 30 },
      { name: "Model Evaluation & Loss Optimization", category: "Model Evaluation & Tuning", importance: "High", defaultHours: 18 },
      { name: "FastAPI Model Serving & Containerization", category: "MLOps & Deployment", importance: "High", defaultHours: 20 },
      { name: "Vector Databases & RAG Pipelines", category: "Frameworks & Deep Learning", importance: "High", defaultHours: 22 },
      { name: "MLOps, Tracking & Model Registry (MLflow)", category: "MLOps & Deployment", importance: "Medium", defaultHours: 20 }
    ],
    growthOutlook: "Not verified — live labour-market data is not connected in preview mode",
    entryRoles: ["Associate ML Engineer", "Junior AI Developer", "Applied Machine Learning Fellow"],
    marketSalaryRange: "Not available — no verified salary source is connected",
    projects: [
      {
        id: "proj-aiml-1",
        title: "Enterprise Document QA with Vector Embeddings & FastAPI",
        difficulty: "Intermediate",
        skillsCovered: ["Python", "FastAPI", "Vector DB", "Docker"],
        description: "Develop a semantic search and question-answering microservice with document chunking, dense vector indexing, and low-latency API endpoints.",
        portfolioImpact: "Demonstrates practical retrieval-augmented generation and API engineering skills to employers.",
        deliverables: ["Tested FastAPI repository", "Interactive Swagger docs", "Retrieval precision benchmark notebook"]
      },
      {
        id: "proj-aiml-2",
        title: "End-to-End Deep Learning Classifier with Automated Retraining",
        difficulty: "Advanced",
        skillsCovered: ["PyTorch", "Docker", "MLflow", "GitHub Actions"],
        description: "Train a convolutional or sequence model with validation splits, automated hyperparameter tracking, and containerized deployment.",
        portfolioImpact: "Proves understanding of the complete model development lifecycle from data cleaning to production tracking.",
        deliverables: ["Model training pipeline script", "Loss & accuracy evaluation charts", "Containerized inference endpoint"]
      }
    ],
    curriculum: [
      {
        week: 1,
        title: "Python for Scientific Computing & Matrix Operations",
        summary: "Establish fluency in vectorized computation, array broadcasting, and memory-efficient data manipulation.",
        practicalActivities: [
          "Set up an isolated Python scientific environment using virtualenv and JupyterLab",
          "Implement matrix multiplications, dot products, and multi-dimensional tensor slicing using NumPy",
          "Benchmark vectorized array operations against pure Python loops to measure execution speedups"
        ],
        deliverable: "Jupyter Notebook demonstrating vectorized matrix transforms with execution benchmarks",
        checkpoint: "Week 1 Checkpoint: NumPy matrix operations suite committed to GitHub"
      },
      {
        week: 2,
        title: "Mathematical Foundations: Linear Algebra & Gradient Calculus",
        summary: "Understand the mathematical machinery powering weights, projections, gradients, and loss functions.",
        practicalActivities: [
          "Calculate analytical partial derivatives and implement numerical gradient approximations in Python",
          "Write a batch gradient descent algorithm from scratch to minimize mean squared error on synthetic data",
          "Visualize 3D cost function surfaces and gradient convergence paths using Matplotlib"
        ],
        deliverable: "Standalone Python script implementing gradient descent without high-level ML libraries",
        checkpoint: "Week 2 Checkpoint: Custom gradient descent script and loss curve plots"
      },
      {
        week: 3,
        title: "Data Ingestion, Cleaning & Feature Engineering with Pandas",
        summary: "Master data preprocessing, missing value imputation, outlier handling, and feature encoding.",
        practicalActivities: [
          "Profile an open-source messy dataset to identify skewed distributions, missing values, and anomalies",
          "Construct reusable scikit-learn ColumnTransformer pipelines with standard scalers and one-hot encoders",
          "Engineer polynomial features and interaction terms to uncover non-linear dataset patterns"
        ],
        deliverable: "Automated data transformation script that accepts raw CSV and outputs model-ready tensors",
        checkpoint: "Week 3 Checkpoint: Tested data preprocessing pipeline module"
      },
      {
        week: 4,
        title: "Supervised Learning Foundations: Regression & Classification",
        summary: "Train, validate, and compare baseline predictive models for continuous and categorical tasks.",
        practicalActivities: [
          "Train Logistic Regression, Decision Tree, and Random Forest baselines on tabular benchmarks",
          "Evaluate models using Precision, Recall, F1-Score, and ROC-AUC curves rather than raw accuracy",
          "Perform 5-fold stratified cross-validation and hyperparameter grid searches"
        ],
        deliverable: "Model comparison notebook comparing 3 classical algorithms with confusion matrices",
        checkpoint: "Week 4 Checkpoint: Comprehensive baseline evaluation report"
      },
      {
        week: 5,
        title: "Unsupervised Learning, Clustering & Dimensionality Reduction",
        summary: "Discover latent patterns, cluster high-dimensional customer/product records, and reduce feature spaces.",
        practicalActivities: [
          "Implement K-Means clustering with Elbow Method and Silhouette Coefficient optimization",
          "Project high-dimensional datasets into 2D and 3D spaces using PCA and t-SNE",
          "Detect anomalous observations using Isolation Forests and Mahalanobis distances"
        ],
        deliverable: "Dimensionality reduction notebook showing before-and-after clustering visualizations",
        checkpoint: "Week 5 Checkpoint: Unsupervised anomaly detection notebook"
      },
      {
        week: 6,
        title: "Deep Learning Foundations: PyTorch Tensors & Autograd",
        summary: "Build multi-layer perceptrons, compute computational graphs, and understand automatic differentiation.",
        practicalActivities: [
          "Define custom nn.Module architectures with linear layers, activations (ReLU, GELU), and dropout",
          "Write clean training loops explicitly managing forward passes, loss calculation, backward propagation, and optimizer steps",
          "Inspect gradients during training to diagnose vanishing and exploding gradient problems"
        ],
        deliverable: "PyTorch multi-layer perceptron training script with validation loss early stopping",
        checkpoint: "Week 6 Checkpoint: Working PyTorch training loop on GitHub"
      },
      {
        week: 7,
        title: "Convolutional Neural Networks (CNNs) & Computer Vision",
        summary: "Understand spatial convolutions, kernel filters, pooling, and image feature representation.",
        practicalActivities: [
          "Build a custom CNN architecture to classify image datasets (CIFAR-10 / Fashion-MNIST)",
          "Implement data augmentation pipelines (random crops, horizontal flips, color jitter) to combat overfitting",
          "Visualize convolutional filter activations to inspect learned edge and pattern representations"
        ],
        deliverable: "Trained image classifier achieving >85% validation accuracy with augmentation",
        checkpoint: "Week 7 Checkpoint: Vision pipeline repository with saved model weights"
      },
      {
        week: 8,
        title: "Sequence Models, Attention Mechanisms & Transformer Basics",
        summary: "Explore sequential modeling, self-attention mechanisms, and modern transformer architectures.",
        practicalActivities: [
          "Implement scaled dot-product attention from scratch using PyTorch tensor operations",
          "Load a pre-trained open-source transformer using HuggingFace Transformers for text sequence classification",
          "Fine-tune the transformer head on a custom domain dataset using mixed-precision training"
        ],
        deliverable: "Fine-tuned transformer script with evaluation metrics and inference latency report",
        checkpoint: "Week 8 Checkpoint: Working fine-tuned transformer module"
      },
      {
        week: 9,
        title: "Vector Databases & Retrieval-Augmented Generation (RAG)",
        summary: "Combine dense vector embeddings with vector stores to build semantic document retrieval engines.",
        practicalActivities: [
          "Generate text embeddings using open-source sentence-transformer models",
          "Index embedded document chunks into an in-memory or embedded vector store (ChromaDB / FAISS)",
          "Construct a retrieval pipeline that matches queries to relevant context with similarity scores"
        ],
        deliverable: "Semantic document retrieval service that returns ranked text passages for any query",
        checkpoint: "Week 9 Checkpoint: Tested vector search repository"
      },
      {
        week: 10,
        title: "Production Model Serving with FastAPI & Async Handlers",
        summary: "Wrap machine learning models into robust, high-throughput asynchronous REST API endpoints.",
        practicalActivities: [
          "Build a FastAPI application with Pydantic request/response validation schemas for model inference",
          "Implement batch inference logic to group incoming concurrent requests for optimal tensor throughput",
          "Add health-check endpoints, model warm-up routines, and structured latency logging"
        ],
        deliverable: "Production-ready FastAPI model microservice with interactive OpenAPI documentation",
        checkpoint: "Week 10 Checkpoint: Live FastAPI service runnable via CLI"
      },
      {
        week: 11,
        title: "Containerization & Production Deployment with Docker",
        summary: "Package machine learning dependencies, weights, and server runtimes into portable Docker images.",
        practicalActivities: [
          "Write an optimized multi-stage Dockerfile separating build dependencies from minimal runtime",
          "Mount pre-trained model weights cleanly without baking gigabyte checkpoints into the image layers",
          "Run container stress tests using Apache Bench or Locust to measure concurrent requests/sec"
        ],
        deliverable: "Docker container image definition with automated build script and stress benchmark",
        checkpoint: "Week 11 Checkpoint: Verified Docker container run and passed health checks"
      },
      {
        week: 12,
        title: "MLOps Pipeline: Model Tracking, Registry & Retraining",
        summary: "Track experiment parameters, register versioned model artifacts, and automate evaluation gates.",
        practicalActivities: [
          "Instrument training scripts with MLflow to log hyperparameters, loss metrics, and ROC curves",
          "Configure an automated CI test checking that candidate models beat production baseline thresholds",
          "Set up model serialization, version tagging, and automated artifact storage"
        ],
        deliverable: "Full MLOps pipeline script with experiment tracking dashboard integration",
        checkpoint: "Week 12 Checkpoint: Versioned model registry with recorded experiment metrics"
      },
      {
        week: 13,
        title: "Model Optimization: Quantization & Inference Speedup",
        summary: "Compress neural networks for edge and production deployment using post-training quantization.",
        practicalActivities: [
          "Apply INT8 and FP16 dynamic quantization to PyTorch models using torch.quantization",
          "Benchmark memory footprint and inference latency before and after quantization",
          "Verify that model prediction accuracy does not degrade beyond acceptable tolerances"
        ],
        deliverable: "Quantization report detailing memory reduction percentage and latency gains",
        checkpoint: "Week 13 Checkpoint: Quantized model weights and benchmark script"
      },
      {
        week: 14,
        title: "Explainable AI (XAI) & Model Auditing",
        summary: "Interpret black-box predictions using SHAP and LIME to ensure model fairness and compliance.",
        practicalActivities: [
          "Compute SHAP (SHapley Additive exPlanations) values to identify global and local feature attributions",
          "Generate summary plots and waterfall explanations for critical edge-case model decisions",
          "Audit dataset slices across demographic subgroups to detect disparate performance metrics"
        ],
        deliverable: "Model explainability report showing feature importance distributions and fairness checks",
        checkpoint: "Week 14 Checkpoint: Explainability suite integrated with model outputs"
      },
      {
        week: 15,
        title: "Capstone System Integration: End-to-End Applied AI Platform",
        summary: "Integrate vector search, model serving, tracking, and web interface into an end-to-end platform.",
        practicalActivities: [
          "Wire the FastAPI backend to an interactive client UI for real-time inference demonstration",
          "Conduct simulated real-world load testing and implement request rate-limiting safeguards",
          "Draft system architecture documentation detailing data flows, models, and fallback mechanisms"
        ],
        deliverable: "Complete end-to-end AI project repository ready for technical recruiter inspection",
        checkpoint: "Week 15 Checkpoint: Deployed AI system accessible with live demo URL"
      },
      {
        week: 16,
        title: "Portfolio Polish, Technical Case Study & Recruiter Review",
        summary: "Package technical accomplishments into hiring-ready portfolio assets and engineering walkthroughs.",
        practicalActivities: [
          "Write an engineering case study breaking down design decisions, trade-offs, and benchmarks",
          "Record a 3-minute technical walkthrough video explaining architecture and live API calls",
          "Prepare technical interview answers for deep-dive questions on gradient descent, transformers, and MLOps"
        ],
        deliverable: "Published GitHub repository with comprehensive README, video link, and architecture diagrams",
        checkpoint: "Week 16 Checkpoint: Fully documented and public capstone ready for job submissions"
      }
    ]
  },
  {
    id: "career-data-science",
    displayName: "Data Scientist",
    title: "Data Scientist",
    tagline: "Uncovering actionable patterns, statistical modeling, and driving data-driven decisions",
    description: "Extracts insights from structured and unstructured datasets, applies rigorous statistical hypothesis testing, builds predictive models, and translates complex findings into business decisions.",
    interestKeywords: ["data science", "data", "analytics", "statistics", "data engineering", "ai & machine learning"],
    skillCategories: ["Statistics & Mathematics", "Data Wrangling & SQL", "Predictive Modeling", "Visualization & Storytelling"],
    requiredSkills: [
      { name: "Advanced Statistical Analysis & Probability", category: "Statistics & Mathematics", importance: "Critical", defaultHours: 25 },
      { name: "Analytical SQL & Complex Aggregations", category: "Data Wrangling & SQL", importance: "Critical", defaultHours: 22 },
      { name: "Exploratory Data Analysis with Pandas & NumPy", category: "Data Wrangling & SQL", importance: "Critical", defaultHours: 20 },
      { name: "Data Visualization & Communication (Plotly / Seaborn)", category: "Visualization & Storytelling", importance: "High", defaultHours: 18 },
      { name: "Experimental Design & A/B Testing", category: "Statistics & Mathematics", importance: "Critical", defaultHours: 22 },
      { name: "Predictive Modeling & Feature Engineering", category: "Predictive Modeling", importance: "Critical", defaultHours: 25 },
      { name: "Time Series Analysis & Forecasting", category: "Predictive Modeling", importance: "High", defaultHours: 20 },
      { name: "Interactive Analytics Dashboards (Streamlit)", category: "Visualization & Storytelling", importance: "Medium", defaultHours: 18 }
    ],
    growthOutlook: "Not verified — live labour-market data is not connected in preview mode",
    entryRoles: ["Associate Data Scientist", "Quantitative Analytics Fellow", "Junior Decision Scientist"],
    marketSalaryRange: "Not available — no verified salary source is connected",
    projects: [
      {
        id: "proj-ds-1",
        title: "Customer Churn Prediction & Lifetime Value Attribution",
        difficulty: "Intermediate",
        skillsCovered: ["SQL", "Pandas", "Scikit-Learn", "Seaborn"],
        description: "Analyze customer behavioral signals, engineer tenure and usage features, build predictive churn classifiers, and quantify revenue at risk.",
        portfolioImpact: "Demonstrates direct commercial acumen and ability to connect statistical metrics to business ROI.",
        deliverables: ["SQL transformation queries", "Jupyter analysis notebook", "Executive summary slide deck"]
      },
      {
        id: "proj-ds-2",
        title: "A/B Testing Experimentation Framework with Statistical Power Analysis",
        difficulty: "Advanced",
        skillsCovered: ["Hypothesis Testing", "Python", "Streamlit", "Power Analysis"],
        description: "Construct a complete experimentation framework that computes required sample sizes, validates test assumptions, and calculates p-values and confidence intervals.",
        portfolioImpact: "Validates high-level rigor in experimental design, avoiding common statistical pitfalls like p-hacking.",
        deliverables: ["Interactive Streamlit calculator", "Documented experimentation case study", "Statistical decision matrix"]
      }
    ],
    curriculum: [
      {
        week: 1,
        title: "Statistical Foundations, Distributions & Central Limit Theorem",
        summary: "Build an intuitive and rigorous foundation in probability distributions, variance, and sampling.",
        practicalActivities: [
          "Simulate binomial, normal, Poisson, and exponential distributions in Python to visualize density functions",
          "Demonstrate the Central Limit Theorem experimentally through repeated random sampling simulations",
          "Compute confidence intervals for sample means under varying sample sizes and variance levels"
        ],
        deliverable: "Interactive Python notebook verifying statistical theorems with graphical simulations",
        checkpoint: "Week 1 Checkpoint: Probability distribution simulation notebook on GitHub"
      },
      {
        week: 2,
        title: "Advanced Analytical SQL: Window Functions & Cohort Aggregations",
        summary: "Write production-grade SQL queries to perform rolling averages, cohort analysis, and lead/lag operations.",
        practicalActivities: [
          "Execute multi-table joins and complex CTEs (Common Table Expressions) on realistic transactional schemas",
          "Calculate running totals, moving 7-day averages, and dense ranks using SQL window functions",
          "Construct customer retention cohorts tracking month-over-month user activity percentages"
        ],
        deliverable: "SQL script suite containing tested analytical queries and cohort retention matrices",
        checkpoint: "Week 2 Checkpoint: Analytical SQL repository with documented schemas"
      },
      {
        week: 3,
        title: "Exploratory Data Analysis (EDA) & Data Wrangling with Pandas",
        summary: "Inspect dirty real-world datasets, detect skewness, impute data systematically, and validate schemas.",
        practicalActivities: [
          "Perform comprehensive univariate and bivariate analyses across numerical and categorical features",
          "Identify and treat extreme outliers using IQR boundaries and Z-score thresholds",
          "Handle missing values systematically using iterative and domain-specific imputation strategies"
        ],
        deliverable: "Exhaustive EDA notebook with automated data profiling and cleaning functions",
        checkpoint: "Week 3 Checkpoint: Cleaned dataset and reproducible preprocessing script"
      },
      {
        week: 4,
        title: "Statistical Visualization & Data Storytelling with Seaborn and Plotly",
        summary: "Design compelling, accessible charts that reveal underlying relationships and trends to stakeholders.",
        practicalActivities: [
          "Create distribution violin plots, correlation heatmaps, and pair plots using Seaborn",
          "Build interactive multi-dimensional scatter and choropleth maps using Plotly Express",
          "Apply consistent color theory, typography, and clear labeling guidelines to eliminate visual clutter"
        ],
        deliverable: "Visual storytelling notebook presenting 5 key findings from an open-source dataset",
        checkpoint: "Week 4 Checkpoint: Interactive Plotly data visualization deck"
      },
      {
        week: 5,
        title: "Hypothesis Testing, P-Values & Statistical Significance",
        summary: "Design and evaluate statistical tests to validate whether observed differences are genuine or random.",
        practicalActivities: [
          "Perform two-sample independent t-tests, paired t-tests, and Mann-Whitney U non-parametric checks",
          "Conduct Chi-Square tests of independence on categorical contingency tables",
          "Apply Bonferroni and False Discovery Rate (FDR) corrections to control for multiple hypothesis testing"
        ],
        deliverable: "Statistical test suite comparing conversion rates with calculated p-values and effect sizes",
        checkpoint: "Week 5 Checkpoint: Hypothesis testing module with power calculations"
      },
      {
        week: 6,
        title: "Experimental Design & A/B Testing in Practice",
        summary: "Plan sample sizes, manage minimum detectable effects, and analyze real experimentation results.",
        practicalActivities: [
          "Calculate required sample sizes using statistical power analysis before test launch",
          "Evaluate A/A test data to confirm randomization integrity and check for sample ratio mismatch (SRM)",
          "Formulate business decision rules based on confidence intervals and risk tolerance"
        ],
        deliverable: "End-to-end A/B testing analysis report with recommendation on feature rollout",
        checkpoint: "Week 6 Checkpoint: Completed experimentation case study on GitHub"
      },
      {
        week: 7,
        title: "Supervised Regression: Linear Models, Regularization & Assumptions",
        summary: "Master Ordinary Least Squares, Ridge/Lasso regularization, and residual diagnostics.",
        practicalActivities: [
          "Fit multiple linear regression models and verify Gauss-Markov assumptions (homoscedasticity, normality of residuals)",
          "Apply Ridge (L2) and Lasso (L1) regularization to eliminate multicollinearity and perform feature selection",
          "Interpret regression coefficients and p-values to extract explanatory insights for non-technical stakeholders"
        ],
        deliverable: "Regularized regression notebook with residual diagnostic plots and interpretation guide",
        checkpoint: "Week 7 Checkpoint: Documented regression modeling notebook"
      },
      {
        week: 8,
        title: "Classification Models: Logistic Regression, Trees & Ensembles",
        summary: "Build predictive classifiers, tune decision thresholds, and balance precision-recall trade-offs.",
        practicalActivities: [
          "Train Logistic Regression, Random Forest, and Gradient Boosting (XGBoost / LightGBM) classifiers",
          "Tune probability decision thresholds to optimize business cost-utility curves",
          "Handle severe class imbalances using SMOTE and class-weight adjustments"
        ],
        deliverable: "Trained classification model achieving high ROC-AUC with calibrated probability outputs",
        checkpoint: "Week 8 Checkpoint: Ensemble classifier script with threshold analysis"
      },
      {
        week: 9,
        title: "Time Series Analysis, Trend Decomposition & Forecasting",
        summary: "Model temporal trends, seasonality, stationarity, and forecast future business metrics.",
        practicalActivities: [
          "Test for time series stationarity using the Augmented Dickey-Fuller (ADF) test and apply differencing",
          "Decompose time series into trend, seasonal, and residual components using additive and multiplicative models",
          "Fit ARIMA / SARIMAX and Prophet models to forecast 30-day demand trajectories"
        ],
        deliverable: "Time series forecasting notebook with out-of-sample backtesting and MAPE evaluation",
        checkpoint: "Week 9 Checkpoint: Tested forecasting pipeline on historical time series"
      },
      {
        week: 10,
        title: "Unsupervised Customer Segmentation & Clustering",
        summary: "Segment user bases into distinct behavioral personas using RFM analysis and clustering.",
        practicalActivities: [
          "Engineer Recency, Frequency, and Monetary (RFM) metrics from raw transactional purchase records",
          "Apply K-Means and Hierarchical Agglomerative clustering on standardized behavioral features",
          "Profile cluster centroids to define actionable business personas (e.g. VIPs, At-Risk, Bargain Hunters)"
        ],
        deliverable: "Customer segmentation report detailing cluster personas and tailored retention strategies",
        checkpoint: "Week 10 Checkpoint: RFM segmentation script and centroid profiling"
      },
      {
        week: 11,
        title: "Interactive Analytics Dashboarding with Streamlit",
        summary: "Convert Python data scripts into intuitive, interactive web applications for business stakeholders.",
        practicalActivities: [
          "Build a multi-page Streamlit web app with dynamic filters, date sliders, and KPI summary scorecards",
          "Integrate Plotly charts that update responsively based on user-selected filter criteria",
          "Deploy the interactive Streamlit dashboard to a free cloud hosting tier for public demonstration"
        ],
        deliverable: "Live accessible Streamlit dashboard allowing users to filter and explore analytics data",
        checkpoint: "Week 11 Checkpoint: Deployed interactive dashboard URL"
      },
      {
        week: 12,
        title: "Data Science Capstone: Predictive Analytics & Business Insights",
        summary: "Execute an end-to-end data science project solving a realistic commercial problem from raw data to insights.",
        practicalActivities: [
          "Formulate the business problem, define target KPIs, and ingest raw multi-table datasets",
          "Perform comprehensive feature engineering, train validated predictive models, and measure uplift",
          "Synthesize analytical findings into executive-ready slides highlighting bottom-line financial impact"
        ],
        deliverable: "Comprehensive data science project repository with data pipelines, models, and presentation",
        checkpoint: "Week 12 Checkpoint: Complete capstone repository committed to GitHub"
      },
      {
        week: 13,
        title: "Data Warehousing Basics & Dimensional Modeling",
        summary: "Learn how analytical lakehouses (BigQuery / Snowflake) organize facts and dimension tables.",
        practicalActivities: [
          "Design a star-schema data warehouse model with fact tables and conformed dimensions",
          "Write optimized analytical queries on partitioned and clustered BigQuery/Snowflake tables",
          "Calculate query execution costs and optimize scans using selective filtering"
        ],
        deliverable: "Dimensional schema DDL script with benchmarked analytical queries",
        checkpoint: "Week 13 Checkpoint: Star schema diagram and optimized SQL queries"
      },
      {
        week: 14,
        title: "Model Governance, Drift Detection & Ethical AI",
        summary: "Monitor deployed models for data drift, concept drift, and demographic parity.",
        practicalActivities: [
          "Implement Population Stability Index (PSI) and Kolmogorov-Smirnov tests to detect covariate drift",
          "Simulate model degradation over time and configure automated alert triggers",
          "Evaluate model fairness metrics (equalized odds, disparate impact ratio) across protected attributes"
        ],
        deliverable: "Model monitoring notebook that flags statistical drift and recommends retraining triggers",
        checkpoint: "Week 14 Checkpoint: Drift detection script with automated threshold alerts"
      },
      {
        week: 15,
        title: "Scalable Data Analytics with PySpark & Distributed DataFrames",
        summary: "Scale data manipulation from single-node Pandas to distributed Apache Spark clusters.",
        practicalActivities: [
          "Spin up a local PySpark session and load gigabyte-scale datasets into Spark DataFrames",
          "Perform distributed transformations, grouping, and aggregations using Spark SQL",
          "Optimize Spark execution plans using broadcast joins and caching strategies"
        ],
        deliverable: "PySpark data transformation script with execution plan analysis",
        checkpoint: "Week 15 Checkpoint: Distributed PySpark script on GitHub"
      },
      {
        week: 16,
        title: "Portfolio Synthesis, Executive Presentation & Case Studies",
        summary: "Package your data science journey into recruiter-ready case studies and interview presentations.",
        practicalActivities: [
          "Draft an in-depth technical case study detailing problem formulation, modeling trade-offs, and ROI",
          "Record a video walkthrough explaining your A/B test or predictive capstone project",
          "Rehearse technical interview questions on p-values, bias-variance trade-off, and SQL window functions"
        ],
        deliverable: "Polished portfolio site or GitHub showcase with documented case studies and live demos",
        checkpoint: "Week 16 Checkpoint: Public data science portfolio ready for job applications"
      }
    ]
  },
  {
    id: "career-fullstack",
    displayName: "Full Stack Developer",
    title: "Full Stack Developer",
    tagline: "Building scalable web products, resilient backend APIs, and modern responsive user interfaces",
    description: "Develops client-facing interfaces, RESTful microservices, relational databases, secure authentication flows, and automated deployments across modern web stacks.",
    interestKeywords: ["full-stack web", "full stack", "web", "frontend", "backend", "ui/ux & frontend"],
    skillCategories: ["Frontend Engineering", "Backend & APIs", "Databases & Storage", "DevOps & Testing"],
    requiredSkills: [
      { name: "Modern JavaScript (ES6+) & TypeScript", category: "Frontend Engineering", importance: "Critical", defaultHours: 20 },
      { name: "Component-Driven Frontend (React / Vue)", category: "Frontend Engineering", importance: "Critical", defaultHours: 25 },
      { name: "Backend APIs & Node.js / Express", category: "Backend & APIs", importance: "Critical", defaultHours: 25 },
      { name: "Relational Database Design & SQL (PostgreSQL)", category: "Databases & Storage", importance: "Critical", defaultHours: 22 },
      { name: "User Authentication & Web Security (JWT / OAuth2)", category: "Backend & APIs", importance: "High", defaultHours: 18 },
      { name: "Automated Unit & Integration Testing", category: "DevOps & Testing", importance: "High", defaultHours: 18 },
      { name: "Docker Containerization & CI/CD", category: "DevOps & Testing", importance: "Medium", defaultHours: 20 }
    ],
    growthOutlook: "Not verified — live labour-market data is not connected in preview mode",
    entryRoles: ["Junior Full Stack Developer", "Software Development Engineer I", "Associate Web Applications Engineer"],
    marketSalaryRange: "Not available — no verified salary source is connected",
    projects: [
      {
        id: "proj-fs-1",
        title: "Collaborative Project Management Suite with Real-Time WebSockets",
        difficulty: "Intermediate",
        skillsCovered: ["React", "Node.js", "PostgreSQL", "WebSockets"],
        description: "Build a workspace application featuring user authentication, Kanban boards, database migrations, and real-time multiplayer updates.",
        portfolioImpact: "Demonstrates practical full-stack architectural design, relational modeling, and live bi-directional sync.",
        deliverables: ["Full-stack repository with migrations", "Live deployed demo URL", "Documented REST API spec"]
      },
      {
        id: "proj-fs-2",
        title: "High-Throughput E-Commerce Platform with Stripe Checkout & Redis",
        difficulty: "Advanced",
        skillsCovered: ["TypeScript", "Next.js", "Redis", "Stripe API"],
        description: "Construct an e-commerce platform with catalog search, shopping cart state persistence, webhook-verified payments, and inventory management.",
        portfolioImpact: "Validates handling of mission-critical commercial workflows and third-party payment integrations.",
        deliverables: ["Production web repository", "Stripe webhook integration suite", "Performance audit report"]
      }
    ],
    curriculum: [
      {
        week: 1,
        title: "Modern JavaScript (ES6+), Event Loop & Asynchronous Control",
        summary: "Master modern language fundamentals, closures, lexical scoping, and asynchronous promises.",
        practicalActivities: [
          "Refactor legacy code into clean modern JavaScript using destructuring, spread syntax, and arrow functions",
          "Implement custom Promise utilities (Promise.all, Promise.race) from scratch to understand event loop mechanics",
          "Build an asynchronous data-fetching CLI application with robust try/catch and error boundary handlers"
        ],
        deliverable: "Async JavaScript utility library with unit tests validating error-handling behavior",
        checkpoint: "Week 1 Checkpoint: Async JS repository committed to GitHub"
      },
      {
        week: 2,
        title: "Semantic HTML5, CSS Grid / Flexbox & Responsive Layouts",
        summary: "Craft modern, accessible, mobile-first user interfaces using standards-compliant markup and CSS.",
        practicalActivities: [
          "Build a fully responsive landing page using mobile-first CSS Flexbox and Grid layouts without frameworks",
          "Implement responsive typography, dark/light theme CSS custom properties, and fluid spacing scales",
          "Audit interface accessibility using Lighthouse and Chrome DevTools to achieve 100% accessibility scores"
        ],
        deliverable: "Responsive multi-viewport web page matching modern SaaS design benchmarks",
        checkpoint: "Week 2 Checkpoint: Mobile-responsive page passing accessibility audits"
      },
      {
        week: 3,
        title: "Component-Driven UI with React & Custom Hooks",
        summary: "Build reusable, declarative user interfaces with component hierarchies and customized hooks.",
        practicalActivities: [
          "Decompose complex UI mockups into modular, single-responsibility React functional components",
          "Author custom hooks (e.g. useDebounce, useLocalStorage, useFetch) to encapsulate reusable stateful logic",
          "Manage component lifecycles and side-effects cleanly with controlled useEffect dependency arrays"
        ],
        deliverable: "Modular React component library with custom hooks demonstrating isolated state management",
        checkpoint: "Week 3 Checkpoint: Reusable React component library on GitHub"
      },
      {
        week: 4,
        title: "Client-Side State Management, Routing & Form Validation",
        summary: "Handle complex application state, URL parameters, and accessible form validations.",
        practicalActivities: [
          "Configure declarative client routing with nested layouts, loaders, and protected route guards",
          "Build complex interactive forms with real-time schema validation using Zod or React Hook Form",
          "Manage global application state cleanly without unnecessary component re-renders"
        ],
        deliverable: "Multi-page React application with client routing, form validation, and error states",
        checkpoint: "Week 4 Checkpoint: Interactive client application with protected routes"
      },
      {
        week: 5,
        title: "Backend API Engineering with Node.js & Express",
        summary: "Design, build, and document RESTful backend microservices with modular controller layers.",
        practicalActivities: [
          "Structure a clean Express backend with separation of concerns: routes, controllers, services, and models",
          "Implement custom middleware for request logging, CORS negotiation, and centralized error handling",
          "Document endpoints interactively using OpenAPI/Swagger specifications"
        ],
        deliverable: "Production REST API server with structured routing, input validation, and Swagger docs",
        checkpoint: "Week 5 Checkpoint: Modular Express API codebase on GitHub"
      },
      {
        week: 6,
        title: "Relational Database Design, Schema Migrations & PostgreSQL",
        summary: "Design normalized database schemas, write efficient SQL queries, and manage versioned migrations.",
        practicalActivities: [
          "Design a normalized PostgreSQL database schema with foreign keys, constraints, and unique indices",
          "Execute versioned database schema migrations and seed scripts using Knex or Prisma",
          "Write optimized SQL queries utilizing inner/outer joins, aggregations, and subqueries"
        ],
        deliverable: "Relational database schema with automated migration scripts and seed datasets",
        checkpoint: "Week 6 Checkpoint: PostgreSQL migration suite tested and committed"
      },
      {
        week: 7,
        title: "Authentication, Authorization & Web Security (JWT / OAuth2)",
        summary: "Secure user identities with cryptographically salted passwords, JWT tokens, and role-based permissions.",
        practicalActivities: [
          "Implement user registration with bcrypt password hashing and constant-time password comparison",
          "Issue and verify signed JSON Web Tokens (JWT) stored in HTTP-only, secure, SameSite cookies",
          "Create role-based authorization middleware restricting access between Admin and Member endpoints"
        ],
        deliverable: "Secure authentication service supporting signup, login, refresh token rotation, and logout",
        checkpoint: "Week 7 Checkpoint: Working authentication module with protected routes"
      },
      {
        week: 8,
        title: "Full-Stack System Integration & CRUD Operations",
        summary: "Connect frontend client interfaces to backend APIs and databases with optimistic UI updates.",
        practicalActivities: [
          "Wire client-side fetch requests to backend API endpoints with comprehensive loading and error states",
          "Implement optimistic UI updates that update local state immediately and roll back gracefully on API failure",
          "Handle pagination, debounced server-side search filtering, and sorting parameters seamlessly"
        ],
        deliverable: "Integrated full-stack CRUD application operating smoothly across client, server, and database",
        checkpoint: "Week 8 Checkpoint: Fully integrated full-stack application on GitHub"
      },
      {
        week: 9,
        title: "Automated Testing Suites: Unit & Integration Testing",
        summary: "Ensure regression-free codebases with automated testing across frontend and backend layers.",
        practicalActivities: [
          "Write backend API integration tests using Supertest to verify HTTP response status and payloads",
          "Write frontend component tests using React Testing Library to verify user interactions and rendering",
          "Configure test coverage thresholds in package.json to prevent unverified code from merging"
        ],
        deliverable: "Automated test suite achieving >80% code coverage across critical user paths",
        checkpoint: "Week 9 Checkpoint: CI test runner passing with zero failures"
      },
      {
        week: 10,
        title: "Containerization with Docker & Multi-Service Compose",
        summary: "Containerize web clients, API backends, and databases for identical local and production runtimes.",
        practicalActivities: [
          "Write clean multi-stage Dockerfiles for frontend static builds and backend Node.js servers",
          "Orchestrate frontend, backend API, and PostgreSQL database services using Docker Compose",
          "Configure volume mounts for rapid local development and persistent database storage"
        ],
        deliverable: "Docker Compose setup that starts the entire full-stack application with a single command",
        checkpoint: "Week 10 Checkpoint: Dockerized full-stack stack running smoothly"
      },
      {
        week: 11,
        title: "Caching, Background Queues & Performance Optimization",
        summary: "Speed up response times with in-memory Redis caching and offload long tasks to worker queues.",
        practicalActivities: [
          "Implement an in-memory Redis caching layer to serve repeated expensive database queries in <5ms",
          "Configure background job queues (BullMQ) to process transactional emails and file conversions asynchronously",
          "Optimize database performance by inspecting EXPLAIN ANALYZE query plans and adding composite indices"
        ],
        deliverable: "Asynchronous task queue module with Redis caching benchmarks demonstrating 10x throughput gains",
        checkpoint: "Week 11 Checkpoint: Background worker and caching integration"
      },
      {
        week: 12,
        title: "Full-Stack Capstone Architecture: Collaborative Web App",
        summary: "Architect and build an enterprise-caliber full-stack web platform showcasing end-to-end fluency.",
        practicalActivities: [
          "Implement core product features: user profiles, collaborative workspaces, and database relationships",
          "Integrate real-time event broadcasting (WebSockets / Server-Sent Events) for live updates",
          "Deploy the frontend to Netlify/Vercel and the backend/database to cloud platforms (Render/Railway/AWS)"
        ],
        deliverable: "Live accessible full-stack SaaS application with public repository and demo video",
        checkpoint: "Week 12 Checkpoint: Production full-stack capstone deployed and operational"
      },
      {
        week: 13,
        title: "CI/CD Pipeline Automation with GitHub Actions",
        summary: "Automate testing, linting, Docker image creation, and production deployments on every git push.",
        practicalActivities: [
          "Write a GitHub Actions workflow that runs linters and automated test suites on pull requests",
          "Configure automatic preview deployments for branches to test changes in isolated staging environments",
          "Implement automated zero-downtime production deployment upon merging to the main branch"
        ],
        deliverable: "Configured GitHub Actions workflow file with passing green build status badges",
        checkpoint: "Week 13 Checkpoint: Automated continuous deployment pipeline active"
      },
      {
        week: 14,
        title: "Web Security Hardening: OWASP Top 10 Protections",
        summary: "Harden production web applications against Cross-Site Scripting, SQL Injection, and CSRF attacks.",
        practicalActivities: [
          "Sanitize all user inputs against XSS attacks and configure strict Content Security Policy (CSP) headers",
          "Implement robust IP-based rate limiting to prevent brute-force authentication attempts",
          "Conduct security header audits using securityheaders.com and remediate missing policies"
        ],
        deliverable: "Security audit report verifying protection against common OWASP web vulnerabilities",
        checkpoint: "Week 14 Checkpoint: Hardened security headers and rate-limiting active"
      },
      {
        week: 15,
        title: "Production Monitoring, Structured Logging & Health Diagnostics",
        summary: "Gain real-time observability into production error rates, request latencies, and server health.",
        practicalActivities: [
          "Integrate structured JSON logging with Winston/Pino to trace request IDs across services",
          "Configure error monitoring and alerting with Sentry to capture unhandled client and server exceptions",
          "Set up synthetic uptime monitors pinging /health endpoints with automated failure alerts"
        ],
        deliverable: "Observability dashboard integration with structured logs and active uptime monitoring",
        checkpoint: "Week 15 Checkpoint: Live health check and monitoring integration"
      },
      {
        week: 16,
        title: "Portfolio Polish, Technical Case Study & Interview Preparation",
        summary: "Synthesize code, documentation, and live deployments into an undeniable candidate portfolio.",
        practicalActivities: [
          "Author a detailed technical case study detailing architectural trade-offs, database schemas, and performance",
          "Record a 3-minute technical walkthrough video explaining code structure and live product demo",
          "Prepare technical answers for full-stack system design, database indexing, and async JS questions"
        ],
        deliverable: "Comprehensive GitHub portfolio repository with live links, video tour, and case study",
        checkpoint: "Week 16 Checkpoint: Fully documented full-stack showcase ready for job applications"
      }
    ]
  },
  {
    id: "career-frontend",
    displayName: "Frontend Developer",
    title: "Frontend Developer",
    tagline: "Crafting accessible, pixel-perfect user interfaces and high-performance client web applications",
    description: "Specializes in client-side engineering, responsive CSS layouts, accessible component architectures, modern JavaScript/TypeScript, state management, and web performance optimization.",
    interestKeywords: ["ui/ux & frontend", "frontend", "web", "mobile engineering", "full-stack web"],
    skillCategories: ["HTML & CSS Architecture", "JavaScript & TypeScript", "React Component Engineering", "Testing & Performance"],
    requiredSkills: [
      { name: "Semantic HTML5 & Web Accessibility (WCAG / ARIA)", category: "HTML & CSS Architecture", importance: "Critical", defaultHours: 18 },
      { name: "Advanced CSS Layouts (Grid / Flexbox / Design Tokens)", category: "HTML & CSS Architecture", importance: "Critical", defaultHours: 20 },
      { name: "Modern JavaScript & TypeScript", category: "JavaScript & TypeScript", importance: "Critical", defaultHours: 25 },
      { name: "Component Architecture with React", category: "React Component Engineering", importance: "Critical", defaultHours: 25 },
      { name: "State Management & Data Caching (React Query / Redux)", category: "React Component Engineering", importance: "High", defaultHours: 20 },
      { name: "Frontend Testing (Vitest / React Testing Library)", category: "Testing & Performance", importance: "High", defaultHours: 18 },
      { name: "Web Performance & Core Web Vitals Optimization", category: "Testing & Performance", importance: "Medium", defaultHours: 18 }
    ],
    growthOutlook: "Not verified — live labour-market data is not connected in preview mode",
    entryRoles: ["Junior Frontend Developer", "UI/UX Software Engineer", "Associate Client Platform Engineer"],
    marketSalaryRange: "Not available — no verified salary source is connected",
    projects: [
      {
        id: "proj-fe-1",
        title: "Accessible Design System Component Library with Storybook",
        difficulty: "Intermediate",
        skillsCovered: ["React", "TypeScript", "Storybook", "Accessibility"],
        description: "Build an accessible, themeable UI component library with accessible dialogs, dropdowns, tabs, and automated accessibility checks.",
        portfolioImpact: "Proves enterprise-level component design hygiene and strict accessibility compliance.",
        deliverables: ["Published Storybook documentation", "Component library repository", "Lighthouse 100% audit"]
      }
    ],
    curriculum: [
      {
        week: 1,
        title: "Semantic HTML5, ARIA Landmarks & Accessible Web Standards",
        summary: "Build accessible document outlines, semantic element structures, and screen-reader navigable pages.",
        practicalActivities: [
          "Convert non-semantic div-soup into clean HTML5 semantic landmarks (main, nav, section, article)",
          "Implement keyboard focus management and visible focus rings for keyboard navigation",
          "Test interfaces using NVDA or VoiceOver screen readers to ensure accessible announcement workflows"
        ],
        deliverable: "Accessible HTML5 template passing automated and manual screen reader audits",
        checkpoint: "Week 1 Checkpoint: Semantic HTML template committed to GitHub"
      },
      {
        week: 2,
        title: "CSS Architecture: Grid, Flexbox, Custom Properties & Fluid Scales",
        summary: "Master modern layout specifications, responsive typography scales, and CSS design tokens.",
        practicalActivities: [
          "Construct complex responsive layouts using CSS Grid subgrid and Flexbox without utility frameworks",
          "Implement dark/light mode themes powered by CSS custom properties and prefers-color-scheme media queries",
          "Build fluid typography and spacing scales using clamp() and calc() formulas"
        ],
        deliverable: "Pure CSS responsive dashboard layout supporting light and dark themes",
        checkpoint: "Week 2 Checkpoint: Responsive CSS layout on GitHub"
      },
      {
        week: 3,
        title: "Modern JavaScript Deep-Dive: DOM, Events & Asynchronous Flow",
        summary: "Understand browser event delegation, DOM manipulation lifecycles, and asynchronous fetch flows.",
        practicalActivities: [
          "Implement a high-performance virtual list rendering thousands of items without browser lag",
          "Build debounced and throttled search input handlers that minimize DOM mutations",
          "Handle API responses, race conditions, and AbortController request cancellations"
        ],
        deliverable: "Vanilla JavaScript interactive data table with live debounced filtering and sorting",
        checkpoint: "Week 3 Checkpoint: High-performance data table codebase"
      },
      {
        week: 4,
        title: "TypeScript Foundations for Frontend Engineering",
        summary: "Add robust static type safety, interfaces, union types, and generics to client applications.",
        practicalActivities: [
          "Configure a modern TypeScript project with strict compiler settings (strict: true, noImplicitAny)",
          "Define precise interfaces and discriminated union types for API payloads and UI component props",
          "Refactor dynamic JavaScript components into type-safe TypeScript equivalents"
        ],
        deliverable: "Type-safe utility library and component prop interfaces with zero compiler errors",
        checkpoint: "Week 4 Checkpoint: TypeScript project setup and passing type checks"
      },
      {
        week: 5,
        title: "Component Architecture with React & Lifecycle Mastery",
        summary: "Author modular functional components, custom hooks, and manage memoization boundaries.",
        practicalActivities: [
          "Build a suite of composable components using compound component and render-prop patterns",
          "Author custom hooks to encapsulate window resize, media queries, and localStorage persistence",
          "Profile rendering bottlenecks using React DevTools and optimize with useMemo and useCallback"
        ],
        deliverable: "React component collection with custom hooks and profiling performance report",
        checkpoint: "Week 5 Checkpoint: Composable React components repository"
      },
      {
        week: 6,
        title: "Client-Side Routing, Lazy Loading & Code Splitting",
        summary: "Structure multi-page single-page applications with route-level code splitting and prefetching.",
        practicalActivities: [
          "Configure client-side routing with nested layouts, path parameters, and scroll restoration",
          "Implement React.lazy and Suspense boundaries to split heavy routes into independent dynamic chunks",
          "Inspect webpack/vite bundle analyzer visual maps to eliminate bloated third-party dependencies"
        ],
        deliverable: "Single-page application with dynamic route loading achieving fast sub-second bundle sizes",
        checkpoint: "Week 6 Checkpoint: Code-split React application on GitHub"
      },
      {
        week: 7,
        title: "Server State Management & Data Caching with TanStack Query",
        summary: "Eliminate manual fetch useEffects by adopting automated caching, deduplication, and refetching.",
        practicalActivities: [
          "Configure TanStack Query (React Query) to fetch, cache, and synchronize remote server state",
          "Implement optimistic UI updates that instantly update the screen during mutation calls",
          "Configure automatic background polling, stale-while-revalidate policies, and window focus refetching"
        ],
        deliverable: "Interactive client app utilizing React Query with optimistic mutations and offline cache",
        checkpoint: "Week 7 Checkpoint: Server-state caching integration"
      },
      {
        week: 8,
        title: "Accessible Form Engineering & Complex Validation",
        summary: "Build accessible multi-step form wizards with field-level validation and screen-reader error alerts.",
        practicalActivities: [
          "Build a multi-step checkout/onboarding form wizard with React Hook Form and Zod schema validation",
          "Implement accessible error announcements using aria-invalid, aria-describedby, and live regions",
          "Preserve form state across browser reloads using encrypted sessionStorage sync"
        ],
        deliverable: "Multi-step accessible form application with instant schema validation and error feedback",
        checkpoint: "Week 8 Checkpoint: Accessible form wizard codebase on GitHub"
      },
      {
        week: 9,
        title: "Design System Implementation with Storybook",
        summary: "Document and test UI components in isolation with interactive props documentation.",
        practicalActivities: [
          "Install and configure Storybook with accessibility (addon-a11y) and responsive viewport addons",
          "Write interactive component stories covering default, hover, focus, disabled, and error states",
          "Publish an interactive Storybook documentation site for team collaboration"
        ],
        deliverable: "Published Storybook documentation showcasing at least 8 reusable UI components",
        checkpoint: "Week 9 Checkpoint: Live Storybook showcase deployed online"
      },
      {
        week: 10,
        title: "Frontend Testing: Component & Integration Testing",
        summary: "Test UI components from the user's perspective using Vitest and React Testing Library.",
        practicalActivities: [
          "Write component tests querying elements by accessible roles (getByRole) rather than fragile CSS classes",
          "Simulate real user events (typing, clicking, tab navigation) with user-event library",
          "Mock API network requests using Mock Service Worker (MSW) to verify loading and error states"
        ],
        deliverable: "Comprehensive test suite covering critical UI components and asynchronous workflows",
        checkpoint: "Week 10 Checkpoint: All unit and component tests passing in CI"
      },
      {
        week: 11,
        title: "End-to-End Browser Testing with Playwright",
        summary: "Automate cross-browser end-to-end tests across Chromium, Firefox, and WebKit engines.",
        practicalActivities: [
          "Write Playwright tests automating complete user journeys: login, form completion, and navigation",
          "Configure visual regression testing to capture and compare screenshots on pull requests",
          "Run headless end-to-end test suites in GitHub Actions with failure video recordings"
        ],
        deliverable: "Automated Playwright test suite verifying critical user conversion flows",
        checkpoint: "Week 11 Checkpoint: Passing Playwright test reports in CI"
      },
      {
        week: 12,
        title: "Frontend Capstone: High-Performance Interactive SaaS App",
        summary: "Build a polished, responsive, and accessible client dashboard demonstrating complete frontend mastery.",
        practicalActivities: [
          "Implement interactive data visualizations, dynamic tables, modal dialogues, and user settings",
          "Apply strict keyboard accessibility, high-contrast dark theme, and fluid responsive design",
          "Deploy the production application to Vercel/Netlify with automated preview builds"
        ],
        deliverable: "Deployed production web application with clean source code and architecture documentation",
        checkpoint: "Week 12 Checkpoint: Deployed capstone project accessible online"
      },
      {
        week: 13,
        title: "Web Performance & Core Web Vitals (LCP, INP, CLS)",
        summary: "Diagnose and optimize Largest Contentful Paint, Interaction to Next Paint, and Cumulative Layout Shift.",
        practicalActivities: [
          "Profile performance traces in Chrome DevTools to eliminate long tasks blocking the main thread",
          "Optimize images using modern formats (WebP/AVIF), responsive srcset, and explicit aspect ratios",
          "Implement resource preloading, DNS prefetching, and font-display: swap to eliminate layout shifts"
        ],
        deliverable: "Core Web Vitals audit report demonstrating 95+ Lighthouse performance scores",
        checkpoint: "Week 13 Checkpoint: Optimized web application with green CWV metrics"
      },
      {
        week: 14,
        title: "Animations & Micro-Interactions with Framer Motion",
        summary: "Create purposeful, accessible UI animations and micro-interactions that enhance user delight.",
        practicalActivities: [
          "Implement smooth layout transitions, page transitions, and staggered list animations",
          "Respect prefers-reduced-motion media query to disable animations for motion-sensitive users",
          "Build gesture-driven mobile drawer interactions with spring physics"
        ],
        deliverable: "Interactive UI showcase with tasteful micro-interactions and motion accessibility checks",
        checkpoint: "Week 14 Checkpoint: Framer Motion animation showcase on GitHub"
      },
      {
        week: 15,
        title: "Progressive Web Apps (PWA) & Offline Capabilities",
        summary: "Enable offline access, service worker caching, and home-screen installability.",
        practicalActivities: [
          "Register a service worker implementing runtime caching strategies (NetworkFirst, CacheFirst)",
          "Configure a web app manifest with responsive icons and display modes for mobile installation",
          "Display offline status badges and fallback interfaces when network connectivity drops"
        ],
        deliverable: "Installable Progressive Web App with offline navigation capabilities",
        checkpoint: "Week 15 Checkpoint: Validated PWA passing Lighthouse PWA criteria"
      },
      {
        week: 16,
        title: "Portfolio Polish, UI/UX Case Study & Live Showcase",
        summary: "Publish a high-impact frontend portfolio with case studies detailing design decisions.",
        practicalActivities: [
          "Write an in-depth UI/UX case study detailing component trade-offs, accessibility choices, and performance",
          "Record a video demonstration showcasing keyboard navigation, dark mode, and responsive layout",
          "Prepare technical answers for frontend interviews on DOM rendering, closures, and React internals"
        ],
        deliverable: "Live portfolio website showcasing polished frontend applications and case studies",
        checkpoint: "Week 16 Checkpoint: Public frontend portfolio ready for recruiter review"
      }
    ]
  },
  {
    id: "career-backend",
    displayName: "Backend Developer",
    title: "Backend Developer",
    tagline: "Designing high-throughput microservices, scalable database systems, and secure cloud APIs",
    description: "Focuses on server-side business logic, database transactions, high-performance API architectures, distributed caching, messaging queues, and system reliability.",
    interestKeywords: ["backend", "distributed systems", "systems engineering", "full stack"],
    skillCategories: ["Server & API Architecture", "Database & Indexing", "Caching & Concurrency", "Cloud & Microservices"],
    requiredSkills: [
      { name: "Server-Side Language & Runtimes (Node.js / Python / Go)", category: "Server & API Architecture", importance: "Critical", defaultHours: 25 },
      { name: "RESTful & GraphQL API Design", category: "Server & API Architecture", importance: "Critical", defaultHours: 20 },
      { name: "Database Engineering & SQL Optimization (PostgreSQL)", category: "Database & Indexing", importance: "Critical", defaultHours: 25 },
      { name: "In-Memory Caching & Performance (Redis)", category: "Caching & Concurrency", importance: "High", defaultHours: 18 },
      { name: "Asynchronous Message Queues & Event Streaming", category: "Caching & Concurrency", importance: "High", defaultHours: 20 },
      { name: "Containerization & Microservices (Docker)", category: "Cloud & Microservices", importance: "High", defaultHours: 20 },
      { name: "Backend Security, Authentication & Rate Limiting", category: "Server & API Architecture", importance: "High", defaultHours: 18 }
    ],
    growthOutlook: "Not verified — live labour-market data is not connected in preview mode",
    entryRoles: ["Junior Backend Developer", "Associate Systems Engineer", "Backend Software Engineer I"],
    marketSalaryRange: "Not available — no verified salary source is connected",
    projects: [
      {
        id: "proj-be-1",
        title: "High-Throughput Asynchronous Task & Event Processing Engine",
        difficulty: "Intermediate",
        skillsCovered: ["Node.js / Go", "Redis", "Docker", "PostgreSQL"],
        description: "Develop a fault-tolerant job queue system that ingests spikes of events, processes background tasks with retry policies, and reports metrics.",
        portfolioImpact: "Validates ability to design resilient distributed systems that handle bursty traffic without downtime.",
        deliverables: ["Microservice codebase", "Load-test benchmark report", "Architecture topology spec"]
      }
    ],
    curriculum: [
      {
        week: 1,
        title: "Backend Architecture & Idiomatic Server Patterns",
        summary: "Establish professional server design patterns, concurrency models, and clean architectural layering.",
        practicalActivities: [
          "Structure a clean backend project enforcing domain-driven layering (Controller -> Service -> Repository)",
          "Implement graceful server shutdown handlers handling SIGTERM/SIGINT signals without dropping in-flight requests",
          "Configure environment variable management with strict validation on startup"
        ],
        deliverable: "Modular backend server skeleton with graceful shutdown and strict environment configuration",
        checkpoint: "Week 1 Checkpoint: Clean backend architecture repository on GitHub"
      },
      {
        week: 2,
        title: "HTTP Protocols, RESTful Modeling & Idempotency",
        summary: "Design scalable RESTful APIs with standardized resource URIs, correct status codes, and idempotency.",
        practicalActivities: [
          "Model complex entity relationships using canonical RESTful paths and query parameter conventions",
          "Implement idempotency key middleware ensuring payment and creation endpoints cannot be executed twice",
          "Author interactive OpenAPI/Swagger specifications documenting all request/response schemas"
        ],
        deliverable: "RESTful API service with idempotency key enforcement and Swagger documentation",
        checkpoint: "Week 2 Checkpoint: Documented REST API with idempotency testing"
      },
      {
        week: 3,
        title: "Relational Database Design, Normalization & Integrity Constraints",
        summary: "Architect relational schemas that guarantee data consistency, domain integrity, and clean relationships.",
        practicalActivities: [
          "Design a normalized schema (3NF) for an enterprise domain with primary keys, foreign keys, and CHECK constraints",
          "Implement versioned migration files that apply and rollback database changes cleanly",
          "Write seed scripts that generate thousands of relational test records with realistic distributions"
        ],
        deliverable: "PostgreSQL schema definition with automated migration and seed tooling",
        checkpoint: "Week 3 Checkpoint: Database migration repository committed to GitHub"
      },
      {
        week: 4,
        title: "Database Indexing, Query Optimization & EXPLAIN ANALYZE",
        summary: "Diagnose slow queries, inspect execution plans, and design composite B-Tree indexes.",
        practicalActivities: [
          "Benchmark query performance on large tables before and after indexing using EXPLAIN ANALYZE",
          "Construct composite, partial, and covering indexes to satisfy query access patterns",
          "Identify and eliminate sequential table scans and N+1 query antipatterns"
        ],
        deliverable: "Query optimization case study demonstrating a 20x reduction in query execution time",
        checkpoint: "Week 4 Checkpoint: Indexing benchmark script and query plans"
      },
      {
        week: 5,
        title: "Database Transactions, Concurrency & ACID Isolation Levels",
        summary: "Manage simultaneous concurrent transactions without data corruption or deadlocks.",
        practicalActivities: [
          "Write database transactions using explicit BEGIN, COMMIT, and ROLLBACK blocks",
          "Experiment with isolation levels (Read Committed, Repeatable Read, Serializable) to observe dirty reads and phantoms",
          "Implement optimistic and pessimistic locking mechanisms to prevent double-spending in inventory systems"
        ],
        deliverable: "Transactional banking simulation script demonstrating safe concurrency handling",
        checkpoint: "Week 5 Checkpoint: Concurrency testing script with deadlock prevention"
      },
      {
        week: 6,
        title: "Authentication, Password Security & JWT Session Management",
        summary: "Implement production authentication with secure hashing, JWT validation, and token rotation.",
        practicalActivities: [
          "Hash and salt passwords with bcrypt/argon2 using work factors that resist hardware brute-force",
          "Issue short-lived access JWTs and long-lived refresh tokens stored securely in database revocation lists",
          "Write middleware enforcing Role-Based Access Control (RBAC) across administrative endpoints"
        ],
        deliverable: "Secure authentication microservice with refresh token rotation and revocation support",
        checkpoint: "Week 6 Checkpoint: Working authentication and authorization module"
      },
      {
        week: 7,
        title: "Input Validation, Sanitization & Web Defensive Security",
        summary: "Protect backend APIs against injection, parameter tampering, and malicious payloads.",
        practicalActivities: [
          "Validate all incoming request bodies and parameters using strict schemas (Zod / Joi)",
          "Enforce rate-limiting using Token Bucket and Leaky Bucket algorithms backed by Redis",
          "Configure CORS policies, security headers (Helmet), and payload size restrictions"
        ],
        deliverable: "Defensive API gateway module with rate limiting and schema validation",
        checkpoint: "Week 7 Checkpoint: Validated API security layer on GitHub"
      },
      {
        week: 8,
        title: "In-Memory Caching Strategies with Redis",
        summary: "Accelerate read-heavy services using Redis caching, TTLs, and cache invalidation patterns.",
        practicalActivities: [
          "Implement Cache-Aside and Write-Through caching patterns for expensive database lookups",
          "Manage cache invalidation upon entity update to prevent stale data anomalies",
          "Benchmark API response latency with and without caching under simulated traffic load"
        ],
        deliverable: "Redis caching service layer achieving sub-10ms response times for cached routes",
        checkpoint: "Week 8 Checkpoint: Redis caching module and benchmark report"
      },
      {
        week: 9,
        title: "Asynchronous Background Workers & Job Queues",
        summary: "Offload compute-heavy work to asynchronous background queues with retry mechanisms.",
        practicalActivities: [
          "Configure a distributed message queue (BullMQ / RabbitMQ) to handle email sending and report generation",
          "Implement exponential backoff retry strategies and Dead Letter Queues (DLQ) for failed jobs",
          "Monitor queue throughput, latency, and worker health with dashboard metrics"
        ],
        deliverable: "Background worker service handling failed jobs with automatic exponential backoff",
        checkpoint: "Week 9 Checkpoint: Asynchronous worker repository on GitHub"
      },
      {
        week: 10,
        title: "Automated Backend Testing: Unit, Integration & Mocking",
        summary: "Construct comprehensive automated test suites testing business logic in isolation and under real databases.",
        practicalActivities: [
          "Write isolated unit tests with mock database repositories and external service stubs",
          "Write integration tests executing against an ephemeral test database running in Docker",
          "Enforce test coverage thresholds in CI to verify that all critical business paths are covered"
        ],
        deliverable: "Automated test suite achieving >85% backend coverage across controllers and services",
        checkpoint: "Week 10 Checkpoint: Automated test suite running green in CI"
      },
      {
        week: 11,
        title: "Docker Containerization & Production Image Optimization",
        summary: "Package backend runtimes into minimal, secure, and production-ready Docker containers.",
        practicalActivities: [
          "Write a multi-stage Dockerfile that compiles code and produces a minimal non-root production container",
          "Orchestrate backend services, Redis, and PostgreSQL using Docker Compose with environment overrides",
          "Scan container images for known vulnerabilities using Trivy or Docker Scout"
        ],
        deliverable: "Optimized Docker container image definition with zero high-severity CVEs",
        checkpoint: "Week 11 Checkpoint: Dockerized backend service passing security scans"
      },
      {
        week: 12,
        title: "Backend Capstone: High-Throughput Distributed Microservice",
        summary: "Engineer a high-performance backend platform incorporating databases, caching, and queues.",
        practicalActivities: [
          "Develop an event-driven transaction or booking engine with concurrency safeguards",
          "Run stress tests with k6 or Locust to benchmark maximum concurrent requests per second",
          "Deploy the service to a cloud platform (AWS ECS / Render / Railway) with production database connections"
        ],
        deliverable: "Production backend service repository deployed live with documented performance benchmarks",
        checkpoint: "Week 12 Checkpoint: Live deployed backend capstone online"
      },
      {
        week: 13,
        title: "Observability: Structured Logging, Tracing & Metrics",
        summary: "Implement distributed tracing and structured JSON logging to debug production issues.",
        practicalActivities: [
          "Implement correlation IDs that propagate across incoming HTTP requests and background worker tasks",
          "Configure structured JSON logging with Pino/Winston for automated ingestion into log aggregators",
          "Instrument endpoints with Prometheus metrics measuring request counts, latencies, and error rates"
        ],
        deliverable: "Observability module exposing standardized metrics and structured correlation logging",
        checkpoint: "Week 13 Checkpoint: Logging and metrics instrumentation active"
      },
      {
        week: 14,
        title: "CI/CD Deployment Pipelines & Zero-Downtime Rollouts",
        summary: "Automate build, test, and deployment pipelines with database migration safety checks.",
        practicalActivities: [
          "Write a GitHub Actions CI pipeline running linters, tests, and building Docker images",
          "Implement database migration checks that verify backwards-compatible schema changes before deployment",
          "Configure automated health check verification to roll back deployments upon failure"
        ],
        deliverable: "Automated GitHub Actions deployment pipeline deploying to cloud servers on merge",
        checkpoint: "Week 14 Checkpoint: Continuous delivery pipeline active"
      },
      {
        week: 15,
        title: "System Design, Load Balancing & High Availability",
        summary: "Design scalable multi-instance architectures with reverse proxies and connection pools.",
        practicalActivities: [
          "Configure an Nginx reverse proxy load-balancing requests across multiple backend instances",
          "Tune database connection pool limits (PgBouncer) to prevent connection starvation under load",
          "Author a system design RFC documenting capacity planning, storage calculations, and failure recovery"
        ],
        deliverable: "System design architecture document and multi-instance load balancing setup",
        checkpoint: "Week 15 Checkpoint: Load-balanced multi-instance backend running locally"
      },
      {
        week: 16,
        title: "Portfolio Polish, Technical RFC & Recruiter Presentation",
        summary: "Package backend engineering accomplishments into impressive architectural documentation and code.",
        practicalActivities: [
          "Author a detailed technical README with architecture diagrams, API specs, and benchmark curves",
          "Record a technical walkthrough video explaining concurrency handling, database optimizations, and caching",
          "Prepare technical answers for backend interviews on ACID transactions, caching strategies, and system design"
        ],
        deliverable: "Comprehensive GitHub portfolio showcase with live API demo and architecture documentation",
        checkpoint: "Week 16 Checkpoint: Backend portfolio ready for technical job submissions"
      }
    ]
  },
  {
    id: "career-cybersecurity",
    displayName: "Cybersecurity Analyst",
    title: "Cybersecurity Analyst",
    tagline: "Hardening enterprise attack surfaces, analyzing security vulnerabilities, and responding to cyber threats",
    description: "Evaluates threat vectors, conducts vulnerability audits, monitors network traffic, implements zero-trust access policies, and configures automated intrusion detection systems.",
    interestKeywords: ["cybersecurity", "security", "systems engineering", "cloud & devops"],
    skillCategories: ["Network & OS Security", "Defensive AppSec", "Vulnerability & Threat Hunting", "Incident Response & SIEM"],
    requiredSkills: [
      { name: "Computer Networking & Protocols (TCP/IP / DNS / TLS)", category: "Network & OS Security", importance: "Critical", defaultHours: 22 },
      { name: "Linux System Security & Permissions", category: "Network & OS Security", importance: "Critical", defaultHours: 20 },
      { name: "Web Application Security & OWASP Top 10", category: "Defensive AppSec", importance: "Critical", defaultHours: 25 },
      { name: "Cryptography & Public Key Infrastructure (PKI)", category: "Network & OS Security", importance: "High", defaultHours: 18 },
      { name: "Network Packet Analysis (Wireshark)", category: "Network & OS Security", importance: "High", defaultHours: 20 },
      { name: "Vulnerability Assessment & CVSS Scoring", category: "Vulnerability & Threat Hunting", importance: "High", defaultHours: 20 },
      { name: "Security Information & Event Management (SIEM)", category: "Incident Response & SIEM", importance: "High", defaultHours: 22 },
      { name: "Security Automation with Python & Bash", category: "Defensive AppSec", importance: "Medium", defaultHours: 20 }
    ],
    growthOutlook: "Not verified — live labour-market data is not connected in preview mode",
    entryRoles: ["Associate Security Analyst", "SOC Analyst Tier 1", "Junior Penetration Tester", "Information Security Specialist"],
    marketSalaryRange: "Not available — no verified salary source is connected",
    projects: [
      {
        id: "proj-sec-1",
        title: "Automated Web Security Audit Scanner & Vulnerability Reporter",
        difficulty: "Intermediate",
        skillsCovered: ["Python", "HTTP Protocols", "OWASP", "Security Automation"],
        description: "Construct a security testing script that audits web applications for missing security headers, exposed sensitive files, and outdated TLS ciphers.",
        portfolioImpact: "Validates practical defensive auditing skills and protocol-level security knowledge.",
        deliverables: ["Python audit CLI tool", "Sample vulnerability report", "Remediation guide"]
      },
      {
        id: "proj-sec-2",
        title: "Intrusion Detection Lab & SIEM Alert Rule Implementation",
        difficulty: "Advanced",
        skillsCovered: ["Wireshark", "Syslog", "SIEM (Splunk / Elastic)", "Snort"],
        description: "Deploy an isolated network lab, simulate brute-force and port scanning attacks, and configure SIEM detection rules to alert on suspicious activity.",
        portfolioImpact: "Proves enterprise SOC analysis and threat hunting competence using standard defensive tooling.",
        deliverables: ["Lab topology documentation", "Custom SIEM detection rules", "Incident response triage report"]
      }
    ],
    curriculum: [
      {
        week: 1,
        title: "Computer Networking Fundamentals: TCP/IP, Subnetting & Ports",
        summary: "Understand the OSI model, IP addressing, routing, and transport-layer handshakes.",
        practicalActivities: [
          "Calculate IPv4 and IPv6 subnet boundaries, CIDR prefixes, and broadcast addresses",
          "Inspect the TCP 3-way handshake and connection teardowns using netstat and curl",
          "Map common service ports (SSH, HTTP, HTTPS, DNS, SMTP) and understand their attack vectors"
        ],
        deliverable: "Networking fundamentals lab notebook documenting protocol packet flows",
        checkpoint: "Week 1 Checkpoint: Networking lab notes and subnetting guide on GitHub"
      },
      {
        week: 2,
        title: "Linux Operating System Hardening & Access Permissions",
        summary: "Harden Linux servers, audit file permissions, manage sudoers, and configure firewall rules.",
        practicalActivities: [
          "Audit POSIX file permissions, setuid/setgid bits, and sticky bits across system directories",
          "Configure SSH server hardening: disable root login, enforce key-only authentication, and change default ports",
          "Set up host firewalls with ufw/iptables blocking all unsolicited incoming ports"
        ],
        deliverable: "Automated Bash script that hardens a fresh Ubuntu/Debian server according to CIS benchmarks",
        checkpoint: "Week 2 Checkpoint: Linux server hardening script committed to GitHub"
      },
      {
        week: 3,
        title: "Network Packet Analysis with Wireshark & tcpdump",
        summary: "Capture live network traffic, inspect raw protocol headers, and diagnose anomalies.",
        practicalActivities: [
          "Capture live traffic using tcpdump from the command line and filter for HTTP/DNS anomalies",
          "Analyze PCAP packet captures in Wireshark applying display filters to isolate suspicious conversations",
          "Reconstruct unencrypted plaintext streams from packet captures to understand interception risks"
        ],
        deliverable: "Packet analysis report diagnosing a simulated network scanning and exfiltration event",
        checkpoint: "Week 3 Checkpoint: PCAP analysis writeup and Wireshark filter cheatsheet"
      },
      {
        week: 4,
        title: "Web Application Security & OWASP Top 10 Defenses",
        summary: "Understand common web vulnerabilities: SQLi, XSS, CSRF, and broken access controls.",
        practicalActivities: [
          "Complete authorized lab exercises (OWASP Juice Shop / WebGoat) demonstrating injection vulnerabilities",
          "Inspect how parameterized SQL queries prevent SQL injection attacks at the database driver level",
          "Audit web applications for Cross-Site Scripting (XSS) and implement context-aware output encoding"
        ],
        deliverable: "OWASP Top 10 remediation report detailing attack mechanics and defensive code patterns",
        checkpoint: "Week 4 Checkpoint: OWASP defense guide with verified code examples"
      },
      {
        week: 5,
        title: "Cryptography: Ciphers, Hashes, Public Keys & TLS Certificates",
        summary: "Master symmetric/asymmetric encryption, hashing algorithms, and digital certificates.",
        practicalActivities: [
          "Generate RSA and Ed25519 key pairs and practice encrypted message exchange via OpenSSL",
          "Compare cryptographic hash algorithms (SHA-256, bcrypt, MD5) and explain collision resistance",
          "Set up a local Certificate Authority (CA), issue self-signed TLS certificates, and inspect handshake negotiations"
        ],
        deliverable: "Cryptographic utility script that encrypts files and verifies digital signatures",
        checkpoint: "Week 5 Checkpoint: Cryptography lab script and TLS certificate guide"
      },
      {
        week: 6,
        title: "Identity, Access Management (IAM) & Least Privilege",
        summary: "Implement zero-trust security architecture, multi-factor authentication, and principle of least privilege.",
        practicalActivities: [
          "Design an enterprise RBAC role matrix restricting privilege escalation vectors",
          "Implement Multi-Factor Authentication (MFA) with Time-Based One-Time Passwords (TOTP)",
          "Audit cloud IAM policies in AWS/GCP to identify over-privileged wildcard service accounts"
        ],
        deliverable: "IAM security policy specification and automated audit script for over-privileged roles",
        checkpoint: "Week 6 Checkpoint: IAM policy matrix and audit script on GitHub"
      },
      {
        week: 7,
        title: "Vulnerability Scanning, Assessment & CVSS Scoring",
        summary: "Discover software vulnerabilities, calculate risk ratings, and prioritize remediation schedules.",
        practicalActivities: [
          "Execute automated vulnerability scans on authorized test environments using OpenVAS or Nessus",
          "Calculate Common Vulnerability Scoring System (CVSS v3.1) scores based on exploitability metrics",
          "Author a formal Vulnerability Assessment Report with prioritized remediation recommendations"
        ],
        deliverable: "Vulnerability assessment report detailing findings, CVSS ratings, and remediation steps",
        checkpoint: "Week 7 Checkpoint: Comprehensive vulnerability audit document"
      },
      {
        week: 8,
        title: "Defensive Endpoint Monitoring & Host Intrusion Detection",
        summary: "Monitor system calls, process creation, and file integrity on production workstations and servers.",
        practicalActivities: [
          "Deploy OSquery / Wazuh agent on an endpoint to query system state with SQL syntax",
          "Configure File Integrity Monitoring (FIM) alerting when critical system binaries are modified",
          "Analyze Linux auditd logs to trace unauthorized execution of administrative utilities"
        ],
        deliverable: "Host intrusion detection configuration with automated file integrity alert triggers",
        checkpoint: "Week 8 Checkpoint: OSquery defense rules and FIM configuration"
      },
      {
        week: 9,
        title: "Security Information & Event Management (SIEM) with Elastic/Splunk",
        summary: "Aggregate security logs into a centralized SIEM and author correlation alert rules.",
        practicalActivities: [
          "Ingest syslog, authentication logs, and firewall event streams into a centralized SIEM platform",
          "Write detection queries identifying multiple failed login attempts followed by a successful login",
          "Build an interactive security analyst dashboard showing real-time geographical attack distribution"
        ],
        deliverable: "Custom SIEM detection rule set with alert thresholds and test simulation logs",
        checkpoint: "Week 9 Checkpoint: Tested SIEM alert queries committed to GitHub"
      },
      {
        week: 10,
        title: "Incident Response Lifecycle & Evidence Preservation",
        summary: "Execute the NIST incident response framework: Preparation, Detection, Containment, Eradication & Recovery.",
        practicalActivities: [
          "Draft an Incident Response Playbook for a simulated ransomware and data exfiltration scenario",
          "Capture volatile memory (RAM) and generate cryptographic hashes of disk images for chain-of-custody",
          "Analyze timeline artifacts to establish the attacker's initial compromise vector"
        ],
        deliverable: "Comprehensive Incident Response Playbook and simulated post-mortem report",
        checkpoint: "Week 10 Checkpoint: Incident response playbook document on GitHub"
      },
      {
        week: 11,
        title: "Threat Intelligence & MITRE ATT&CK Framework",
        summary: "Map adversary tactics, techniques, and procedures (TTPs) using the MITRE ATT&CK matrix.",
        practicalActivities: [
          "Analyze a real-world threat actor report and map their execution steps to MITRE ATT&CK IDs",
          "Consume open-source threat intelligence feeds (STIX/TAXII) to extract malicious IP/domain indicators",
          "Build a defensive coverage heatmap showing current visibility and blindspots"
        ],
        deliverable: "Threat intelligence briefing detailing active threat actor TTPs and countermeasures",
        checkpoint: "Week 11 Checkpoint: MITRE ATT&CK mapping matrix and threat brief"
      },
      {
        week: 12,
        title: "Cybersecurity Capstone: Enterprise Surface Security Audit",
        summary: "Conduct an end-to-end security posture evaluation of an application and infrastructure stack.",
        practicalActivities: [
          "Perform automated and manual vulnerability assessment across web services, network, and cloud IAM",
          "Draft prioritized technical remediation patches for all discovered critical and high findings",
          "Present findings in both an executive summary for C-suite and technical tickets for engineers"
        ],
        deliverable: "End-to-end Enterprise Security Audit Report with remediation roadmap",
        checkpoint: "Week 12 Checkpoint: Complete security audit report committed to GitHub"
      },
      {
        week: 13,
        title: "Cloud Security Posture Management (CSPM) in AWS/Azure",
        summary: "Audit public cloud infrastructure for publicly exposed storage buckets, open ports, and weak credentials.",
        practicalActivities: [
          "Audit AWS/Azure security configurations against CIS Cloud Foundations benchmarks",
          "Enforce mandatory encryption at rest and in transit across cloud storage services",
          "Configure cloud trail auditing and automated alerts on root account login events"
        ],
        deliverable: "Cloud security audit report with automated remediation scripts for misconfigured assets",
        checkpoint: "Week 13 Checkpoint: Cloud security posture report and CLI automation"
      },
      {
        week: 14,
        title: "Security Automation with Python & Bash Defense Scripts",
        summary: "Automate repetitive security workflows, log parsing, and IP blocking via custom scripts.",
        practicalActivities: [
          "Author a Python script that parses web access logs and automatically bans malicious IPs via firewall",
          "Automate SSL/TLS certificate expiration checks across domain portfolios with automated alerts",
          "Query VirusTotal and Shodan APIs automatically to check file hashes and external IP reputations"
        ],
        deliverable: "Python security automation suite with CLI interface and automated log parsers",
        checkpoint: "Week 14 Checkpoint: Security automation scripts repository on GitHub"
      },
      {
        week: 15,
        title: "Simulated Purple Team Exercise: Attack & Defense Walkthrough",
        summary: "Evaluate defensive detection fidelity by simulating realistic attack techniques.",
        practicalActivities: [
          "Execute controlled credential access and privilege escalation attacks in an isolated lab",
          "Verify that host and network sensors accurately triggered SIEM alerts during the simulated attack",
          "Document lessons learned and tune detection alert thresholds to eliminate false positives"
        ],
        deliverable: "Purple team exercise retrospective detailing attack simulations and sensor detections",
        checkpoint: "Week 15 Checkpoint: Detection validation report and tuned alert rules"
      },
      {
        week: 16,
        title: "Security Portfolio Polish, Technical Briefing & Recruiter Review",
        summary: "Package security assessments, audit scripts, and incident playbooks into an employer-ready portfolio.",
        practicalActivities: [
          "Publish a scrubbed public GitHub security repository containing non-confidential audit scripts and reports",
          "Record an incident response triage walkthrough explaining methodology and evidence analysis",
          "Prepare technical answers for security analyst interviews on TCP handshakes, OWASP, and triage playbooks"
        ],
        deliverable: "Comprehensive cybersecurity portfolio with published playbooks, scripts, and video briefing",
        checkpoint: "Week 16 Checkpoint: Public cybersecurity portfolio ready for job applications"
      }
    ]
  },
  {
    id: "career-cloud-devops",
    displayName: "Cloud & DevOps Engineer",
    title: "Cloud & DevOps Engineer",
    tagline: "Architecting resilient, automated cloud infrastructure and CI/CD pipelines",
    description: "Designs, deploys, and maintains scalable cloud infrastructure, automated delivery pipelines, container orchestrations, and monitoring systems.",
    interestKeywords: ["cloud & devops", "cloud", "devops", "distributed systems", "systems engineering"],
    skillCategories: ["Linux & Networking", "Containers & Kubernetes", "CI/CD & GitOps", "Infrastructure as Code & Cloud"],
    requiredSkills: [
      { name: "Linux Administration & Shell Scripting", category: "Linux & Networking", importance: "Critical", defaultHours: 15 },
      { name: "Docker Containerization", category: "Containers & Kubernetes", importance: "Critical", defaultHours: 20 },
      { name: "Kubernetes Orchestration", category: "Containers & Kubernetes", importance: "High", defaultHours: 25 },
      { name: "CI/CD (GitHub Actions / GitLab CI)", category: "CI/CD & GitOps", importance: "High", defaultHours: 18 },
      { name: "Cloud Platforms (AWS / GCP / Azure)", category: "Infrastructure as Code & Cloud", importance: "Critical", defaultHours: 30 },
      { name: "Infrastructure as Code (Terraform)", category: "Infrastructure as Code & Cloud", importance: "Medium", defaultHours: 22 },
      { name: "Python / Go Scripting for Automation", category: "Linux & Networking", importance: "High", defaultHours: 20 }
    ],
    growthOutlook: "Not verified — live labour-market data is not connected in preview mode",
    entryRoles: ["Junior DevOps Engineer", "Associate Cloud Consultant", "Site Reliability Engineering Intern"],
    marketSalaryRange: "Not available — no verified salary source is connected",
    projects: [
      {
        id: "proj-cloud-1",
        title: "Automated Microservice Pipeline with Docker & GitHub Actions",
        difficulty: "Intermediate",
        skillsCovered: ["Docker", "GitHub Actions", "Linux", "REST APIs"],
        description: "Build a containerized REST service with automated testing and container image publication upon git commit.",
        portfolioImpact: "Demonstrates production CI/CD automation and container hygiene to hiring managers.",
        deliverables: ["Dockerfile & workflow YAML", "Automated test runner", "Public registry image URL"]
      }
    ],
    curriculum: [
      {
        week: 1,
        title: "Linux System Administration & Bash Automation",
        summary: "Master Linux terminal navigation, user permissions, process management, and Bash automation.",
        practicalActivities: [
          "Manage users, groups, file permissions (chmod/chown), and systemd service daemons",
          "Write reusable Bash scripts with argument parsing, error trapping (set -euo pipefail), and logging",
          "Inspect memory usage, disk I/O, and CPU load averages using htop, iostat, and vmstat"
        ],
        deliverable: "Automated Bash maintenance script that monitors system metrics and cleans stale logs",
        checkpoint: "Week 1 Checkpoint: Linux administration scripts on GitHub"
      },
      {
        week: 2,
        title: "Cloud Fundamentals: Networking, VPCs & Compute Instances",
        summary: "Provision cloud virtual machines, configure Virtual Private Clouds (VPCs), and set up security groups.",
        practicalActivities: [
          "Deploy cloud compute instances (AWS EC2 / GCP Compute Engine) using custom SSH keys",
          "Design a Virtual Private Cloud (VPC) with public and private subnets, internet gateways, and route tables",
          "Configure network security group firewalls restricting inbound ingress to necessary ports only"
        ],
        deliverable: "Cloud architecture documentation detailing VPC topology and secure instance access",
        checkpoint: "Week 2 Checkpoint: VPC topology and deployed virtual machine"
      },
      {
        week: 3,
        title: "Docker Containerization & Image Hygiene",
        summary: "Package applications into lightweight, reproducible, and secure Docker container images.",
        practicalActivities: [
          "Write multi-stage Dockerfiles separating build dependencies from minimal production runtimes",
          "Configure Docker layer caching to accelerate build times and minimize image size",
          "Manage container lifecycles, environment variables, and persistent data volumes"
        ],
        deliverable: "Containerized application image under 100MB passing vulnerability scans",
        checkpoint: "Week 3 Checkpoint: Dockerfile and container build script on GitHub"
      },
      {
        week: 4,
        title: "Continuous Integration with GitHub Actions",
        summary: "Automate code compilation, linting, testing, and Docker image publishing on every commit.",
        practicalActivities: [
          "Construct a GitHub Actions workflow triggered on pull requests that runs automated test suites",
          "Build and push tagged Docker container images to GitHub Container Registry (GHCR) / Docker Hub",
          "Implement secret management storing cloud credentials securely in repository secrets"
        ],
        deliverable: "Automated CI pipeline with green status badges for automated testing and image build",
        checkpoint: "Week 4 Checkpoint: Working GitHub Actions CI workflow"
      },
      {
        week: 5,
        title: "Infrastructure as Code (IaC) with Terraform Basics",
        summary: "Define and provision reproducible cloud infrastructure using declarative HashiCorp Configuration Language (HCL).",
        practicalActivities: [
          "Write Terraform HCL scripts declaring VPCs, subnets, and compute instances",
          "Manage Terraform state files safely with remote state backends (S3 / GCS) and state locking",
          "Perform terraform plan audits before executing changes to eliminate configuration drift"
        ],
        deliverable: "Modular Terraform codebase provisioning complete VPC and compute infrastructure",
        checkpoint: "Week 5 Checkpoint: Terraform scripts and state management setup"
      },
      {
        week: 6,
        title: "Kubernetes Foundations: Pods, Deployments & Services",
        summary: "Orchestrate containerized applications across clusters using declarative Kubernetes manifests.",
        practicalActivities: [
          "Set up a local Kubernetes cluster (Minikube / k3s / Kind) and interact with kubectl",
          "Deploy multi-replica applications using Deployment manifests with rolling update strategies",
          "Expose applications internally and externally using ClusterIP, NodePort, and LoadBalancer Services"
        ],
        deliverable: "Kubernetes manifest directory declaring scalable application deployments and services",
        checkpoint: "Week 6 Checkpoint: Running Kubernetes cluster with multi-replica pods"
      },
      {
        week: 7,
        title: "Kubernetes Configuration: ConfigMaps, Secrets & Ingress",
        summary: "Manage decoupled application configuration, encrypted secrets, and routing ingress controllers.",
        practicalActivities: [
          "Inject environment variables and configuration files into pods using ConfigMaps",
          "Mount encrypted credentials securely into containers using Kubernetes Secrets",
          "Configure an Nginx Ingress Controller to route HTTP/HTTPS hostnames to backend services"
        ],
        deliverable: "Ingress and configuration manifests routing traffic to secured application pods",
        checkpoint: "Week 7 Checkpoint: Working Ingress routing with ConfigMaps"
      },
      {
        week: 8,
        title: "Continuous Delivery (CD) & GitOps Workflows",
        summary: "Automate zero-downtime deployment rollouts to Kubernetes clusters upon new image release.",
        practicalActivities: [
          "Implement continuous deployment pipelines updating Kubernetes image tags automatically",
          "Configure rolling updates with health probes (livenessProbe and readinessProbe) to prevent downtime",
          "Test automated deployment rollbacks when new application versions fail readiness checks"
        ],
        deliverable: "Automated continuous delivery pipeline deploying updates without dropping requests",
        checkpoint: "Week 8 Checkpoint: Verified zero-downtime deployment rollout"
      },
      {
        week: 9,
        title: "Cloud Storage, Object Buckets & Managed Databases",
        summary: "Integrate scalable cloud object storage (S3/GCS) and managed relational database engines.",
        practicalActivities: [
          "Provision managed cloud databases (AWS RDS / Cloud SQL) with private network attachments",
          "Configure automated daily snapshots, backup retention schedules, and point-in-time recovery",
          "Manage secure S3/GCS bucket policies restricting public exposure and enabling versioning"
        ],
        deliverable: "Terraform module provisioning managed cloud database with secure private subnets",
        checkpoint: "Week 9 Checkpoint: Managed database infrastructure code on GitHub"
      },
      {
        week: 10,
        title: "Observability: Prometheus Metrics & Grafana Dashboards",
        summary: "Collect cluster metrics, track CPU/memory utilization, and build operational dashboards.",
        practicalActivities: [
          "Deploy Prometheus server to scrape metrics from node exporters and application pods",
          "Build an interactive Grafana monitoring dashboard visualizing cluster memory, CPU, and network I/O",
          "Configure alert rules notifying on elevated container error rates and pod restarts"
        ],
        deliverable: "Live Grafana dashboard monitoring cluster resources and application health",
        checkpoint: "Week 10 Checkpoint: Prometheus and Grafana monitoring stack deployed"
      },
      {
        week: 11,
        title: "Centralized Logging with Loki / ELK Stack",
        summary: "Aggregate distributed container stdout/stderr logs into searchable central repositories.",
        practicalActivities: [
          "Deploy Promtail/FluentBit daemonsets to collect logs across all cluster nodes and pods",
          "Query logs using LogQL in Grafana to investigate application crashes and trace error stacktraces",
          "Configure log retention and rotation policies to manage storage consumption"
        ],
        deliverable: "Centralized logging system allowing instant search across all cluster container logs",
        checkpoint: "Week 11 Checkpoint: Centralized logging stack active"
      },
      {
        week: 12,
        title: "Cloud & DevOps Capstone: Production Cloud-Native Platform",
        summary: "Build, provision, and deploy a complete microservices platform with IaC and automated CI/CD.",
        practicalActivities: [
          "Provision cloud infrastructure using modular Terraform with VPC, compute cluster, and databases",
          "Automate testing, container building, and deployment via GitHub Actions",
          "Verify high availability under simulated node failure and traffic spikes"
        ],
        deliverable: "Complete end-to-end cloud infrastructure repository with live deployed application",
        checkpoint: "Week 12 Checkpoint: Deployed production infrastructure on GitHub"
      },
      {
        week: 13,
        title: "Kubernetes Helm Package Management",
        summary: "Package, version, and deploy complex Kubernetes applications using Helm charts.",
        practicalActivities: [
          "Create a custom Helm chart parameterizing deployments, services, and ingress resources",
          "Manage environment-specific overrides (values-dev.yaml vs values-prod.yaml)",
          "Publish Helm charts to a private or GitHub-hosted chart repository"
        ],
        deliverable: "Reusable Helm chart packaging multi-tier web application with values overrides",
        checkpoint: "Week 13 Checkpoint: Tested Helm chart repository on GitHub"
      },
      {
        week: 14,
        title: "Cloud Security, IAM Hardening & Secrets Management",
        summary: "Eliminate static secrets and implement automated security scanning across cloud pipelines.",
        practicalActivities: [
          "Integrate HashiCorp Vault or AWS Secrets Manager to inject runtime secrets dynamically",
          "Scan Terraform manifests for security misconfigurations using tfsec or Checkov",
          "Enforce least-privilege IAM roles and disable persistent access keys"
        ],
        deliverable: "Security audit report verifying zero hardcoded credentials and hardened IAM policies",
        checkpoint: "Week 14 Checkpoint: IaC security scanning integrated into CI"
      },
      {
        week: 15,
        title: "Site Reliability Engineering (SRE): SLOs, SLAs & Chaos Testing",
        summary: "Define service reliability targets and simulate outages to verify recovery playbooks.",
        practicalActivities: [
          "Define Service Level Indicators (SLIs) and Service Level Objectives (SLOs) for system availability",
          "Conduct Chaos Engineering experiments by killing random pods to verify cluster self-healing",
          "Draft incident post-mortem documentation detailing root causes and preventative remediations"
        ],
        deliverable: "SRE Reliability specification with Chaos experiment results and recovery playbooks",
        checkpoint: "Week 15 Checkpoint: SLO monitoring and Chaos testing report"
      },
      {
        week: 16,
        title: "Portfolio Polish, Infrastructure RFC & DevOps Walkthrough",
        summary: "Package infrastructure code, diagrams, and deployment pipelines for technical hiring managers.",
        practicalActivities: [
          "Author comprehensive README with architectural topology diagrams and cost estimations",
          "Record a video walkthrough explaining Terraform modules, CI/CD pipeline, and Kubernetes monitoring",
          "Prepare technical answers for DevOps interviews on Kubernetes networking, IaC, and zero-downtime deploys"
        ],
        deliverable: "Complete public DevOps portfolio repository with architecture diagrams and video tour",
        checkpoint: "Week 16 Checkpoint: Production DevOps showcase ready for job applications"
      }
    ]
  }
];

/**
 * Normalizes any career ID or user input into canonical stable ID
 */
export function normalizeCareerId(input) {
  // Unknown, empty, and undecided values must never silently become a real career.
  if (input === null || input === undefined) return null;
  const raw = String(input).trim();
  if (!raw) return null;
  const cleaned = raw.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (["notsure", "undecided", "none", "null", "undefined"].includes(cleaned)) return null;

  // Resolve exact canonical IDs and display names first.
  const exact = CAREER_DATABASE.find(c =>
    c.id.replace(/[^a-z0-9]/g, "") === cleaned ||
    c.displayName.toLowerCase().replace(/[^a-z0-9]/g, "") === cleaned ||
    c.title.toLowerCase().replace(/[^a-z0-9]/g, "") === cleaned
  );
  if (exact) return exact.id;

  // Explicit, narrow aliases. Do not infer careers from unrelated interests/subjects.
  const aliases = new Map([
    ["aiml", "career-ai-ml"], ["machinelearning", "career-ai-ml"], ["artificialintelligence", "career-ai-ml"],
    ["datascience", "career-data-science"], ["dataanalytics", "career-data-science"], ["dataanalyst", "career-data-science"],
    ["fullstack", "career-fullstack"], ["fullstackweb", "career-fullstack"],
    ["frontend", "career-frontend"], ["uiux", "career-frontend"],
    ["backend", "career-backend"], ["serverside", "career-backend"], ["apiengineer", "career-backend"],
    ["cybersecurity", "career-cybersecurity"], ["infosec", "career-cybersecurity"], ["socanalyst", "career-cybersecurity"],
    ["cloud", "career-cloud-devops"], ["devops", "career-cloud-devops"], ["sre", "career-cloud-devops"], ["infrastructureengineering", "career-cloud-devops"]
  ]);
  return aliases.get(cleaned) || null;
}

export const PreviewEngine = {
  normalizeCareerId(input) {
    return normalizeCareerId(input);
  },

  /**
   * Find career by ID or title (case-insensitive, normalized)
   */
  getCareerById(careerId) {
    const normalizedId = normalizeCareerId(careerId);
    if (!normalizedId) return null;
    return CAREER_DATABASE.find(c => c.id === normalizedId) || null;
  },

  /**
   * Calculate skill gap analysis for a given career and student skills
   */
  calculateSkillGaps(career, studentSkills = []) {
    const strengths = [];
    const inProgress = [];
    const criticalMissing = [];
    const secondaryMissing = [];
    const competitiveEdge = [];

    // Analyze existing student skills
    studentSkills.forEach(studentSkill => {
      const sLevel = studentSkill.level || "Beginner";
      const isRelevant = career.requiredSkills.some(req => {
        const reqLower = req.name.toLowerCase();
        const sLower = studentSkill.name.toLowerCase();
        return reqLower.includes(sLower) || sLower.includes(reqLower);
      });

      if (sLevel === "Advanced" || sLevel === "Intermediate") {
        strengths.push({
          name: studentSkill.name,
          level: sLevel,
          verdict: isRelevant
            ? `Directly applicable to ${career.displayName} workflows.`
            : `Solid engineering capability supporting overall technical maturity.`
        });
      } else {
        inProgress.push({
          name: studentSkill.name,
          level: sLevel,
          verdict: `Foundational syntax awareness. Ready for practical integration.`
        });
      }
    });

    // Analyze required skills of active role to detect gaps
    career.requiredSkills.forEach(req => {
      const reqLower = req.name.toLowerCase();
      const match = studentSkills.find(s => {
        const sLower = s.name.toLowerCase();
        return reqLower.includes(sLower) || sLower.includes(reqLower);
      });

      if (!match) {
        if (req.importance === "Critical") {
          criticalMissing.push({
            name: req.name,
            urgency: "High",
            reason: `Mandatory requirement for ${career.displayName}. Essential for technical evaluations.`,
            estimatedHoursToAcquire: req.defaultHours || 20
          });
        } else if (req.importance === "High") {
          secondaryMissing.push({
            name: req.name,
            urgency: "Medium",
            reason: `Standard expectation in production ${career.displayName} engineering teams.`,
            estimatedHoursToAcquire: req.defaultHours || 15
          });
        } else {
          competitiveEdge.push({
            name: req.name,
            urgency: "Bonus",
            reason: `Differentiator that elevates applicants in ${career.displayName} interviews.`,
            estimatedHoursToAcquire: req.defaultHours || 15
          });
        }
      } else if (match.level === "Beginner" && req.importance === "Critical") {
        secondaryMissing.push({
          name: `${req.name} (Advancement to Intermediate)`,
          urgency: "Medium",
          reason: `Currently at Beginner level; ${career.displayName} roles demand independent implementation fluency.`,
          estimatedHoursToAcquire: 12
        });
      }
    });

    if (criticalMissing.length === 0) {
      criticalMissing.push({
        name: `${career.displayName} Production Architecture & System Design`,
        urgency: "High",
        reason: "Transition from local code exercises to distributed production reliability.",
        estimatedHoursToAcquire: 20
      });
    }

    return {
      targetRole: career.displayName,
      strengths,
      inProgress,
      criticalMissing,
      secondaryMissing,
      competitiveEdge
    };
  },

  /**
   * Build progressive milestone roadmap for a career, target timeline, and weekly hours
   */
  buildProgressiveRoadmap(career, targetTimeline = "3 Months Semester", weeklyHours = 10) {
    const hours = Number(weeklyHours) || 10;
    let totalWeeks = 8;
    const tl = String(targetTimeline).toLowerCase();
    if (tl.includes("1 month")) totalWeeks = 4;
    else if (tl.includes("3 month")) totalWeeks = 8;
    else if (tl.includes("6 month")) totalWeeks = 12;
    else if (tl.includes("12 month")) totalWeeks = 16;

    const fullCurriculum = career.curriculum || [];
    const sliced = fullCurriculum.slice(0, totalWeeks);

    const milestones = sliced.map((m, idx) => ({
      week: idx + 1,
      title: m.title,
      priority: idx < 4 ? "High" : (idx < 8 ? "High" : "Medium"),
      estimatedHours: hours,
      summary: m.summary,
      practicalActivities: m.practicalActivities || [],
      deliverable: m.deliverable || `Deliverable for Week ${idx + 1}`,
      checkpoint: m.checkpoint || `Week ${idx + 1} Checkpoint: Code committed to GitHub`
    }));

    return {
      totalWeeks,
      weeklyHours: hours,
      targetTimeline: String(targetTimeline || "3 Months Semester"),
      milestones
    };
  },

  /**
   * Recalculate all career-dependent fields when the selected career changes
   * without modifying original career recommendations
   */
  recalculateForCareer(profile, careerId) {
    const career = this.getCareerById(careerId);
    if (!career) return null;

    const skills = profile.technicalSkills || profile.skills || [];
    const weeklyHours = Number(profile.weeklyLearningHours || profile.weeklyHours) || 10;
    const targetTimeline = profile.targetTimeline || "3 Months Semester";

    const gapsAnalysis = this.calculateSkillGaps(career, skills);
    const roadmap = this.buildProgressiveRoadmap(career, targetTimeline, weeklyHours);

    // Compute readiness score for this specific career
    const totalReqCount = career.requiredSkills.length;
    let earnedWeight = 0;
    skills.forEach(s => {
      const isRelevant = career.requiredSkills.some(req => {
        const reqLower = req.name.toLowerCase();
        const sLower = (s.name || s).toLowerCase();
        return reqLower.includes(sLower) || sLower.includes(reqLower);
      });
      if (isRelevant) {
        const lvl = (s.level || "Intermediate").toLowerCase();
        if (lvl === "advanced") earnedWeight += 1.0;
        else if (lvl === "intermediate") earnedWeight += 0.75;
        else earnedWeight += 0.4;
        if (s.verified) earnedWeight += 0.15;
      }
    });

    const calculatedScore = Math.min(94, Math.max(45, Math.round((earnedWeight / Math.max(totalReqCount, 4)) * 65) + 25));

    const nextBestAction = {
      headline: `Kickoff Week 1: ${roadmap.milestones[0]?.title || "Foundations"}`,
      actionType: "Hands-on Exercise",
      estimatedMinutes: Math.min(60, weeklyHours * 6),
      description: `Complete your initial environment calibration and practical tasks for ${career.displayName}.`,
      ctaText: "Begin Week 1 Milestone"
    };

    return {
      id: career.id,
      activeCareerId: career.id,
      displayName: career.displayName,
      title: career.displayName,
      activeCareerTitle: career.displayName,
      tagline: career.tagline,
      description: career.description,
      requiredSkills: career.requiredSkills,
      skillCategories: career.skillCategories,
      growthOutlook: career.growthOutlook,
      entryRoles: career.entryRoles,
      marketSalaryRange: career.marketSalaryRange,
      skillAnalysis: {
        overallReadinessScore: calculatedScore,
        readinessTier: calculatedScore >= 80 ? "Job-Ready" : (calculatedScore >= 65 ? "Emerging" : "Foundational"),
        evaluatedCount: skills.length,
        strengths: gapsAnalysis.strengths,
        inProgress: gapsAnalysis.inProgress
      },
      skillGaps: gapsAnalysis,
      learningRoadmap: roadmap,
      projectRecommendations: career.projects || [],
      nextBestAction
    };
  },

  /**
   * Deterministically calculate initial career recommendations, skill-gap analysis,
   * and personalized weekly roadmap based on the student's profile.
   * 
   * Semantic Rule:
   * When desiredCareerId is "not_sure", activeCareerId remains null until the student
   * explicitly selects an active career track.
   */
  generatePreviewPlan(profile) {
    const education = profile.educationLevel || profile.education || "University Student";
    const fieldOfStudy = profile.fieldOfStudy || "Computer Science";
    const rawInterests = profile.interests || [];
    const skills = profile.technicalSkills || profile.skills || [];
    const desiredCareer = profile.desiredCareerId ?? profile.desiredCareer ?? "not_sure";
    const weeklyHours = Number(profile.weeklyLearningHours || profile.weeklyHours) || 10;
    const targetTimeline = profile.targetTimeline || "3 Months Semester";

    // Convert interests to string array
    const studentInterests = Array.isArray(rawInterests)
      ? rawInterests.map(i => String(i).trim())
      : String(rawInterests).split(",").map(i => i.trim()).filter(Boolean);

    const studentSkillNames = skills.map(s => (s.name || s).toLowerCase().trim());
    const desiredCareerText = String(desiredCareer).trim().toLowerCase();
    const isUndecided = !desiredCareerText ||
      ["not_sure", "not sure", "undecided", "none", "null", "undefined"].includes(desiredCareerText);

    // Collect related careers from student's expressed interests
    const interestCareerAffinity = {};
    studentInterests.forEach(interest => {
      const related = getRelatedCareersForInterest(interest);
      related.forEach(cId => {
        if (!interestCareerAffinity[cId]) interestCareerAffinity[cId] = [];
        interestCareerAffinity[cId].push(interest);
      });
    });

    // Score every career in the database
    const scoredCareers = CAREER_DATABASE.map(career => {
      let score = 50;
      const matchedInterests = interestCareerAffinity[career.id] || [];
      const matchedSkills = [];

      // Interest synergy (+24 per related interest)
      score += matchedInterests.length * 24;

      // Also check career's internal keywords against interests
      career.interestKeywords.forEach(keyword => {
        studentInterests.forEach(si => {
          if (si.toLowerCase().includes(keyword) || keyword.includes(si.toLowerCase())) {
            score += 12;
          }
        });
      });

      // Technical skills overlap
      career.requiredSkills.forEach(req => {
        const reqLower = req.name.toLowerCase();
        const found = skills.find(s => {
          const sName = (s.name || s).toLowerCase();
          return reqLower.includes(sName) || sName.includes(reqLower);
        });
        if (found) {
          matchedSkills.push(found.name || found);
          const lvl = (found.level || "Intermediate").toLowerCase();
          score += lvl === "advanced" ? 18 : (lvl === "intermediate" ? 12 : 6);
          if (found.verified) score += 6;
        }
      });

      // Desired role prioritization
      if (!isUndecided) {
        const canonicalDesired = normalizeCareerId(desiredCareer);
        if (career.id === canonicalDesired) {
          score += 45;
        }
      }

      const finalScore = Math.min(98, Math.max(62, score));

      // Construct transparent rationale
      let whyItMatches = "";
      if (matchedInterests.length > 0 && matchedSkills.length > 0) {
        whyItMatches = `Directly aligns with your selected interest in ${matchedInterests.join(" & ")} and demonstrates foundational strength in ${matchedSkills.slice(0, 2).join(" & ")}.`;
      } else if (matchedInterests.length > 0) {
        whyItMatches = `Recommended based on your interest in ${matchedInterests.join(" & ")}, providing a structured curriculum to build industry readiness.`;
      } else if (matchedSkills.length > 0) {
        whyItMatches = `Leverages your demonstrated capabilities in ${matchedSkills.slice(0, 3).join(", ")}, expanding into specialized ${career.displayName} competencies.`;
      } else {
        whyItMatches = `Recommended as an industry-standard career path for ${education} students in ${fieldOfStudy}.`;
      }

      return {
        id: career.id,
        displayName: career.displayName,
        title: career.displayName,
        tagline: career.tagline,
        matchScore: finalScore,
        description: career.description,
        whyItMatches,
        whyRecommended: whyItMatches,
        requiredSkills: career.requiredSkills,
        skillCategories: career.skillCategories,
        growthOutlook: career.growthOutlook,
        entryRoles: career.entryRoles,
        marketSalaryRange: career.marketSalaryRange,
        projects: career.projects
      };
    });

    // Sort descending by match score
    scoredCareers.sort((a, b) => b.matchScore - a.matchScore);

    // Top 3 recommendations
    const top3Careers = scoredCareers.slice(0, 3);

    if (isUndecided) {
      // Student chose "Not Sure" -> DO NOT assign active career!
      return {
        success: true,
        isPreviewMode: true,
        previewLabel: "Personalized Roadmap Preview — Rule-based, not AI-generated.",
        aiProviderNotice: "Live AI integration is pending approval of a suitable provider. Currently displaying a deterministic, transparent rules-based preview based on your submitted profile inputs.",
        generatedAt: new Date().toISOString(),
        studentSummary: {
          education,
          fieldOfStudy,
          targetRole: null,
          skillsCount: skills.length,
          interestsCount: studentInterests.length
        },
        recommendedCareers: top3Careers,
        careerRecommendations: top3Careers,
        activeCareerId: null,
        selectedCareer: null,
        activeCareerTitle: null,
        displayName: null,
        title: null,
        skillAnalysis: {
          overallReadinessScore: 50,
          readinessTier: "Foundational",
          evaluatedCount: skills.length,
          strengths: skills.map(s => ({ name: s.name, level: s.level, verdict: "Demonstrated profile capability" })),
          inProgress: []
        },
        skillGaps: null,
        learningRoadmap: null,
        projectRecommendations: [],
        nextBestAction: {
          headline: "Select your preferred career track",
          description: "Review your top 3 recommended career pathways in Career Explorer and choose an active track to generate your personalized roadmap.",
          ctaText: "Explore Paths 🧭",
          actionType: "Track Selection",
          estimatedMinutes: 5
        },
        disclaimer: "Personalized Roadmap Preview — Rule-based, not AI-generated. Live AI integration is pending approval of a suitable provider. Recommendations reflect structured curriculum matching guidelines."
      };
    }

    // Explicit career chosen
    const canonicalDesired = normalizeCareerId(desiredCareer);
    const activeCareer = canonicalDesired ? PreviewEngine.getCareerById(canonicalDesired) : null;
    if (!activeCareer) {
      throw new Error(`Unsupported desired career track: ${String(desiredCareer)}`);
    }
    const calculated = this.recalculateForCareer(profile, activeCareer.id);

    return {
      success: true,
      isPreviewMode: true,
      previewLabel: "Personalized Roadmap Preview — Rule-based, not AI-generated.",
      aiProviderNotice: "Live AI integration is pending approval of a suitable provider. Currently displaying a deterministic, transparent rules-based preview based on your submitted profile inputs.",
      generatedAt: new Date().toISOString(),
      studentSummary: {
        education,
        fieldOfStudy,
        targetRole: activeCareer.displayName,
        skillsCount: skills.length
      },
      recommendedCareers: top3Careers,
      careerRecommendations: top3Careers,
      activeCareerId: activeCareer.id,
      selectedCareer: activeCareer,
      ...calculated,
      disclaimer: "Personalized Roadmap Preview — Rule-based, not AI-generated. Live AI integration is pending approval of a suitable provider. Recommendations reflect structured curriculum matching guidelines."
    };
  }
};
