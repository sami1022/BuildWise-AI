const demoData = {
  "software-engineer": {
    roleTitle: "Software Engineer (Fullstack)",
    roleDescription: "Builds responsive, high-performance web applications from user interfaces to database models and server integrations.",
    skillsAssessment: [
      { name: "HTML5 & CSS3", category: "Frontend", level: 5, description: "Semantic markup, CSS Grid/Flexbox, transitions, variables, responsive layout design." },
      { name: "JavaScript (ES6+)", category: "Frontend", level: 4, description: "Asynchronous programming, closures, event loop, DOM API, fetch, storage mechanisms." },
      { name: "React or Vue.js", category: "Frontend", level: 4, description: "Component state lifecycle, hooks, routing, virtual DOM, and centralized state management." },
      { name: "Node.js & Express", category: "Backend", level: 3, description: "Event-driven architecture, middleware routing, server-side template engines, RESTful architectures." },
      { name: "Databases (SQL/NoSQL)", category: "Backend", level: 3, description: "Schema designs, migrations, querying, indexing, and object-relational mapping (ORM) usage." },
      { name: "Git & Version Control", category: "Tools", level: 4, description: "Branching workflows, resolving merge conflicts, staging, stash, and repository integrations." },
      { name: "Testing (Jest/Cypress)", category: "Tools", level: 3, description: "Unit assertions, testing visual render trees, API mock testing, and E2E simulation paths." },
      { name: "Docker & CI/CD", category: "DevOps", level: 2, description: "Containerization, image configurations, deployment runners, and GitHub Actions pipelines." }
    ],
    roadmap: [
      {
        phaseTitle: "Phase 1: Advanced Frontend & Responsive Layouts",
        duration: "3-4 weeks",
        modules: [
          {
            id: "se-m1",
            title: "Semantic HTML & Responsive CSS Design System",
            description: "Master modern layout tools like CSS Grid and Flexbox, design custom utility variables, and implement responsive structures without external frameworks.",
            duration: "1 week",
            resources: [
              { name: "MDN CSS Grid Guide", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout" },
              { name: "CSS Tricks Guide to Flexbox", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/" }
            ]
          },
          {
            id: "se-m2",
            title: "Asynchronous JS, Fetch, & Web APIs",
            description: "Deep dive into Event Loop, Promises, Async/Await syntax, fetching data from APIs, and working with Client-side storage (localStorage, sessionStorage).",
            duration: "1 week",
            resources: [
              { name: "JavaScript Info - Promises, async/await", url: "https://javascript.info/async" },
              { name: "Eloquent JavaScript - HTTP and Forms", url: "https://eloquentjavascript.net/18_http.html" }
            ]
          },
          {
            id: "se-m3",
            title: "Modern React Concepts & State Management",
            description: "Build robust modular user interfaces. Master JSX, functional components, standard React Hooks (useState, useEffect, useMemo, useContext), and custom hooks.",
            duration: "2 weeks",
            resources: [
              { name: "React Documentation (New)", url: "https://react.dev/" },
              { name: "React Beta Roadmap - Hooks", url: "https://react.dev/reference/react" }
            ]
          }
        ]
      },
      {
        phaseTitle: "Phase 2: Backend Architecture & APIs",
        duration: "4 weeks",
        modules: [
          {
            id: "se-m4",
            title: "RESTful Server APIs with Node.js & Express",
            description: "Understand node runtime, creating an HTTP server, routing middlewares, error-handling middleware, request validation, and environment configuration.",
            duration: "2 weeks",
            resources: [
              { name: "ExpressJS Guide - Routing", url: "https://expressjs.com/en/guide/routing.html" },
              { name: "Node.js Dev Guides", url: "https://nodejs.org/en/learn" }
            ]
          },
          {
            id: "se-m5",
            title: "Relational and NoSQL Databases",
            description: "Design relational database schemas in PostgreSQL, write optimized SQL queries, and implement NoSQL schemas using MongoDB and Mongoose.",
            duration: "2 weeks",
            resources: [
              { name: "PostgreSQL Tutorial for Beginners", url: "https://www.postgresqltutorial.com/" },
              { name: "MongoDB University - Basic CRUD", url: "https://learn.mongodb.com/" }
            ]
          }
        ]
      },
      {
        phaseTitle: "Phase 3: Production Deployment & Deployment Pipelines",
        duration: "2 weeks",
        modules: [
          {
            id: "se-m6",
            title: "Application Containerization with Docker",
            description: "Understand containerized runtimes. Write Dockerfiles for frontend build systems and backend runtimes, and build multi-container orchestrations with Docker Compose.",
            duration: "1 week",
            resources: [
              { name: "Docker Curriculum", url: "https://docker-curriculum.com/" }
            ]
          },
          {
            id: "se-m7",
            title: "CI/CD & Cloud Hosting Integration",
            description: "Configure GitHub Actions pipelines for linting, automated unit test validation, and continuous deployment to platforms like Render, Vercel, or AWS ECS.",
            duration: "1 week",
            resources: [
              { name: "GitHub Actions Starter Workflows", url: "https://github.com/features/actions" },
              { name: "Vercel Deploy Guidelines", url: "https://vercel.com/docs" }
            ]
          }
        ]
      }
    ],
    projects: [
      {
        title: "SaaS Dev Analytics Dashboard",
        difficulty: "Intermediate",
        techStack: ["React.js", "Chart.js", "Express.js", "MongoDB", "TailwindCSS"],
        description: "An analytics web application that visualizes developer productivity metrics by integrating directly with mockup GitHub event logs. Includes dynamic charts, filters, and user team management.",
        userStories: [
          "As a manager, I want to see visual breakdown charts of git commits, pull requests, and review rates.",
          "As a developer, I want to connect my profile and log daily study/work metrics to visualize my learning progress.",
          "As an admin, I want to change team roles and update organization profiles."
        ],
        milestones: [
          "Milestone 1: Setup React SPA UI with clean layout dashboard using Mock graphs.",
          "Milestone 2: Design REST API routes for metrics ingestion and user authentication.",
          "Milestone 3: Connect MongoDB and aggregate data for weekly/monthly analytics summaries.",
          "Milestone 4: Write clean Readme and deploy live client and server versions."
        ],
        portfolioTips: "Discuss how you optimized database aggregation queries using MongoDB lookup pipelines to ensure sub-100ms API response times."
      },
      {
        title: "Real-time Collaborative Markdown Editor",
        difficulty: "Advanced",
        techStack: ["React.js", "Socket.io", "Node.js", "Redis", "Docker"],
        description: "A collaborative browser-based markdown editor that supports real-time editing from multiple clients, visualizes formatted preview side-by-side, and offers secure, sharable workspace links.",
        userStories: [
          "As an editor, I want to edit a markdown document synchronously and see changes made by other editors instantly.",
          "As a writer, I want to see a live visual HTML rendering side-by-side with my raw markdown code.",
          "As a visitor, I want to click a share link to join a collaborative editing room without signup."
        ],
        milestones: [
          "Milestone 1: Implement visual Markdown preview parser using JS library.",
          "Milestone 2: Establish Socket.io connection on Node backend to broadcast text edits to active rooms.",
          "Milestone 3: Add Redis caching to persist active editor document states in memory for instant delivery.",
          "Milestone 4: Deploy editor containerized on Docker with custom multi-stage setups."
        ],
        portfolioTips: "Highlight how you resolved document text state conflicts using Conflict-free Replicated Data Types (CRDTs) or debounced operation broadcasting."
      },
      {
        title: "Modern REST API Gateway with API Rate Limiting",
        difficulty: "Advanced",
        techStack: ["Node.js", "Express.js", "Redis", "TypeScript", "Jest"],
        description: "A secure, robust backend proxy gateway that routes request parameters to distinct sub-microservices, tracks usage quotas per client key, and limits overflow traffic dynamically with Redis token buckets.",
        userStories: [
          "As a service administrator, I want to rate limit requests from API keys to 100 requests per minute.",
          "As an API consumer, I want to receive standard headers outlining my remaining API quota limits.",
          "As a system engineer, I want the gateway to transparently route paths directly to microservices with minimum latency overhead."
        ],
        milestones: [
          "Milestone 1: Build robust TypeScript Express server proxying inbound requests to targets.",
          "Milestone 2: Construct token bucket rate limiting middleware utilizing Redis commands.",
          "Milestone 3: Write comprehensive unit test suite matching edge-case token decay times.",
          "Milestone 4: Document route structures, error codes, and speed statistics in API documentation."
        ],
        portfolioTips: "Describe how you managed asynchronous Redis connection pools and optimized latency to keep gateway overhead under 3 milliseconds."
      }
    ]
  },
  "data-scientist": {
    roleTitle: "Data Scientist",
    roleDescription: "Unlocks actionable insights from complex datasets using statistics, statistical modeling, machine learning pipelines, and engaging data visualization.",
    skillsAssessment: [
      { name: "Python (Pandas, NumPy)", category: "Core Data", level: 5, description: "Vectorized arithmetic, database alignment, cleaning, and multidimensional matrix indexing." },
      { name: "SQL & Query Optimization", category: "Core Data", level: 4, description: "Window functions, common table expressions, join planning, and performance indexing." },
      { name: "Statistics & Probability", category: "Core Math", level: 4, description: "Hypothesis testing, distributions, regression coefficients, and A/B test parameter design." },
      { name: "Machine Learning (Scikit-Learn)", category: "Modeling", level: 3, description: "Feature scaling, hyperparameter cross-validation, categorization pipelines, and custom transformers." },
      { name: "Deep Learning (TensorFlow/PyTorch)", category: "Modeling", level: 2, description: "Designing tensor dimensions, activation selection, backpropagation tuning, and custom loops." },
      { name: "Data Visualization (Seaborn/Plotly)", category: "Reporting", level: 4, description: "Constructing multi-faceted charts, clean charts, interactive dashboards, and color theory design." },
      { name: "Data Warehousing (BigQuery/Snowflake)", category: "Engineering", level: 2, description: "Building data pipelines, scheduling ETL routines, partitioning data, and cost management." }
    ],
    roadmap: [
      {
        phaseTitle: "Phase 1: Foundations of Data Ingestion & Engineering",
        duration: "4 weeks",
        modules: [
          {
            id: "ds-m1",
            title: "Advanced SQL for Data Analytics",
            description: "Learn write-efficient queries to clean, transform, and aggregate data. Master SQL Window functions, complex JOINs, CTEs, and query execution plans.",
            duration: "2 weeks",
            resources: [
              { name: "Kaggle SQL Courses", url: "https://www.kaggle.com/learn/intro-to-sql" },
              { name: "Mode Analytics Intermediate SQL", url: "https://mode.com/sql-tutorial/" }
            ]
          },
          {
            id: "ds-m2",
            title: "Scientific Python & Numerical Wrangling",
            description: "Deep dive into NumPy arrays, Pandas dataframes, indexing, cleaning missing variables, masking, merging datasets, and writing performant vectorized operations.",
            duration: "2 weeks",
            resources: [
              { name: "Python for Data Analysis Book (Free)", url: "https://wesmckinney.com/book/" },
              { name: "Pandas User Guide", url: "https://pandas.pydata.org/docs/user_guide/index.html" }
            ]
          }
        ]
      },
      {
        phaseTitle: "Phase 2: Predictive Modeling & Advanced Statistics",
        duration: "5 weeks",
        modules: [
          {
            id: "ds-m3",
            title: "Applied Probability & A/B Testing",
            description: "Review hypothesis testing, p-values, central limit theorem, statistical power, Type I/II errors, and configuring controlled online experiments (A/B testing).",
            duration: "2 weeks",
            resources: [
              { name: "OpenIntro Statistics (Free Text)", url: "https://www.openintro.org/book/os/" }
            ]
          },
          {
            id: "ds-m4",
            title: "Supervised and Unsupervised Learning Pipelines",
            description: "Implement regression models, classifiers (Random Forest, SVM), clustering algorithms (K-Means, DBSCAN) and build validation pipelines using Scikit-Learn.",
            duration: "3 weeks",
            resources: [
              { name: "Scikit-Learn User Guide", url: "https://scikit-learn.org/stable/user_guide.html" },
              { name: "StatQuest Machine Learning Video Index", url: "https://statquest.org/video-index/" }
            ]
          }
        ]
      },
      {
        phaseTitle: "Phase 3: Production ML & Visual Storytelling",
        duration: "3 weeks",
        modules: [
          {
            id: "ds-m5",
            title: "Interactive Visualization & Dashboards",
            description: "Translate complex models to web representations using Streamlit, Dash, or Plotly. Focus on UX principles for decision-makers.",
            duration: "1 week",
            resources: [
              { name: "Streamlit Documentation", url: "https://docs.streamlit.io/" }
            ]
          },
          {
            id: "ds-m6",
            title: "Model Deployment & ML APIs",
            description: "Package machine learning models using FastAPI or Flask, containerize using Docker, and host as low-latency prediction endpoints.",
            duration: "2 weeks",
            resources: [
              { name: "FastAPI Tutorial", url: "https://fastapi.tiangolo.com/tutorial/" }
            ]
          }
        ]
      }
    ],
    projects: [
      {
        title: "Predictive Customer Churn Analysis Pipeline",
        difficulty: "Intermediate",
        techStack: ["Python", "Pandas", "Scikit-Learn", "Matplotlib", "FastAPI"],
        description: "An end-to-end data science project analyzing customer subscription transactions, defining churn indicators, training a predictive classifier, and serving real-time predictions via a clean REST API.",
        userStories: [
          "As an analyst, I want to visualize which variables (e.g., tenure, ticket count) correlate highest with customer churn.",
          "As a business operations lead, I want to upload a CSV of active customers and download predictive churn probabilities.",
          "As an engineer, I want to submit a single user ID via API and receive a classification decision within 50ms."
        ],
        milestones: [
          "Milestone 1: Complete Exploratory Data Analysis (EDA) in Jupyter Notebook with detailed visualizations.",
          "Milestone 2: Implement cleaning, feature scaling, encoding, and train a Random Forest model.",
          "Milestone 3: Optimize hyperparameters using Grid Search cross-validation and document ROC-AUC curves.",
          "Milestone 4: Save model artifact using joblib and wrap inside a FastAPI framework with API docs."
        ],
        portfolioTips: "Highlight how you resolved dataset class imbalance (e.g., only 10% churned users) using SMOTE or custom weight adjustments to improve predictive recall by 25%."
      },
      {
        title: "Interactive Real Estate Valuations Platform",
        difficulty: "Advanced",
        techStack: ["Python", "XGBoost", "Streamlit", "Plotly", "PostgreSQL"],
        description: "A beautiful, interactive geographic data application that models housing sales data, trains a gradient-boosted spatial regressor, and visualizes price predictions on interactive coordinate maps.",
        userStories: [
          "As a homebuyer, I want to move sliders for rooms, square footage, and zip code to receive an instant home price estimate.",
          "As an investor, I want to view a map overlay showing neighborhoods color-coded by average price per square foot.",
          "As a database manager, I want to ingest housing sale transaction feeds directly into a structured database backend."
        ],
        milestones: [
          "Milestone 1: Design database schema and load housing record logs.",
          "Milestone 2: Train an XGBoost regression model with spatial coordinates and postal features.",
          "Milestone 3: Build interactive web view with Streamlit, embedding custom Plotly map overlays.",
          "Milestone 4: Containerize application to run seamlessly on cloud services."
        ],
        portfolioTips: "Explain your feature engineering decisions, such as computing distance metrics to transit stations and city center landmarks to boost precision."
      },
      {
        title: "AI-Powered Text Classification Engine",
        difficulty: "Advanced",
        techStack: ["Python", "PyTorch", "Hugging Face", "FastAPI", "Docker"],
        description: "A machine learning pipeline that fine-tunes a pre-trained transformer model (e.g., DistilBERT) to classify support ticket messages into custom categories, complete with model monitoring metrics.",
        userStories: [
          "As a support lead, I want inbound support tickets automatically triaged into Technical, Billing, or Sales queues.",
          "As an ML developer, I want to track training and validation loss curves in a central location.",
          "As a developer, I want to submit a text block and get classification categories with confidence scores."
        ],
        milestones: [
          "Milestone 1: Perform tokenization, padding, and build PyTorch Dataset loader.",
          "Milestone 2: Fine-tune Hugging Face transformer on text classification corpus.",
          "Milestone 3: Write robust prediction API using FastAPI with data validation.",
          "Milestone 4: Write comprehensive Docker configuration optimizing model loading sizes."
        ],
        portfolioTips: "Discuss how you optimized memory footprint by implementing FP16 precision training and quantization, reducing model size by 50% without loss of accuracy."
      }
    ]
  },
  "cybersecurity-analyst": {
    roleTitle: "Cybersecurity Analyst",
    roleDescription: "Secures organization networks, performs threat hunting, implements defensive configuration controls, and performs log analysis.",
    skillsAssessment: [
      { name: "Networking Fundamentals", category: "Core Tech", level: 5, description: "OSI model, TCP/IP handshake, subnetting, DNS operations, and routing protocols." },
      { name: "Linux Administration", category: "Core Tech", level: 4, description: "Permissions management, bash scripting, log management, process signals, and systemd configurations." },
      { name: "Log Analysis & SIEM", category: "Operations", level: 3, description: "Writing queries, parsing syslogs, identifying outliers, and correlating network traces." },
      { name: "Vulnerability Scanning", category: "Assessment", level: 4, description: "Configuring scanning filters, interpreting vulnerability CVSS grades, and mitigation planning." },
      { name: "Incident Response", category: "Operations", level: 3, description: "Understanding phases of triage, payload containment, memory forensics, and indicator logging." },
      { name: "Penetration Testing", category: "Assessment", level: 2, description: "Using security suites (Nmap, Wireshark, Metasploit) to inspect active networks." },
      { name: "Security Compliance", category: "Compliance", level: 3, description: "Reviewing system configurations against standards (ISO 27001, SOC 2, NIST frameworks)." }
    ],
    roadmap: [
      {
        phaseTitle: "Phase 1: Network Defenses & Linux Controls",
        duration: "4 weeks",
        modules: [
          {
            id: "cy-m1",
            title: "Network Security Architecture & Traffic Analysis",
            description: "Deep dive into routers, firewalls, and subnets. Master network capture analysis using Wireshark, identifying suspicious TCP streams, DNS queries, and data exfiltration.",
            duration: "2 weeks",
            resources: [
              { name: "Wireshark User Guide", url: "https://www.wireshark.org/docs/" },
              { name: "NIST Networking Principles", url: "https://www.nist.gov/" }
            ]
          },
          {
            id: "cy-m2",
            title: "Linux Command Line, Security & Scripting",
            description: "Master bash commands, directory structures, user groups, file permissions (chmod/chown), checking active processes, auditing user access logs, and writing scripts to automate audits.",
            duration: "2 weeks",
            resources: [
              { name: "Linux Journey (Free Lessons)", url: "https://linuxjourney.com/" }
            ]
          }
        ]
      },
      {
        phaseTitle: "Phase 2: Security Information & Incident Management",
        duration: "4 weeks",
        modules: [
          {
            id: "cy-m3",
            title: "SIEM & Auditing Syslog Feeds",
            description: "Setup log index engines. Write custom parsing rules for server system logs, authentication trackers, and web logs using ELK Stack (Elasticsearch, Logstash, Kibana) or Splunk.",
            duration: "2 weeks",
            resources: [
              { name: "Elastic security documentation", url: "https://www.elastic.co/security" }
            ]
          },
          {
            id: "cy-m4",
            title: "Vulnerability Assessments & Attack Vector Analysis",
            description: "Understand common attack styles (OWASP Top 10, SQLi, XSS). Run network level scans, evaluate vulnerability severity levels, and draft remediation recommendations.",
            duration: "2 weeks",
            resources: [
              { name: "OWASP Top 10 Project Portal", url: "https://owasp.org/www-project-top-ten/" },
              { name: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" }
            ]
          }
        ]
      },
      {
        phaseTitle: "Phase 3: Digital Forensics & IR Frameworks",
        duration: "3 weeks",
        modules: [
          {
            id: "cy-m5",
            title: "Incident Response Playbooks & Containment",
            description: "Understand standard incident response workflows (NIST SP 800-61). Develop procedures for isolating infected server hosts, preserving memory dumps, and extracting IOCs.",
            duration: "2 weeks",
            resources: [
              { name: "NIST Computer Security Incident Handling Guide", url: "https://csrc.nist.gov/publications/detail/sp/800-61/rev-2/final" }
            ]
          },
          {
            id: "cy-m6",
            title: "Security Compliance Audits",
            description: "Learn to audit systems against SOC2 controls and CIS benchmarks. Write checklist validations for local operating systems and databases.",
            duration: "1 week",
            resources: [
              { name: "CIS Benchmarks Free Download", url: "https://www.cisecurity.org/cis-benchmarks" }
            ]
          }
        ]
      }
    ],
    projects: [
      {
        title: "Automated Host-Based Intrusion Audit Script",
        difficulty: "Intermediate",
        techStack: ["Bash Scripting", "Linux Security APIs", "Cron", "Syslog", "Regex"],
        description: "A custom bash shell script that schedules hourly system status audits on a target Linux server, scans active processes for unauthorized users, verifies file permissions on sensitive config paths, and parses login feeds for brute-force patterns.",
        userStories: [
          "As a server administrator, I want to receive an email alert whenever an unauthorized SSH login succeeds.",
          "As an audit manager, I want a daily text report summarizing changed file hashes on /etc/passwd.",
          "As a security specialist, I want the utility to isolate host execution paths of unrecognized background processes."
        ],
        milestones: [
          "Milestone 1: Write file integrity tracking functions storing sha256 checksum maps of system paths.",
          "Milestone 2: Build authorization monitors scanning active logs for repeated failed password attempts.",
          "Milestone 3: Implement cron scheduling and standard syslog alerting protocols.",
          "Milestone 4: Package script inside target Linux installer and test against simulated brute-force payloads."
        ],
        portfolioTips: "Describe how your script tracks modified system state files and runs with restricted sudo profiles, minimizing risk to core server utilities."
      },
      {
        title: "Elasticsearch Log Parser & Attack Indicator Board",
        difficulty: "Advanced",
        techStack: ["ELK Stack", "Docker", "Python (Log Gen)", "Kibana Dashboard"],
        description: "A centralized security monitoring lab that leverages Docker Compose to configure Elasticsearch, Logstash, and Kibana. Logs are generated from a mock client script containing indicators of active web attacks (e.g., SQL injections, XSS), parsed, and visualized.",
        userStories: [
          "As an analyst, I want a single Kibana dashboard showing a live counter of SQL injection signatures.",
          "As a responder, I want to filter event sequences by source IP address to map attack timelines.",
          "As a systems designer, I want Logstash to parse client logs and map payload fields into structured keys."
        ],
        milestones: [
          "Milestone 1: Write Docker Compose file configuring Elasticsearch and Kibana networks.",
          "Milestone 2: Configure Logstash filters with grok regex patterns to parse access logs.",
          "Milestone 3: Write mock web attacker script injecting OWASP Top 10 patterns into logs.",
          "Milestone 4: Design high-quality Kibana security dashboard with metric lists and source maps."
        ],
        portfolioTips: "Highlight how you created custom Grok patterns in Logstash to convert raw strings into structured JSON, speeding up Elasticsearch queries."
      },
      {
        title: "Vulnerability Scanning Lab & Patch Report Pipeline",
        difficulty: "Advanced",
        techStack: ["Nmap", "OpenVAS / Greenbone", "Docker", "Markdown Reporting"],
        description: "A localized vulnerability management project. Set up a Docker test network containing legacy, vulnerable web targets, run automated vulnerability scans, isolate target severity rankings, and write a professional patch report.",
        userStories: [
          "As a developer, I want to view a formatted list of dependencies on my web app that have critical CVEs.",
          "As an executive, I want to see a summary slide of high vs low severity threats across the lab system.",
          "As a network architect, I want suggested configuration updates to close exposed ports."
        ],
        milestones: [
          "Milestone 1: Deploy legacy mock web server container with known vulnerability parameters.",
          "Milestone 2: Configure scan tasks targeted at the mock system's network IP addresses.",
          "Milestone 3: Interpret vulnerabilities, filter true threats from false positives, and compile reports.",
          "Milestone 4: Write technical script patches to update system libraries and re-run scans to verify fixes."
        ],
        portfolioTips: "Present this project as a corporate vulnerability assessment PDF report detailing risk scoring (CVSS v3), business impacts, and concrete remediation steps."
      }
    ]
  },
  "cloud-engineer": {
    roleTitle: "Cloud Infrastructure Engineer",
    roleDescription: "Architects scalable cloud topologies, automates resources using Infrastructure as Code (IaC), manages virtual networks, and secures services.",
    skillsAssessment: [
      { name: "Cloud Platforms (AWS/GCP)", category: "Core Infrastructure", level: 4, description: "Provisioning instances, storage tiers, routing profiles, IAM accounts, and logging services." },
      { name: "Infrastructure as Code (IaC)", category: "Automation", level: 4, description: "Writing structured templates, planning deployments, isolating state variables, and configuring modules." },
      { name: "Container Orchestration", category: "Containers", level: 3, description: "Configuring pod manifests, service routers, volume maps, and service meshes in Kubernetes." },
      { name: "Network Infrastructure", category: "Networking", level: 4, description: "Setting up VPC topologies, routing configurations, firewalls, and CDN distributions." },
      { name: "Linux Systems & CLI", category: "Core Infrastructure", level: 4, description: "Configuring system services, custom cron schedules, shell variables, and secure shell access keys." },
      { name: "CI/CD & GitOps Integration", category: "Automation", level: 3, description: "Configuring build runners, automating terraform checks, and deploying changes using code actions." },
      { name: "Monitoring & Observability", category: "Operations", level: 3, description: "Tracking usage statistics, alerts configuration, log parsing, and performance tuning." }
    ],
    roadmap: [
      {
        phaseTitle: "Phase 1: Foundations of Infrastructure & Virtual Networks",
        duration: "4 weeks",
        modules: [
          {
            id: "ce-m1",
            title: "Virtual Private Clouds & Networks",
            description: "Understand subnets, public vs private routing tables, NAT gateways, security groups, ACL firewalls, and managing virtual server instances on AWS or GCP.",
            duration: "2 weeks",
            resources: [
              { name: "AWS VPC Architecture Fundamentals", url: "https://aws.amazon.com/vpc/" },
              { name: "Google Cloud Virtual VPC Guide", url: "https://cloud.google.com/vpc" }
            ]
          },
          {
            id: "ce-m2",
            title: "Identity & Access Management (IAM) Controls",
            description: "Practice the principle of least privilege. Configure IAM user permissions, access roles, cross-account permissions, resource policies, and audit trails.",
            duration: "2 weeks",
            resources: [
              { name: "AWS IAM Security Best Practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" }
            ]
          }
        ]
      },
      {
        phaseTitle: "Phase 2: Automation with Infrastructure as Code & Containers",
        duration: "4 weeks",
        modules: [
          {
            id: "ce-m3",
            title: "Infrastructure as Code (IaC) with Terraform",
            description: "Master HCL declarations. Provision networks, database instances, and load balancers using modules, managing remote state lock storage, and executing plans.",
            duration: "2 weeks",
            resources: [
              { name: "HashiCorp Terraform Tutorials", url: "https://developer.hashicorp.com/terraform/tutorials" }
            ]
          },
          {
            id: "ce-m4",
            title: "Containerization & Local Kubernetes Setups",
            description: "Build microservice images, configure multi-container compositions, and deploy local clusters using Minikube or Kind. Learn pods, services, and ingress.",
            duration: "2 weeks",
            resources: [
              { name: "Kubernetes Basics Tutorial Docs", url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/" }
            ]
          }
        ]
      },
      {
        phaseTitle: "Phase 3: CI/CD Pipelines & Observability Lab",
        duration: "3 weeks",
        modules: [
          {
            id: "ce-m5",
            title: "Automated Deploy Pipelines & Infrastructure Audits",
            description: "Create GitHub Actions that validate Terraform code layouts and run plan previews automatically on pull requests prior to merging.",
            duration: "2 weeks",
            resources: [
              { name: "GitHub Actions Terraform Workflows", url: "https://github.com/hashicorp/setup-terraform" }
            ]
          },
          {
            id: "ce-m6",
            title: "Cloud Performance Audits & Logging",
            description: "Set up cloud application dashboards using Prometheus and Grafana or AWS CloudWatch to capture resource profiles and alert on CPU spikes.",
            duration: "1 week",
            resources: [
              { name: "Prometheus Getting Started", url: "https://prometheus.io/docs/introduction/first_steps/" },
              { name: "Grafana Dashboards Setup", url: "https://grafana.com/docs/grafana/latest/" }
            ]
          }
        ]
      }
    ],
    projects: [
      {
        title: "Multi-Tier Infrastructure Provisioning via Terraform",
        difficulty: "Intermediate",
        techStack: ["Terraform", "AWS / GCP", "VPC", "RDS", "EC2", "S3"],
        description: "An automated infrastructure project that provisions a secure network setup, including private database subnets, public application load balancers, auto-scaling web nodes, and S3 asset buckets.",
        userStories: [
          "As an operator, I want to provision duplicate environments (Dev, Prod) by changing a single variable file.",
          "As a developer, I want the web instances to scale up automatically when traffic spikes occur.",
          "As a database manager, I want the database instances to be isolated from direct internet access."
        ],
        milestones: [
          "Milestone 1: Write network declarations defining subnets, routing protocols, and firewalls.",
          "Milestone 2: Configure EC2 launch templates, auto-scaling policies, and Load Balancer parameters.",
          "Milestone 3: Provision isolated RDS databases and link credential parameters to security keys.",
          "Milestone 4: Establish remote state configuration using S3 locks to protect current system state files."
        ],
        portfolioTips: "Highlight how you structured modular Terraform configurations and used backend state locking to enable team cooperation."
      },
      {
        title: "Dockerized Microservice Deployment on Kubernetes",
        difficulty: "Advanced",
        techStack: ["Kubernetes", "Docker", "Minikube", "Nginx Ingress", "Helm"],
        description: "A containerized project establishing a microservice mesh in a Kubernetes cluster, deploying services using Helm charts, routing traffic with an Nginx Ingress Controller, and managing persistent database volumes.",
        userStories: [
          "As an editor, I want to update the frontend service version without experiencing database outages.",
          "As a visitor, I want to access backend API routes through a single domain path (e.g., api.local.dev).",
          "As a dev manager, I want services that fail health checks to restart automatically."
        ],
        milestones: [
          "Milestone 1: Standardize Docker files for separate frontend and backend API codebases.",
          "Milestone 2: Write deployment and service configurations for all components.",
          "Milestone 3: Configure Ingress paths and map domain endpoints to correct targets.",
          "Milestone 4: Wrap manifests inside Helm charts to enable parameter overrides."
        ],
        portfolioTips: "Explain how you configured deployment updates (rolling updates) and liveness/readiness probes to achieve zero-downtime upgrades."
      },
      {
        title: "GitOps Infrastructure Pipeline & Observability Board",
        difficulty: "Advanced",
        techStack: ["GitHub Actions", "Prometheus", "Grafana", "Node Exporter", "Docker"],
        description: "A continuous deployment and monitoring pipeline that builds server images, runs security scans, deploys application code automatically, and configures Prometheus and Grafana dashboards.",
        userStories: [
          "As a developer, I want code changes automatically deployed to my test environment when I push to main.",
          "As an operations lead, I want to view a visual Grafana panel mapping memory profiles of server services.",
          "As an engineer, I want automated Slack/email alerts triggered if disk usage space exceeds 80%."
        ],
        milestones: [
          "Milestone 1: Configure continuous integration actions building images and checking source scripts.",
          "Milestone 2: Deploy monitoring containers tracking server node resource stats.",
          "Milestone 3: Construct Prometheus queries monitoring performance rates.",
          "Milestone 4: Design customized dashboards in Grafana with high-priority alert routes."
        ],
        portfolioTips: "Discuss how you optimized build action performance (e.g., Docker layer caching) to cut continuous deployment pipelines times from 10 minutes to under 3 minutes."
      }
    ]
  }
};
