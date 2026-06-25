// BuildWise AI Core Application Controller

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons
  lucide.createIcons();

  // Application State
  const state = {
    userProfile: {
      name: "",
      targetRole: "software-engineer",
      customRole: "",
      level: "Beginner",
      skills: [],
      learningStyle: "Practical-first",
      onboardingComplete: false
    },
    skillsGapData: [],
    roadmapData: [],
    projectsData: [],
    completedModules: [],
    chatHistory: [
      { sender: "bot", text: "Hello! I am your BuildWise AI companion. Ask me any career planning, technical learning, or interview questions. I am fully aware of your target path!" }
    ],
    currentView: "dashboard"
  };

  // DOM Elements - Navigation & Shell
  const onboardingScreen = document.getElementById("onboarding-screen");
  const dashboardScreen = document.getElementById("dashboard-screen");
  const onboardingForm = document.getElementById("onboarding-form");
  const targetRoleSelect = document.getElementById("target-role");
  const customRoleGroup = document.getElementById("custom-role-group");
  const customRoleInput = document.getElementById("custom-role-input");
  const skillsCheckboxContainer = document.getElementById("skills-checkbox-container");
  const apiStatusBadge = document.getElementById("api-status-badge");
  const activeTrackBadge = document.getElementById("active-track-badge");
  
  // Navigation Sidebar
  const navItems = document.querySelectorAll(".nav-item");
  const sidebarUserName = document.getElementById("sidebar-user-name");
  const sidebarUserRole = document.getElementById("sidebar-user-role");
  const resetJourneyBtn = document.getElementById("reset-journey-btn");

  // Content Views
  const views = {
    dashboard: document.getElementById("view-dashboard"),
    "skill-gap": document.getElementById("view-skill-gap"),
    roadmap: document.getElementById("view-roadmap"),
    projects: document.getElementById("view-projects"),
    resume: document.getElementById("view-resume")
  };

  // Loader Elements
  const panelLoader = document.getElementById("panel-loader");
  const panelLoaderMessage = document.getElementById("panel-loader-message");

  // Chat Elements
  const chatToggleBtn = document.getElementById("chat-toggle-btn");
  const chatIconMsg = document.getElementById("chat-icon-msg");
  const chatIconClose = document.getElementById("chat-icon-close");
  const chatWindowEl = document.getElementById("chat-window-el");
  const chatMessagesContainer = document.getElementById("chat-messages-container");
  const chatInputField = document.getElementById("chat-input-field");
  const chatSendBtn = document.getElementById("chat-send-btn");

  // Config Modal Elements
  const openConfigBtn = document.getElementById("open-config-btn");
  const closeConfigBtn = document.getElementById("close-config-btn");
  const configModal = document.getElementById("config-modal");
  const apiKeyInput = document.getElementById("api-key-input");
  const apiModelSelect = document.getElementById("api-model-select");
  const saveConfigBtn = document.getElementById("save-config-btn");
  const clearApiKeyBtn = document.getElementById("clear-api-key-btn");

  // Resume Optimizer Elements
  const resumeTextInput = document.getElementById("resume-text-input");
  const optimizeResumeBtn = document.getElementById("optimize-resume-btn");
  const resumePlaceholderState = document.getElementById("resume-placeholder-state");
  const resumeActiveResults = document.getElementById("resume-active-results");
  const resumeScoreEl = document.getElementById("resume-score");
  const resumeTargetRoleLabel = document.getElementById("resume-target-role-label");
  const resumeCritiqueEl = document.getElementById("resume-critique");
  const resumeStrengthsTags = document.getElementById("resume-strengths-tags");
  const resumeGapsTags = document.getElementById("resume-gaps-tags");
  const resumeBulletsList = document.getElementById("resume-bullets-list");

  // Regenerators
  const regenerateRoadmapBtn = document.getElementById("regenerate-roadmap-btn");
  const regenerateProjectsBtn = document.getElementById("regenerate-projects-btn");

  /* 
     1. Startup & Initialization
     */
  
  function init() {
    loadSession();
    updateApiBadge();
    bindEvents();
    
    // Initial prepopulate of onboarding checkbox options
    prepopulateOnboardingSkills();
    
    if (state.userProfile.onboardingComplete) {
      showDashboard();
    } else {
      showOnboarding();
    }
  }

  function loadSession() {
    const savedProfile = localStorage.getItem("buildwise_user_profile");
    const savedGap = localStorage.getItem("buildwise_gap_analysis");
    const savedRoadmap = localStorage.getItem("buildwise_roadmap");
    const savedProjects = localStorage.getItem("buildwise_projects");
    const savedCompleted = localStorage.getItem("buildwise_completed_modules");
    const savedChat = localStorage.getItem("buildwise_chat_history");

    if (savedProfile) {
      state.userProfile = JSON.parse(savedProfile);
    }
    if (savedGap) {
      state.skillsGapData = JSON.parse(savedGap);
    }
    if (savedRoadmap) {
      state.roadmapData = JSON.parse(savedRoadmap);
    }
    if (savedProjects) {
      state.projectsData = JSON.parse(savedProjects);
    }
    if (savedCompleted) {
      state.completedModules = JSON.parse(savedCompleted);
    }
    if (savedChat) {
      state.chatHistory = JSON.parse(savedChat);
    }

    // Populate key input if saved
    apiKeyInput.value = window.geminiService.getApiKey();
    apiModelSelect.value = window.geminiService.getModel();
  }

  function saveSession() {
    localStorage.setItem("buildwise_user_profile", JSON.stringify(state.userProfile));
    localStorage.setItem("buildwise_gap_analysis", JSON.stringify(state.skillsGapData));
    localStorage.setItem("buildwise_roadmap", JSON.stringify(state.roadmapData));
    localStorage.setItem("buildwise_projects", JSON.stringify(state.projectsData));
    localStorage.setItem("buildwise_completed_modules", JSON.stringify(state.completedModules));
    localStorage.setItem("buildwise_chat_history", JSON.stringify(state.chatHistory));
  }

  function updateApiBadge() {
    if (window.geminiService.hasKey()) {
      apiStatusBadge.textContent = "AI LIVE";
      apiStatusBadge.style.backgroundColor = "rgba(16, 185, 129, 0.1)";
      apiStatusBadge.style.borderColor = "rgba(16, 185, 129, 0.3)";
      apiStatusBadge.style.color = "#34d399";
    } else {
      apiStatusBadge.textContent = "DEMO MODE";
      apiStatusBadge.style.backgroundColor = "rgba(239, 68, 68, 0.1)";
      apiStatusBadge.style.borderColor = "rgba(239, 68, 68, 0.3)";
      apiStatusBadge.style.color = "#f87171";
    }
  }

  /* ==========================================================================
     2. Event Bindings
     ========================================================================== */

  function bindEvents() {
    // Onboarding Target Role change (prepopulates skills tags)
    targetRoleSelect.addEventListener("change", (e) => {
      const val = e.target.value;
      if (val === "custom") {
        customRoleGroup.classList.remove("hidden");
        customRoleInput.required = true;
      } else {
        customRoleGroup.classList.add("hidden");
        customRoleInput.required = false;
      }
      prepopulateOnboardingSkills();
    });

    // Onboarding Form Submit
    onboardingForm.addEventListener("submit", handleOnboardingSubmit);

    // Sidebar Navigation
    navItems.forEach(item => {
      item.addEventListener("click", () => {
        const targetView = item.getAttribute("data-view");
        switchView(targetView);
      });
    });

    // Reset Journey
    resetJourneyBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to reset your career journey? This will wipe your progress and roadmap settings.")) {
        localStorage.removeItem("buildwise_user_profile");
        localStorage.removeItem("buildwise_gap_analysis");
        localStorage.removeItem("buildwise_roadmap");
        localStorage.removeItem("buildwise_projects");
        localStorage.removeItem("buildwise_completed_modules");
        localStorage.removeItem("buildwise_chat_history");
        location.reload();
      }
    });

    // Config Modal Open/Close
    openConfigBtn.addEventListener("click", () => configModal.classList.remove("hidden"));
    closeConfigBtn.addEventListener("click", () => configModal.classList.add("hidden"));
    configModal.addEventListener("click", (e) => {
      if (e.target === configModal) configModal.classList.add("hidden");
    });

    // Config Actions
    saveConfigBtn.addEventListener("click", () => {
      const keyVal = apiKeyInput.value.trim();
      const modelVal = apiModelSelect.value;
      
      window.geminiService.setApiKey(keyVal);
      window.geminiService.setModel(modelVal);
      updateApiBadge();
      
      alert("Settings saved successfully.");
      configModal.classList.add("hidden");
    });

    clearApiKeyBtn.addEventListener("click", () => {
      apiKeyInput.value = "";
      window.geminiService.setApiKey("");
      updateApiBadge();
      alert("Returned to offline Demo Mode.");
      configModal.classList.add("hidden");
    });

    // Chatbot widget operations
    chatToggleBtn.addEventListener("click", toggleChat);
    chatSendBtn.addEventListener("click", sendChatMessage);
    chatInputField.addEventListener("keydown", (e) => {
      if (e.key === "Enter") sendChatMessage();
    });

    // Resume Optimizer
    optimizeResumeBtn.addEventListener("click", optimizeResume);

    // AI Re-generators
    regenerateRoadmapBtn.addEventListener("click", regenerateRoadmap);
    regenerateProjectsBtn.addEventListener("click", regenerateProjects);
  }

  /* ==========================================================================
     3. Navigation & Screen Controller
     ========================================================================== */

  function showOnboarding() {
    onboardingScreen.classList.remove("hidden");
    dashboardScreen.classList.add("hidden");
    activeTrackBadge.classList.add("hidden");
  }

  function showDashboard() {
    onboardingScreen.classList.add("hidden");
    dashboardScreen.classList.remove("hidden");
    
    // Set active header status badge
    activeTrackBadge.classList.remove("hidden");
    const roleText = state.userProfile.targetRole === "custom" 
      ? state.userProfile.customRole 
      : (demoData[state.userProfile.targetRole]?.roleTitle || "Custom Role");
    activeTrackBadge.textContent = roleText;

    // Sidebar text
    sidebarUserName.textContent = state.userProfile.name;
    sidebarUserRole.textContent = roleText;

    // Default to overview panel
    switchView("dashboard");
    
    // Load and update dashboard views
    renderOverview();
    renderSkillGap();
    renderRoadmap();
    renderProjects();
    renderChatHistory();
  }

  window.switchView = function(viewName) {
    state.currentView = viewName;
    
    // Update sidebar navigation active style
    navItems.forEach(item => {
      if (item.getAttribute("data-view") === viewName) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });

    // Show selected panel, hide other panels
    Object.keys(views).forEach(k => {
      if (k === viewName) {
        views[k].classList.remove("hidden");
      } else {
        views[k].classList.add("hidden");
      }
    });

    // Dynamic views render refresh on load
    if (viewName === "dashboard") {
      renderOverview();
    } else if (viewName === "skill-gap") {
      renderSkillGap();
    } else if (viewName === "roadmap") {
      renderRoadmap();
    } else if (viewName === "projects") {
      renderProjects();
    }
  }

  function showLoader(message = "Processing request...") {
    panelLoaderMessage.textContent = message;
    panelLoader.classList.remove("hidden");
  }

  function hideLoader() {
    panelLoader.classList.add("hidden");
  }

  /* ==========================================================================
     4. Onboarding Workflows
     ========================================================================== */

  function prepopulateOnboardingSkills() {
    skillsCheckboxContainer.innerHTML = "";
    const selectedRole = targetRoleSelect.value;
    
    if (selectedRole === "custom") {
      // For custom, display standard coding skills
      const standardSkills = ["Git", "HTML/CSS", "JavaScript", "Python", "SQL", "Docker", "Algorithms"];
      standardSkills.forEach(skill => createSkillCheckbox(skill));
      return;
    }

    const data = demoData[selectedRole];
    if (data && data.skillsAssessment) {
      data.skillsAssessment.forEach(s => {
        createSkillCheckbox(s.name);
      });
    }
  }

  function createSkillCheckbox(skillName) {
    const label = document.createElement("label");
    label.className = "skill-checkbox-label";
    
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = skillName;
    
    input.addEventListener("change", () => {
      if (input.checked) {
        label.classList.add("selected");
      } else {
        label.classList.remove("selected");
      }
    });

    label.appendChild(input);
    label.appendChild(document.createTextNode(skillName));
    skillsCheckboxContainer.appendChild(label);
  }

  async function handleOnboardingSubmit(e) {
    e.preventDefault();
    
    const userName = document.getElementById("user-name").value.trim();
    const targetRole = targetRoleSelect.value;
    const customRole = customRoleInput.value.trim();
    const experienceLevel = document.getElementById("experience-level").value;
    const learningStyle = document.getElementById("learning-style").value;
    
    // Read checkboxes
    const checkedSkills = [];
    skillsCheckboxContainer.querySelectorAll("input:checked").forEach(cb => {
      checkedSkills.push(cb.value);
    });

    // Read custom text input skills
    const customSkillsText = document.getElementById("custom-skills-input").value;
    if (customSkillsText) {
      customSkillsText.split(",").forEach(s => {
        const val = s.trim();
        if (val && !checkedSkills.includes(val)) {
          checkedSkills.push(val);
        }
      });
    }

    state.userProfile = {
      name: userName,
      targetRole,
      customRole,
      level: experienceLevel,
      skills: checkedSkills,
      learningStyle,
      onboardingComplete: true
    };

    saveSession();
    showDashboard();

    // Trigger AI compilation or Offline fallback
    showLoader("Generating personalized curriculum structures...");
    try {
      if (window.geminiService.hasKey() || targetRole === "custom") {
        await compileAIBasedCareerPath();
      } else {
        loadDemoModeFallback(targetRole);
      }
      saveSession();
      showDashboard();
    } catch (err) {
      console.error(err);
      alert("Error generating career structures: " + err.message + ". Reverting to Demo mode where applicable.");
      if (targetRole !== "custom") {
        loadDemoModeFallback(targetRole);
        saveSession();
        showDashboard();
      }
    } finally {
      hideLoader();
    }
  }

  function loadDemoModeFallback(role) {
    const data = demoData[role];
    if (!data) return;

    state.skillsGapData = JSON.parse(JSON.stringify(data.skillsAssessment));
    
    // Tweak skill ratings in gap analysis based on onboarding inputs
    state.skillsGapData.forEach(s => {
      const userHasSkill = state.userProfile.skills.some(userSkill => 
        userSkill.toLowerCase().includes(s.name.toLowerCase()) || 
        s.name.toLowerCase().includes(userSkill.toLowerCase())
      );
      if (userHasSkill) {
        s.currentLevel = Math.min(s.level, s.currentLevel + 2); // boost level
      } else {
        s.currentLevel = 1; // start from zero
      }
    });

    state.roadmapData = JSON.parse(JSON.stringify(data.roadmap));
    state.projectsData = JSON.parse(JSON.stringify(data.projects));
    state.completedModules = [];
    
    // Add default initial chat prompt
    state.chatHistory = [
      { sender: "bot", text: `Hello ${state.userProfile.name}! I am your BuildWise AI companion. I have populated a detailed portfolio roadmap targeting **${data.roleTitle}**. Let me know if you want to drill down on any topics or code examples!` }
    ];
  }

  async function compileAIBasedCareerPath() {
    const roleString = state.userProfile.targetRole === "custom" ? state.userProfile.customRole : state.userProfile.targetRole;
    const skillsString = state.userProfile.skills.join(", ");
    
    showLoader("Benchmarking current skills against target requirements...");
    const gaps = await window.geminiService.analyzeSkillGap(roleString, skillsString, state.userProfile.level);
    state.skillsGapData = gaps.skillsAssessment || [];

    showLoader("Generating custom 3-phase curriculum roadmap...");
    const roadmap = await window.geminiService.generateRoadmap(roleString, skillsString, state.userProfile.level, state.skillsGapData);
    state.roadmapData = roadmap || [];

    showLoader("Architecting personalized portfolio projects...");
    const projects = await window.geminiService.generateProjects(roleString, skillsString, state.userProfile.level, state.skillsGapData);
    state.projectsData = projects || [];
    
    state.completedModules = [];
    state.chatHistory = [
      { sender: "bot", text: `Hello ${state.userProfile.name}! I've generated a customized career path and projects for you targeting **${roleString}**. Look at the tabs on the left to see your Skill Gaps and custom Curriculum. How can I help you kick off your studies today?` }
    ];
  }

  /* ==========================================================================
     5. Views Renderers
     ========================================================================== */

  // VIEW: DASHBOARD OVERVIEW
  function renderOverview() {
    document.getElementById("dashboard-welcome-name").textContent = state.userProfile.name;
    
    // Progress Fraction & Percentage Calculation
    const totalModules = state.roadmapData.reduce((acc, phase) => acc + (phase.modules ? phase.modules.length : 0), 0);
    const completedCount = state.completedModules.length;
    const percentage = totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0;
    
    document.getElementById("roadmap-progress-percent").textContent = `${percentage}%`;
    document.getElementById("roadmap-progress-fraction").textContent = `${completedCount} of ${totalModules} modules completed`;
    
    // Skill gaps overview (top 3 critical gaps)
    const gapsContainer = document.getElementById("dashboard-gaps-list");
    gapsContainer.innerHTML = "";
    
    // Calculate gaps: Target level - Current level
    const gapSkills = state.skillsGapData
      .map(s => ({ name: s.name, gapVal: s.level - s.currentLevel }))
      .filter(s => s.gapVal > 0)
      .sort((a, b) => b.gapVal - a.gapVal)
      .slice(0, 3);

    if (gapSkills.length === 0) {
      gapsContainer.innerHTML = "<p style='font-size:0.85rem; color: #34d399;'>Great job! You have no critical skill gaps for this level.</p>";
    } else {
      gapSkills.forEach(s => {
        const gapItem = document.createElement("div");
        gapItem.style.display = "flex";
        gapItem.style.justifyContent = "space-between";
        gapItem.style.fontSize = "0.85rem";
        gapItem.style.margin = "8px 0";
        gapItem.innerHTML = `
          <span>${s.name}</span>
          <span style="color: #f87171; font-weight: 500;">Gap: -${s.gapVal} Levels</span>
        `;
        gapsContainer.appendChild(gapItem);
      });
    }

    // Top recommended project overview card link
    const primaryProj = state.projectsData[0];
    if (primaryProj) {
      document.getElementById("dashboard-project-name").textContent = primaryProj.title;
      document.getElementById("dashboard-project-desc").textContent = primaryProj.description.substring(0, 100) + "...";
    } else {
      document.getElementById("dashboard-project-name").textContent = "Project Builder Ready";
      document.getElementById("dashboard-project-desc").textContent = "Generate tailored roadmap projects.";
    }
  }

  // VIEW: SKILL GAP ANALYZER
  function renderSkillGap() {
    const roleText = state.userProfile.targetRole === "custom" 
      ? state.userProfile.customRole 
      : (demoData[state.userProfile.targetRole]?.roleTitle || "Custom Role");
    document.getElementById("gap-role-indicator").textContent = roleText;

    const listContainer = document.getElementById("skills-gap-graph-list");
    listContainer.innerHTML = "";

    if (state.skillsGapData.length === 0) {
      listContainer.innerHTML = "<p style='text-align: center; padding: 20px; color: var(--text-secondary);'>No skills data available. Try resetting your journey.</p>";
      return;
    }

    state.skillsGapData.forEach(s => {
      const row = document.createElement("div");
      row.className = "skill-row";
      
      const gapVal = s.level - s.currentLevel;
      let badgeHtml = "";
      if (gapVal <= 0) {
        badgeHtml = `<span class="gap-badge gap-good">Ready</span>`;
      } else if (gapVal === 1) {
        badgeHtml = `<span class="gap-badge gap-moderate">Moderate Gap (-1)</span>`;
      } else {
        badgeHtml = `<span class="gap-badge gap-severe">Critical Gap (-${gapVal})</span>`;
      }

      // Convert scale 1-5 to actual percentages for absolute CSS bar widths
      const currentPct = (s.currentLevel / 5) * 100;
      const targetPct = (s.level / 5) * 100;

      row.innerHTML = `
        <div class="skill-info-col">
          <h4>${s.name}</h4>
          <span>${s.category || 'General'}</span>
        </div>
        <div class="skill-bar-col">
          <div class="progress-bar-bg" title="Current: Level ${s.currentLevel} | Target: Level ${s.level}">
            <div class="progress-bar-target" style="width: ${targetPct}%"></div>
            <div class="progress-bar-current" style="width: ${currentPct}%"></div>
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px; display: flex; justify-content: space-between;">
            <span>Current: Lvl ${s.currentLevel}</span>
            <span>Target: Lvl ${s.level}</span>
          </div>
          <p style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 8px; font-style: italic;">${s.description || ""}</p>
        </div>
        <div class="skill-gap-indicator">
          ${badgeHtml}
        </div>
      `;
      listContainer.appendChild(row);
    });
  }

  // VIEW: ROADMAP VISUALIZER
  function renderRoadmap() {
    const container = document.getElementById("roadmap-phases-container");
    container.innerHTML = "";

    if (state.roadmapData.length === 0) {
      container.innerHTML = "<p style='text-align: center; padding: 20px; color: var(--text-secondary);'>No roadmap modules compiled yet. Complete onboarding first.</p>";
      return;
    }

    state.roadmapData.forEach((phase, phaseIdx) => {
      const phaseBlock = document.createElement("div");
      phaseBlock.className = "phase-block";
      
      phaseBlock.innerHTML = `
        <div class="phase-marker"></div>
        <div class="phase-header">
          <h3>${phase.phaseTitle}</h3>
          <span>Duration: ${phase.duration || 'Flexible'}</span>
        </div>
        <div class="modules-list" id="phase-modules-${phaseIdx}"></div>
      `;
      container.appendChild(phaseBlock);

      const modulesContainer = document.getElementById(`phase-modules-${phaseIdx}`);
      if (phase.modules && phase.modules.length > 0) {
        phase.modules.forEach(mod => {
          const modCard = document.createElement("div");
          modCard.className = "glass-card module-card";
          
          const isChecked = state.completedModules.includes(mod.id);
          const checkClass = isChecked ? "module-check checked" : "module-check";
          
          // Generate links
          let linksHtml = "";
          if (mod.resources && mod.resources.length > 0) {
            linksHtml = `<div class="module-resources">`;
            mod.resources.forEach(res => {
              linksHtml += `
                <a href="${res.url}" target="_blank" class="resource-link">
                  <i data-lucide="external-link" style="width: 12px; height:12px;"></i> ${res.name}
                </a>
              `;
            });
            linksHtml += `</div>`;
          }

          modCard.innerHTML = `
            <div class="${checkClass}" data-mod-id="${mod.id}" title="Toggle Completion Status"></div>
            <div class="module-info">
              <div class="module-title-row">
                <h4>${mod.title}</h4>
                <span class="module-duration">${mod.duration || '1 week'}</span>
              </div>
              <p>${mod.description}</p>
              ${linksHtml}
            </div>
          `;
          
          // Event binding for checklist completion triggers
          const checkEl = modCard.querySelector(".module-check");
          checkEl.addEventListener("click", () => {
            toggleModuleCompletion(mod.id, checkEl);
          });

          modulesContainer.appendChild(modCard);
        });
      }
    });

    lucide.createIcons();
  }

  function toggleModuleCompletion(moduleId, element) {
    const index = state.completedModules.indexOf(moduleId);
    if (index > -1) {
      state.completedModules.splice(index, 1);
      element.classList.remove("checked");
    } else {
      state.completedModules.push(moduleId);
      element.classList.add("checked");
    }
    saveSession();
  }

  async function regenerateRoadmap() {
    if (!window.geminiService.hasKey()) {
      alert("AI Regeneration requires a configured Gemini API Key. Click 'Configure API' in the header to activate.");
      return;
    }

    if (!confirm("Are you sure you want to regenerate your learning path? This will reset all current module completion states.")) {
      return;
    }

    showLoader("Re-generating career roadmap...");
    try {
      const roleString = state.userProfile.targetRole === "custom" ? state.userProfile.customRole : state.userProfile.targetRole;
      const skillsString = state.userProfile.skills.join(", ");
      
      const newRoadmap = await window.geminiService.generateRoadmap(roleString, skillsString, state.userProfile.level, state.skillsGapData);
      if (newRoadmap && newRoadmap.length > 0) {
        state.roadmapData = newRoadmap;
        state.completedModules = [];
        saveSession();
        renderRoadmap();
        alert("Roadmap successfully refreshed with AI!");
      }
    } catch (e) {
      alert("Failed to regenerate: " + e.message);
    } finally {
      hideLoader();
    }
  }

  // VIEW: PORTFOLIO PROJECTS
  function renderProjects() {
    const container = document.getElementById("projects-list-container");
    container.innerHTML = "";

    if (state.projectsData.length === 0) {
      container.innerHTML = "<p style='text-align: center; padding: 20px; color: var(--text-secondary);'>No project recommendations compile. Complete onboarding first.</p>";
      return;
    }

    state.projectsData.forEach(proj => {
      const card = document.createElement("div");
      card.className = "glass-card project-card";

      // Tech Stack
      let techHtml = "";
      if (proj.techStack && proj.techStack.length > 0) {
        proj.techStack.forEach(t => {
          techHtml += `<span class="tech-badge">${t}</span>`;
        });
      }

      // User Stories
      let storiesHtml = "";
      if (proj.userStories && proj.userStories.length > 0) {
        proj.userStories.forEach(story => {
          storiesHtml += `<li>${story}</li>`;
        });
      }

      // Milestones
      let milestonesHtml = "";
      if (proj.milestones && proj.milestones.length > 0) {
        proj.milestones.forEach(m => {
          milestonesHtml += `<li>${m}</li>`;
        });
      }

      card.innerHTML = `
        <div class="project-meta">
          <div>
            <h3 class="project-title">${proj.title}</h3>
            <div class="project-tech">${techHtml}</div>
          </div>
          <span class="difficulty-badge ${proj.difficulty.toLowerCase()}">${proj.difficulty}</span>
        </div>
        <p class="project-description">${proj.description}</p>
        
        <div class="project-sections">
          <div class="project-sec">
            <h5>Core User Stories</h5>
            <ul>${storiesHtml}</ul>
          </div>
          <div class="project-sec">
            <h5>Build Milestones</h5>
            <ul>${milestonesHtml}</ul>
          </div>
        </div>

        <div class="portfolio-tip-box">
          <h6>Portfolio Selling Point</h6>
          <p>${proj.portfolioTips || "Detail your decisions, technical constraints solved, and latency results."}</p>
        </div>
      `;
      container.appendChild(card);
    });
  }

  async function regenerateProjects() {
    if (!window.geminiService.hasKey()) {
      alert("AI Refreshes require a configured Gemini API Key. Click 'Configure API' in the header to activate.");
      return;
    }

    if (!confirm("Are you sure you want to refresh project ideas? Current layout will be overwritten.")) {
      return;
    }

    showLoader("Re-architecting personalized projects...");
    try {
      const roleString = state.userProfile.targetRole === "custom" ? state.userProfile.customRole : state.userProfile.targetRole;
      const skillsString = state.userProfile.skills.join(", ");

      const newProjects = await window.geminiService.generateProjects(roleString, skillsString, state.userProfile.level, state.skillsGapData);
      if (newProjects && newProjects.length > 0) {
        state.projectsData = newProjects;
        saveSession();
        renderProjects();
        alert("Portfolio projects successfully refreshed with AI!");
      }
    } catch (e) {
      alert("Failed to regenerate: " + e.message);
    } finally {
      hideLoader();
    }
  }

  // VIEW: RESUME OPTIMIZER
  async function optimizeResume() {
    const text = resumeTextInput.value.trim();
    if (!text) {
      alert("Please paste your resume text first.");
      return;
    }

    if (!window.geminiService.hasKey()) {
      alert("Resume optimization requires a configured Gemini API Key. Configure your key in the header to audit.");
      return;
    }

    showLoader("Benchmarking resume keywords and styling details against target standards...");
    try {
      const targetRoleName = state.userProfile.targetRole === "custom" ? state.userProfile.customRole : state.userProfile.targetRole;
      const results = await window.geminiService.optimizeResume(text, targetRoleName);
      
      // Render Results
      resumePlaceholderState.classList.add("hidden");
      resumeActiveResults.classList.remove("hidden");

      resumeScoreEl.textContent = results.overallScore || 70;
      resumeTargetRoleLabel.textContent = targetRoleName;
      resumeCritiqueEl.textContent = results.keyCritique || "";

      // Render Strengths
      resumeStrengthsTags.innerHTML = "";
      if (results.strengths) {
        results.strengths.forEach(s => {
          const badge = document.createElement("span");
          badge.className = "tech-badge";
          badge.style.borderColor = "rgba(16, 185, 129, 0.4)";
          badge.style.color = "#34d399";
          badge.textContent = s;
          resumeStrengthsTags.appendChild(badge);
        });
      }

      // Render Gaps
      resumeGapsTags.innerHTML = "";
      if (results.gapsToAddress) {
        results.gapsToAddress.forEach(g => {
          const badge = document.createElement("span");
          badge.className = "tech-badge";
          badge.style.borderColor = "rgba(239, 68, 68, 0.4)";
          badge.style.color = "#f87171";
          badge.textContent = g;
          resumeGapsTags.appendChild(badge);
        });
      }

      // Render Bullets
      resumeBulletsList.innerHTML = "";
      if (results.optimizedBullets) {
        results.optimizedBullets.forEach(b => {
          const li = document.createElement("li");
          li.textContent = b;
          resumeBulletsList.appendChild(li);
        });
      }

    } catch (e) {
      alert("Failed to analyze resume: " + e.message);
    } finally {
      hideLoader();
    }
  }

  /* ==========================================================================
     6. AI Chat Companion
     ========================================================================== */

  function toggleChat() {
    const isClosed = chatWindowEl.classList.contains("closed");
    if (isClosed) {
      chatWindowEl.classList.remove("closed");
      chatIconMsg.classList.add("hidden");
      chatIconClose.classList.remove("hidden");
      chatToggleBtn.classList.add("open");
      scrollToBottom();
    } else {
      chatWindowEl.classList.add("closed");
      chatIconMsg.classList.remove("hidden");
      chatIconClose.classList.add("hidden");
      chatToggleBtn.classList.remove("open");
    }
  }

  function renderChatHistory() {
    chatMessagesContainer.innerHTML = "";
    state.chatHistory.forEach(msg => {
      appendMessageDOM(msg.sender, msg.text);
    });
    scrollToBottom();
  }

  function appendMessageDOM(sender, text) {
    const msgDiv = document.createElement("div");
    msgDiv.className = `chat-message ${sender}`;
    // Replace newlines with breaks or keep simple text rendering
    msgDiv.innerHTML = text.replace(/\n/g, "<br>");
    chatMessagesContainer.appendChild(msgDiv);
  }

  function scrollToBottom() {
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
  }

  async function sendChatMessage() {
    const text = chatInputField.value.trim();
    if (!text) return;

    // Add user message to state & DOM
    state.chatHistory.push({ sender: "user", text });
    appendMessageDOM("user", text);
    chatInputField.value = "";
    scrollToBottom();
    saveSession();

    // Check key config for chatbot responder
    if (!window.geminiService.hasKey()) {
      setTimeout(() => {
        const fallbackText = "I am operating in offline Demo Mode. Set your API Key in the config menu above to enable live AI chatbot support!";
        state.chatHistory.push({ sender: "bot", text: fallbackText });
        appendMessageDOM("bot", fallbackText);
        scrollToBottom();
        saveSession();
      }, 700);
      return;
    }

    // Add typing loader placeholder in DOM
    const typingDiv = document.createElement("div");
    typingDiv.className = "chat-message bot";
    typingDiv.textContent = "...";
    chatMessagesContainer.appendChild(typingDiv);
    scrollToBottom();

    try {
      const activeRoleName = state.userProfile.targetRole === "custom" ? state.userProfile.customRole : state.userProfile.targetRole;
      const context = {
        role: activeRoleName,
        level: state.userProfile.level,
        skills: state.userProfile.skills.join(", "),
        progress: `${state.completedModules.length} completed modules`
      };

      const responseText = await window.geminiService.getChatResponse(state.chatHistory.slice(-6), text, context);
      
      // Remove typing placeholder
      typingDiv.remove();

      state.chatHistory.push({ sender: "bot", text: responseText });
      appendMessageDOM("bot", responseText);
      scrollToBottom();
      saveSession();
    } catch (e) {
      typingDiv.remove();
      const errText = "Error compiling AI response: " + e.message;
      appendMessageDOM("bot", errText);
      scrollToBottom();
    }
  }

  // Kickstart system
  init();
});
