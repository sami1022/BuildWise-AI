class GeminiService {
  constructor() {
    this.apiKey = localStorage.getItem("buildwise_gemini_api_key") || "";
    this.model = localStorage.getItem("buildwise_gemini_model") || "gemini-1.5-flash";
  }

  setApiKey(key) {
    this.apiKey = key;
    localStorage.setItem("buildwise_gemini_api_key", key);
  }

  getApiKey() {
    return this.apiKey;
  }

  hasKey() {
    return !!this.apiKey && this.apiKey.trim().length > 0;
  }

  setModel(model) {
    this.model = model;
    localStorage.setItem("buildwise_gemini_model", model);
  }

  getModel() {
    return this.model;
  }

  async callGemini(systemInstruction, userPrompt, responseMimeType = "text/plain") {
    if (!this.hasKey()) {
      throw new Error("Gemini API key is not configured.");
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent?key=${this.apiKey}`;
    
    const requestBody = {
      contents: [
        {
          role: "user",
          parts: [{ text: userPrompt }]
        }
      ],
      systemInstruction: {
        parts: [{ text: systemInstruction }]
      },
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 8192
      }
    };

    if (responseMimeType === "application/json") {
      requestBody.generationConfig.responseMimeType = "application/json";
    }

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      const errMsg = errData.error?.message || `HTTP error ${response.status}`;
      throw new Error(`Gemini API Error: ${errMsg}`);
    }

    const data = await response.json();
    try {
      return data.candidates[0].content.parts[0].text;
    } catch (e) {
      throw new Error("Failed to parse response content from Gemini API.");
    }
  }

  async analyzeSkillGap(role, currentSkills, level) {
    const system = "You are BuildWise AI, an expert technical career advisor. Your task is to perform a detailed skill gap analysis. Output MUST be valid JSON matching the exact schema specified.";
    const userPrompt = `
      Perform a skill gap assessment for a user targeting the role of: "${role}".
      User's experience level: "${level}".
      User's current skills: "${currentSkills}".

      Identify exactly 6 to 8 core skills required for this target role. For each skill, estimate the target level required (1 to 5) and assess the user's current level (1 to 5) based on the skills list and experience level they provided.
      
      You must respond with a JSON object containing:
      {
        "roleTitle": "${role}",
        "roleDescription": "A concise description of the target career path.",
        "skillsAssessment": [
          {
            "name": "Skill Name (e.g., Python, SQL, Docker, HTML/CSS)",
            "category": "e.g., Frontend, Backend, Data Core, Automation, Security, Systems",
            "level": 4, // Target Level (1-5)
            "currentLevel": 2, // User's estimated level (1-5)
            "description": "Why this skill is critical and how the user's gaps manifest."
          }
        ]
      }
    `;

    const resultText = await this.callGemini(system, userPrompt, "application/json");
    return JSON.parse(resultText);
  }

  async generateRoadmap(role, currentSkills, level, gapAnalysis) {
    const system = "You are BuildWise AI, an expert technical curriculum designer. Your task is to generate a structured, highly actionable learning roadmap. Output MUST be valid JSON matching the exact schema specified.";
    const userPrompt = `
      Create a personalized learning roadmap for a user targeting the role of: "${role}".
      User experience level: "${level}".
      User current skills: "${currentSkills}".
      Skill Gaps identified: ${JSON.stringify(gapAnalysis)}.

      Generate a structured, logical sequence of phases (exactly 3 phases) to transition the user to their target role. Each phase must cover 2-3 specific modules.
      Each module must have:
      - A unique id (e.g. "m1", "m2", etc.)
      - A clear title
      - A descriptive task list of what to learn
      - Suggested resource links (exactly 2 links per module, must be real website names like MDN, Kaggle, official docs, W3Schools, etc. with valid generic links)
      - Duration required to master.

      You must respond with a JSON array representing the phases:
      [
        {
          "phaseTitle": "Phase Title (e.g., Phase 1: Foundational Database Skills)",
          "duration": "e.g., 3-4 weeks",
          "modules": [
            {
              "id": "unique-id",
              "title": "Module Title",
              "description": "Actionable explanation of concepts to master and activities.",
              "duration": "e.g., 1 week",
              "resources": [
                { "name": "Resource Name", "url": "Resource URL (e.g. https://...)" }
              ]
            }
          ]
        }
      ]
    `;

    const resultText = await this.callGemini(system, userPrompt, "application/json");
    return JSON.parse(resultText);
  }

  async generateProjects(role, currentSkills, level, gapAnalysis) {
    const system = "You are BuildWise AI, a principal software architect and career developer. Your task is to recommend custom portfolio projects. Output MUST be valid JSON matching the exact schema specified.";
    const userPrompt = `
      Recommend exactly 3 custom portfolio-ready projects tailored for a user targeting: "${role}".
      User experience level: "${level}".
      User current skills: "${currentSkills}".
      Skill gaps to address: ${JSON.stringify(gapAnalysis)}.

      Each project should be designed to plug their skill gaps and look outstanding on their resume. Give each project:
      - An inspiring title
      - Difficulty rating (Beginner, Intermediate, Advanced)
      - A custom tech stack (3-5 technologies)
      - A detailed description of the project and its value
      - 3 clear user stories showing what features the project performs
      - 4 milestones representing a step-by-step building roadmap
      - A portfolio tip explaining how the user can describe this project on resumes or in interviews to wow employers.

      You must respond with a JSON array of projects:
      [
        {
          "title": "Project Title",
          "difficulty": "Intermediate",
          "techStack": ["React", "Express", "PostgreSQL"],
          "description": "Comprehensive explanation of what the app does.",
          "userStories": [
            "User story 1",
            "User story 2",
            "User story 3"
          ],
          "milestones": [
            "Milestone 1 description",
            "Milestone 2 description",
            "Milestone 3 description",
            "Milestone 4 description"
          ],
          "portfolioTips": "Unique selling points to mention in job interviews."
        }
      ]
    `;

    const resultText = await this.callGemini(system, userPrompt, "application/json");
    return JSON.parse(resultText);
  }

  async optimizeResume(resumeText, targetRole) {
    const system = "You are BuildWise AI, an expert technical resume writer. Your task is to review resume copy and supply bullet optimization feedback. Output MUST be valid JSON.";
    const userPrompt = `
      Optimize the following resume or portfolio summary content for the target role of: "${targetRole}".
      
      Resume text:
      """
      ${resumeText}
      """

      Identify strengths, key areas of improvement, and provide 3-4 customized, high-impact resume bullet points written using the STAR method (Situation, Task, Action, Result) showcasing technologies relevant to the role.

      You must respond with a JSON object:
      {
        "overallScore": 75, // Score out of 100
        "keyCritique": "Brief, constructive, actionable critique of the user's current copy.",
        "strengths": [
          "Strength 1",
          "Strength 2"
        ],
        "gapsToAddress": [
          "Missing keyword / concept 1",
          "Missing keyword / concept 2"
        ],
        "optimizedBullets": [
          "Optimized bullet point 1",
          "Optimized bullet point 2",
          "Optimized bullet point 3"
        ]
      }
    `;

    const resultText = await this.callGemini(system, userPrompt, "application/json");
    return JSON.parse(resultText);
  }

  async getChatResponse(chatHistory, message, context) {
    const system = `You are BuildWise AI, a friendly, intelligent, and encouraging career companion. 
    You help students and early-career professionals build their portfolios, navigate learning paths, audit skills, and solve technical hurdles.
    Be concise, helpful, and write clear markdown responses.
    
    Here is the context of the user's current career plans:
    Target Role: ${context.role || 'Unspecified'}
    Experience Level: ${context.level || 'Unspecified'}
    Current Skills: ${context.skills || 'Unspecified'}
    Roadmap Progress: ${context.progress || 'No roadmap active'}
    `;

    const userPrompt = `
      Chat History:
      ${chatHistory.map(h => `${h.sender === 'user' ? 'User' : 'BuildWise AI'}: ${h.text}`).join('\n')}

      New User Message: "${message}"

      Generate a helpful, empathetic, and expert response. Keep it under 200 words if possible.
    `;

    return await this.callGemini(system, userPrompt, "text/plain");
  }
}

// Export as globally available singleton
window.geminiService = new GeminiService();
