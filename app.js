(() => {
  "use strict";

  const rawData = window.COURSE_DATA || { sections: [] };
  const params = new URLSearchParams(window.location.search);
  let language = params.get("lang") === "en" ? "en" : "fr";
  const storageKey = "learnix-completed-lessons";
  const pageSize = 12;

  const translations = {
    fr: {
      navPaths: "Parcours", navCatalog: "Catalogue", navMethod: "La méthode", navAbout: "À propos", start: "Commencer",
      heroEyebrow: "Apprendre. Pratiquer. Progresser.", heroTitle: "La data devient<br><em>enfin accessible.</em>", heroText: "Des parcours structurés pour maîtriser Python, l’analyse de données et le machine learning — avec des cours clairs et des notebooks pratiques.",
      explorePaths: "Explorer les parcours", discoverMethod: "Découvrir la méthode", freeAccess: "Accès libre", noAccount: "Sans compte, à votre rythme",
      welcomeBack: "Bienvenue 👋", continueLearning: "Continuez votre apprentissage", inProgress: "EN COURS", completed: "terminé", yourPaths: "Vos parcours", seeAll: "Tout voir", exerciseDone: "Exercice réussi !", lessonsAvailable: "leçons disponibles",
      resources: "ressources pédagogiques", structuredPaths: "parcours structurés", practiceFormats: "formats pour pratiquer", freeForever: "gratuit et ouvert",
      pathsEyebrow: "Votre chemin d’apprentissage", pathsTitle: "Choisissez votre parcours", pathsText: "Des compétences fondamentales aux modèles avancés, avancez étape par étape selon vos objectifs.",
      methodEyebrow: "Une méthode qui vous fait avancer", methodTitle: "Comprendre, coder,<br><em>maîtriser.</em>", methodText: "Chaque notion est expliquée simplement, mise en contexte, puis appliquée dans un environnement réel.",
      stepOneTitle: "Apprenez l’essentiel", stepOneText: "Des cours structurés pour comprendre sans vous perdre.", stepTwoTitle: "Pratiquez immédiatement", stepTwoText: "Des notebooks Jupyter exécutables avec Binder.", stepThreeTitle: "Progressez à votre rythme", stepThreeText: "Votre avancement est conservé sur votre appareil.", excellentModel: "Excellent — votre modèle explique 94% de la variance.", learnDoing: "Apprendre en faisant", learnDoingText: "Modifiez le code, exécutez-le et observez le résultat.",
      catalogEyebrow: "Bibliothèque ouverte", catalogTitle: "Explorez tous les cours", catalogText: "Trouvez la prochaine compétence à ajouter à votre boîte à outils.", yourProgress: "Votre progression", reset: "Réinitialiser", searchLabel: "Rechercher un cours", level: "Niveau", allLevels: "Tous les niveaux", beginner: "Débutant", intermediate: "Intermédiaire", advanced: "Avancé", format: "Format", allFormats: "Tous les formats", reading: "Lecture", results: "ressources trouvées", clearFilters: "Effacer les filtres", noResultsTitle: "Aucun cours trouvé", noResultsText: "Essayez une autre recherche ou réinitialisez les filtres.", showMore: "Afficher plus de cours",
      aboutEyebrow: "Derrière Learnix", aboutTitle: "Des connaissances ouvertes, pour tous.", aboutText: "Je suis Brell Sanwouo. J’ai créé Learnix pour rendre l’apprentissage de la data plus clair, plus concret et accessible à toute personne curieuse.", discoverProfile: "Découvrir mon profil", contactMe: "Me contacter",
      footerText: "Apprendre la data, librement et durablement.", footerLearn: "Apprendre", footerAbout: "À propos", author: "L’auteur", contact: "Contact", openKnowledge: "Connaissances ouvertes · Fait avec curiosité",
      all: "Tous", lessons: "ressources", viewPath: "Voir le parcours", open: "Ouvrir", launch: "Pratiquer", lesson: "leçon", lessonsPlural: "leçons", progressResetConfirm: "Réinitialiser toute votre progression ?", searchPlaceholder: "Rechercher Python, pandas, SQL…",
      pathDescriptions: { python: "Bases de Python, structures de données, NumPy et maîtrise de pandas.", visualization: "Transformez les données en graphiques clairs avec les bibliothèques essentielles.", statistics: "Décrivez les données et maîtrisez les tests statistiques fondamentaux.", "machine-learning": "Préparez les données et construisez des modèles supervisés ou non supervisés.", databases: "Interrogez, analysez et organisez vos données avec SQL et MongoDB." },
      courseDescriptions: { python: "Développez vos compétences Python et manipulation de données.", visualization: "Apprenez à représenter les données de façon claire et pertinente.", statistics: "Comprenez les concepts statistiques et appliquez-les aux données.", "machine-learning": "Construisez votre intuition et vos compétences en machine learning.", databases: "Apprenez à stocker, interroger et analyser les données." }
    },
    en: {
      navPaths: "Learning paths", navCatalog: "Catalog", navMethod: "Our method", navAbout: "About", start: "Start learning",
      heroEyebrow: "Learn. Practice. Grow.", heroTitle: "Data skills made<br><em>truly accessible.</em>", heroText: "Structured paths to master Python, data analysis and machine learning — with clear lessons and hands-on notebooks.",
      explorePaths: "Explore learning paths", discoverMethod: "Discover our method", freeAccess: "Open access", noAccount: "No account, learn at your pace",
      welcomeBack: "Welcome 👋", continueLearning: "Continue your learning", inProgress: "IN PROGRESS", completed: "completed", yourPaths: "Your paths", seeAll: "See all", exerciseDone: "Exercise completed!", lessonsAvailable: "lessons available",
      resources: "learning resources", structuredPaths: "structured paths", practiceFormats: "learning formats", freeForever: "free and open",
      pathsEyebrow: "Your learning journey", pathsTitle: "Choose your learning path", pathsText: "From core skills to advanced models, move forward step by step toward your goals.",
      methodEyebrow: "A method that moves you forward", methodTitle: "Understand, code,<br><em>master.</em>", methodText: "Every concept is explained clearly, put into context, then applied in a real environment.",
      stepOneTitle: "Learn the essentials", stepOneText: "Structured lessons that help you understand without getting lost.", stepTwoTitle: "Practice right away", stepTwoText: "Executable Jupyter notebooks powered by Binder.", stepThreeTitle: "Grow at your pace", stepThreeText: "Your progress is saved locally on your device.", excellentModel: "Excellent — your model explains 94% of the variance.", learnDoing: "Learn by doing", learnDoingText: "Edit the code, run it and observe the result.",
      catalogEyebrow: "Open library", catalogTitle: "Explore every course", catalogText: "Find the next skill to add to your data toolkit.", yourProgress: "Your progress", reset: "Reset", searchLabel: "Search courses", level: "Level", allLevels: "All levels", beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced", format: "Format", allFormats: "All formats", reading: "Reading", results: "resources found", clearFilters: "Clear filters", noResultsTitle: "No course found", noResultsText: "Try another search or reset your filters.", showMore: "Show more courses",
      aboutEyebrow: "Behind Learnix", aboutTitle: "Open knowledge, for everyone.", aboutText: "I’m Brell Sanwouo. I created Learnix to make learning data skills clearer, more practical and accessible to every curious mind.", discoverProfile: "Discover my profile", contactMe: "Contact me",
      footerText: "Learn data skills, openly and sustainably.", footerLearn: "Learn", footerAbout: "About", author: "The author", contact: "Contact", openKnowledge: "Open knowledge · Made with curiosity",
      all: "All", lessons: "resources", viewPath: "View path", open: "Open", launch: "Practice", lesson: "lesson", lessonsPlural: "lessons", progressResetConfirm: "Reset all your progress?", searchPlaceholder: "Search Python, pandas, SQL…",
      pathDescriptions: { python: "Python foundations, data structures, NumPy and pandas mastery.", visualization: "Turn data into clear charts with the essential visualization libraries.", statistics: "Describe data and master the core principles of statistical testing.", "machine-learning": "Prepare data and build supervised or unsupervised models.", databases: "Query, analyze and organize your data with SQL and MongoDB." },
      courseDescriptions: { python: "Build your Python and data manipulation skills.", visualization: "Learn to represent data clearly and meaningfully.", statistics: "Understand statistical concepts and apply them to data.", "machine-learning": "Build intuition and practical machine learning skills.", databases: "Learn to store, query and analyze data." }
    }
  };

  const categoryConfig = {
    python: { label: "Python", icon: "Py", color: "#438ce6" },
    visualization: { label: "Data Visualisation", icon: "⌁", color: "#0c9c84" },
    statistics: { label: "Statistiques", labelEn: "Statistics", icon: "Σ", color: "#f09545" },
    "machine-learning": { label: "Machine Learning", icon: "ML", color: "#7167e8" },
    databases: { label: "Bases de données", labelEn: "Databases", icon: "DB", color: "#df6573" }
  };

  const els = {
    grid: document.getElementById("course-grid"), tabs: document.getElementById("category-tabs"), search: document.getElementById("course-search"),
    level: document.getElementById("level-filter"), format: document.getElementById("format-filter"), count: document.getElementById("result-count"),
    more: document.getElementById("load-more"), empty: document.getElementById("empty-state"), clear: document.getElementById("clear-filters"),
    pathGrid: document.getElementById("path-grid"), resourceCount: document.getElementById("resource-count"), language: document.getElementById("language-button"),
    languageLabel: document.getElementById("language-label"), progressRing: document.getElementById("progress-ring"), progressPercent: document.getElementById("progress-percent"),
    progressCopy: document.getElementById("progress-copy"), resetProgress: document.getElementById("reset-progress"), menu: document.getElementById("menu-button"), nav: document.getElementById("main-nav")
  };

  const state = { query: "", category: "all", level: "all", format: params.get("type") || "all", visible: pageSize };
  let completed = loadProgress();

  function loadProgress() {
    try { return new Set(JSON.parse(localStorage.getItem(storageKey) || "[]")); }
    catch (_) { return new Set(); }
  }
  function saveProgress() {
    try { localStorage.setItem(storageKey, JSON.stringify([...completed])); } catch (_) { /* storage can be unavailable */ }
  }
  function getCategory(item) {
    const value = `${item.group} ${item.title}`.toLowerCase();
    if (value.includes("machine learning") || value.includes("regression") || value.includes("classification") || value.includes("clustering") || value.includes("time series")) return "machine-learning";
    if (value.includes("statistic") || value.includes("probability") || value.includes("anova") || value.includes("hypothesis")) return "statistics";
    if (value.includes("database") || value.includes("sql") || value.includes("mongo")) return "databases";
    if (value.includes("visual") || value.includes("plotly") || value.includes("matplotlib") || value.includes("seaborn")) return "visualization";
    return "python";
  }
  function getLevel(item) {
    const value = `${item.group} ${item.title}`.toLowerCase();
    if (value.includes("advanced") || value.includes("lstm") || value.includes("anova") || value.includes("chi-squared")) return "advanced";
    if (value.includes("intro") || value.includes("getting start") || value.includes("basic") || value.includes("overview") || value.includes("core concept")) return "beginner";
    return "intermediate";
  }
  function normalize(value) { return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function getResources() {
    const sectionIds = language === "fr" ? new Set(["html-en", "ipynb-fr"]) : new Set(["html-en", "ipynb-en"]);
    return rawData.sections.filter(section => sectionIds.has(section.id)).flatMap(section => section.items.map((item, index) => ({
      ...item, sectionId: section.id, language: section.id.endsWith("fr") ? "fr" : "en", category: getCategory(item), level: getLevel(item), id: `${section.id}:${index}:${item.path}`
    })));
  }
  function categoryLabel(key) { const config = categoryConfig[key]; return language === "en" && config.labelEn ? config.labelEn : config.label; }
  function t(key) { return translations[language][key] || key; }

  function applyLanguage() {
    document.documentElement.lang = language;
    document.title = language === "fr" ? "Learnix — Apprendre la data, autrement" : "Learnix — Learn data differently";
    document.querySelectorAll("[data-i18n]").forEach(el => { const value = translations[language][el.dataset.i18n]; if (value) el.textContent = value; });
    document.querySelectorAll("[data-i18n-html]").forEach(el => { const value = translations[language][el.dataset.i18nHtml]; if (value) el.innerHTML = value; });
    els.languageLabel.textContent = language === "fr" ? "EN" : "FR";
    els.language.setAttribute("aria-label", language === "fr" ? "Switch to English" : "Passer en français");
    els.search.placeholder = t("searchPlaceholder");
  }

  function createPathCard(key, index, resources) {
    const config = categoryConfig[key];
    const count = resources.filter(item => item.category === key).length;
    const card = document.createElement("article");
    card.className = `path-card${index === 1 ? " featured" : ""}`;
    card.style.setProperty("--path-color", config.color);
    card.innerHTML = `<span class="path-icon" aria-hidden="true">${config.icon}</span><h3>${categoryLabel(key)}</h3><p>${t("pathDescriptions")[key]}</p><div class="path-card-footer"><span>${count} ${t("lessons")}</span><button type="button">${t("viewPath")} →</button></div>`;
    card.querySelector("button").addEventListener("click", () => { state.category = key; state.visible = pageSize; renderTabs(); renderCourses(); document.getElementById("catalogue").scrollIntoView(); });
    return card;
  }
  function renderPaths() {
    const resources = getResources();
    els.pathGrid.replaceChildren(...Object.keys(categoryConfig).map((key, index) => createPathCard(key, index, resources)));
    els.resourceCount.textContent = resources.length;
  }
  function renderTabs() {
    const items = [{ key: "all", label: t("all") }, ...Object.keys(categoryConfig).map(key => ({ key, label: categoryLabel(key) }))];
    els.tabs.replaceChildren(...items.map(item => {
      const button = document.createElement("button"); button.type = "button"; button.role = "tab"; button.textContent = item.label; button.dataset.category = item.key; button.setAttribute("aria-selected", String(state.category === item.key));
      button.addEventListener("click", () => { state.category = item.key; state.visible = pageSize; renderTabs(); renderCourses(); }); return button;
    }));
  }
  function filteredResources() {
    const query = normalize(state.query);
    return getResources().filter(item => {
      const matchesQuery = !query || normalize(`${item.title} ${item.group} ${categoryLabel(item.category)}`).includes(query);
      return matchesQuery && (state.category === "all" || item.category === state.category) && (state.level === "all" || item.level === state.level) && (state.format === "all" || item.kind === state.format);
    });
  }
  function courseUrl(item) {
    if (item.kind === "html") return `viewer.html?path=${encodeURIComponent(item.path)}&lang=${language}&id=${encodeURIComponent(item.id)}`;
    const path = (item.jupyterPath || item.path).split("/").map(encodeURIComponent).join("/");
    return `https://mybinder.org/v2/gh/brellsanwouo/open-knowledge/main?urlpath=lab/tree/${path}`;
  }
  function createCourseCard(item) {
    const config = categoryConfig[item.category];
    const card = document.createElement("article"); card.className = "course-card"; card.style.setProperty("--course-color", config.color);
    const top = document.createElement("div"); top.className = "course-card-top"; top.innerHTML = `<span class="course-icon" aria-hidden="true">${config.icon}</span>`;
    const completeButton = document.createElement("button"); completeButton.type = "button"; completeButton.className = `complete-button${completed.has(item.id) ? " is-complete" : ""}`; completeButton.innerHTML = "✓<span class=\"sr-only\">Terminé</span>"; completeButton.title = language === "fr" ? "Marquer comme terminé" : "Mark as complete";
    completeButton.addEventListener("click", () => { completed.has(item.id) ? completed.delete(item.id) : completed.add(item.id); saveProgress(); renderCourses(); updateProgress(); }); top.appendChild(completeButton);
    const badges = document.createElement("div"); badges.className = "course-badges"; badges.innerHTML = `<span class="format-${item.kind === "html" ? "reading" : "notebook"}">${item.kind === "html" ? t("reading") : "Notebook"}</span><span>${t(item.level)}</span><span>${item.language.toUpperCase()}</span>`;
    const title = document.createElement("h3"); title.textContent = item.title;
    const description = document.createElement("p"); description.textContent = t("courseDescriptions")[item.category];
    const footer = document.createElement("div"); footer.className = "course-card-footer";
    const group = document.createElement("span"); group.textContent = categoryLabel(item.category);
    const link = document.createElement("a"); link.href = courseUrl(item); link.textContent = `${item.kind === "html" ? t("open") : t("launch")} →`; if (item.kind === "ipynb") { link.target = "_blank"; link.rel = "noopener"; }
    footer.append(group, link); card.append(top, badges, title, description, footer); return card;
  }
  function renderCourses() {
    const resources = filteredResources(); const visible = resources.slice(0, state.visible);
    els.grid.replaceChildren(...visible.map(createCourseCard)); els.count.textContent = resources.length; els.empty.hidden = resources.length > 0; els.more.hidden = resources.length <= state.visible;
  }
  function updateProgress() {
    const resources = getResources(); const ids = new Set(resources.map(item => item.id)); const count = [...completed].filter(id => ids.has(id)).length; const percent = resources.length ? Math.round(count / resources.length * 100) : 0;
    els.progressPercent.textContent = `${percent}%`; els.progressRing.style.setProperty("--progress", `${percent * 3.6}deg`);
    els.progressCopy.textContent = language === "fr" ? `${count} ${count > 1 ? "leçons terminées" : "leçon terminée"}` : `${count} ${count === 1 ? "lesson" : "lessons"} completed`;
  }
  function resetFilters() { state.query = ""; state.category = "all"; state.level = "all"; state.format = "all"; state.visible = pageSize; els.search.value = ""; els.level.value = "all"; els.format.value = "all"; renderTabs(); renderCourses(); }
  function renderAll() { applyLanguage(); renderPaths(); renderTabs(); renderCourses(); updateProgress(); }

  els.search.addEventListener("input", event => { state.query = event.target.value.trim(); state.visible = pageSize; renderCourses(); });
  els.level.addEventListener("change", event => { state.level = event.target.value; state.visible = pageSize; renderCourses(); });
  els.format.addEventListener("change", event => { state.format = event.target.value; state.visible = pageSize; renderCourses(); });
  els.more.addEventListener("click", () => { state.visible += pageSize; renderCourses(); });
  els.clear.addEventListener("click", resetFilters);
  els.resetProgress.addEventListener("click", () => { if (window.confirm(t("progressResetConfirm"))) { completed.clear(); saveProgress(); renderCourses(); updateProgress(); } });
  els.language.addEventListener("click", () => { language = language === "fr" ? "en" : "fr"; params.set("lang", language); history.replaceState({}, "", `${location.pathname}?${params.toString()}${location.hash}`); renderAll(); });
  els.menu.addEventListener("click", () => { const open = !els.nav.classList.contains("is-open"); els.nav.classList.toggle("is-open", open); els.menu.setAttribute("aria-expanded", String(open)); });
  els.nav.addEventListener("click", () => { els.nav.classList.remove("is-open"); els.menu.setAttribute("aria-expanded", "false"); });
  document.addEventListener("keydown", event => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); els.search.focus(); document.getElementById("catalogue").scrollIntoView(); } });

  if (!["all", "html", "ipynb"].includes(state.format)) state.format = "all";
  els.format.value = state.format;
  renderAll();
  if (params.get("view") === "catalog") requestAnimationFrame(() => document.getElementById("catalogue").scrollIntoView());
})();
