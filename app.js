(() => {
  const data = window.COURSE_DATA;
  const sectionsEl = document.getElementById("sections");
  const filtersEl = document.getElementById("filters");
  const searchInput = document.getElementById("search");
  const clearButton = document.getElementById("clear-search");
  const jupyterInput = document.getElementById("jupyter-base");
  const resetJupyterButton = document.getElementById("reset-jupyter");
  const binderButton = document.getElementById("use-binder");
  const localButton = document.getElementById("use-local");
  const jupyterRootInput = document.getElementById("jupyter-root");
  const resetJupyterRootButton = document.getElementById("reset-jupyter-root");
  const totalCountEl = document.getElementById("total-count");
  const showingCountEl = document.getElementById("showing-count");
  const updatedAtEl = document.getElementById("updated-at");

  if (!data || !sectionsEl) {
    return;
  }

  const mode = document.body.dataset.mode || "all";
  const modeKind =
    mode === "static" ? "html" : mode === "interactive" ? "ipynb" : null;
  const urlParams = new URLSearchParams(window.location.search);
  const contentLanguageParam = urlParams.get("lang");
  const uiLanguage = (document.body.dataset.language || "en")
    .trim()
    .toLowerCase();
  const contentLanguage = (
    document.body.dataset.contentLanguage ||
    contentLanguageParam ||
    "en"
  )
    .trim()
    .toLowerCase();
  const copy =
    uiLanguage === "fr"
      ? {
          empty: "Aucun cours ne correspond a cette recherche.",
          courseLabel: "cours",
          openNote: "S'ouvre via Binder (automatique) ou JupyterLab.",
          labels: { en: "Version Anglaise", fr: "Version Française" },
        }
      : {
          empty: "No course matches your search.",
          courseLabel: "courses",
          openNote: "Opens via Binder (automatic) or JupyterLab.",
          labels: { en: "English Version", fr: "French Version" },
        };
  let allowedSectionIds = null;
  if (mode === "interactive") {
    if (contentLanguage === "fr") {
      allowedSectionIds = new Set(["ipynb-fr"]);
    } else {
      allowedSectionIds = new Set(["ipynb-en"]);
    }
  }
  const activeSections = modeKind
    ? data.sections.filter(
        (section) =>
          section.kind === modeKind &&
          (!allowedSectionIds || allowedSectionIds.has(section.id))
      )
    : data.sections;
  const isInteractive = mode === "interactive";

  const collator = new Intl.Collator(undefined, {
    numeric: true,
    sensitivity: "base",
  });

  const binderBase = (document.body.dataset.binderBase || "").trim();
  const defaultJupyterBase = binderBase || "http://localhost:8888";
  const state = {
    query: "",
    enabled: new Set(activeSections.map((section) => section.id)),
    jupyterBase: "",
    jupyterRoot: "",
  };

  const totalCount = activeSections.reduce(
    (sum, section) => sum + section.items.length,
    0
  );
  totalCountEl.textContent = String(totalCount);
  updatedAtEl.textContent = data.generatedAt || "-";

  const normalize = (value) => value.toLowerCase();

  const encodePath = (value) =>
    value
      .split("/")
      .map((part) => encodeURIComponent(part))
      .join("/");

  const viewerFile = uiLanguage === "fr" ? "viewer-fr.html" : "viewer.html";
  const buildViewerUrl = (path) =>
    `${viewerFile}?path=${encodeURIComponent(path)}`;

  const isBinderBase = (base) =>
    Boolean(base && base.includes("mybinder.org"));

  const buildBinderUrl = (base, path) => {
    try {
      const url = new URL(base);
      const current = url.searchParams.get("urlpath") || "lab/tree";
      const cleaned = current.replace(/\/+$/, "");
      url.searchParams.set("urlpath", `${cleaned}/${encodePath(path)}`);
      return url.toString();
    } catch (error) {
      const separator = base.includes("?") ? "&" : "?";
      return `${base}${separator}urlpath=lab/tree/${encodePath(path)}`;
    }
  };

  const buildJupyterUrl = (base, path) => {
    if (!base) {
      return path;
    }
    if (isBinderBase(base)) {
      return buildBinderUrl(base, path);
    }
    let url;
    try {
      url = new URL(base);
    } catch (error) {
      try {
        url = new URL(`http://${base}`);
      } catch (innerError) {
        return path;
      }
    }

    let pathname = url.pathname || "";
    pathname = pathname.replace(/\/+$/, "");
    if (pathname.endsWith("/lab/tree")) {
      pathname = pathname.slice(0, -9);
    } else if (pathname.endsWith("/lab")) {
      pathname = pathname.slice(0, -4);
    }
    url.pathname = `${pathname}/lab/tree/${encodePath(path)}`;
    return url.toString();
  };

  const joinPaths = (rootPath, filePath) => {
    if (!rootPath) {
      return filePath;
    }
    const trimmedRoot = rootPath.replace(/\/+$/, "");
    const trimmedFile = filePath.replace(/^\/+/, "");
    return `${trimmedRoot}/${trimmedFile}`;
  };

  const resolveJupyterBase = () =>
    isInteractive ? state.jupyterBase || defaultJupyterBase : "";

  const loadJupyterBase = () => {
    if (!jupyterInput) {
      return defaultJupyterBase;
    }
    try {
      return localStorage.getItem("jupyterBase") || defaultJupyterBase;
    } catch (error) {
      return defaultJupyterBase;
    }
  };

  const loadJupyterRoot = () => {
    if (!jupyterRootInput) {
      return "";
    }
    try {
      return localStorage.getItem("jupyterRoot") || "";
    } catch (error) {
      return "";
    }
  };

  const groupItems = (items) => {
    const groups = new Map();
    items.forEach((item) => {
      const key = item.group || "General";
      if (!groups.has(key)) {
        groups.set(key, []);
      }
      groups.get(key).push(item);
    });
    return groups;
  };

  const buildFilters = () => {
    filtersEl.innerHTML = "";
    activeSections.forEach((section) => {
      const label = document.createElement("label");
      label.className = "filter";
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = true;
      input.addEventListener("change", () => {
        if (input.checked) {
          state.enabled.add(section.id);
        } else {
          state.enabled.delete(section.id);
        }
        render();
      });
      const text = document.createElement("span");
      text.textContent = section.label;
      label.append(input, text);
      filtersEl.appendChild(label);
    });
  };

  const filterItems = (items) => {
    if (!state.query) {
      return items;
    }
    const query = normalize(state.query);
    return items.filter((item) => {
      const haystack = `${item.title} ${item.group}`.toLowerCase();
      return haystack.includes(query);
    });
  };

  const renderSection = (section, items) => {
    const wrapper = document.createElement("section");
    wrapper.className = "section";

    if (mode !== "static") {
      const header = document.createElement("div");
      header.className = "section-header";
      const headerTop = document.createElement("div");
      headerTop.className = "section-heading";
      const heading = document.createElement("h2");
      const headingText =
        mode === "interactive" && section.kind === "ipynb"
          ? copy.labels[contentLanguage] || section.label
          : section.label;
      heading.textContent = headingText;
      headerTop.appendChild(heading);
      header.appendChild(headerTop);
      if (section.kind === "ipynb") {
        const note = document.createElement("p");
        note.className = "section-note";
        note.textContent = copy.openNote;
        header.appendChild(note);
      }
      wrapper.appendChild(header);
    }

    const groups = groupItems(items);
    const sortedGroups = Array.from(groups.entries()).sort((a, b) =>
      collator.compare(a[0], b[0])
    );

    sortedGroups.forEach(([groupName, groupItems], index) => {
      groupItems.sort((a, b) => collator.compare(a.title, b.title));
      const details = document.createElement("details");
      details.className = "group";
      details.open = Boolean(state.query) || index === 0;

      const summary = document.createElement("summary");
      const prettyGroup = groupName.split("/").join(" / ");
      const count = document.createElement("span");
      count.className = "count";
      count.textContent = `${groupItems.length} ${copy.courseLabel}`;

      const groupTitle = document.createElement("span");
      groupTitle.textContent = prettyGroup;
      summary.append(groupTitle, count);

      const cards = document.createElement("div");
      cards.className = "cards";

      groupItems.forEach((item) => {
        const isNotebook = item.kind === "ipynb";
        const notebookPath = item.jupyterPath || item.path;
        const usingBinder = isBinderBase(resolveJupyterBase());
        const fullNotebookPath = usingBinder
          ? notebookPath
          : joinPaths(state.jupyterRoot, notebookPath);
        const htmlPath = item.viewerPath || item.path;
        const card = document.createElement("a");
        card.className = "card";
        if (isNotebook) {
          card.classList.add("card-ipynb");
        }
        card.href = isNotebook
          ? buildJupyterUrl(resolveJupyterBase(), fullNotebookPath)
          : buildViewerUrl(htmlPath);
        card.target = "_blank";
        card.rel = "noopener";
        card.title = isNotebook ? fullNotebookPath : htmlPath;

        const title = document.createElement("div");
        title.className = "card-title";
        title.textContent = item.title;
        card.append(title);
        cards.appendChild(card);
      });

      details.append(summary, cards);
      wrapper.appendChild(details);
    });

    return wrapper;
  };

  const render = () => {
    sectionsEl.innerHTML = "";
    let showing = 0;

    activeSections.forEach((section) => {
      if (!state.enabled.has(section.id)) {
        return;
      }
      const filtered = filterItems(section.items);
      if (filtered.length === 0) {
        return;
      }
      showing += filtered.length;
      sectionsEl.appendChild(renderSection(section, filtered));
    });

    showingCountEl.textContent = String(showing);

    if (showing === 0) {
      const empty = document.createElement("div");
      empty.className = "empty";
      empty.textContent = copy.empty;
      sectionsEl.appendChild(empty);
    }
  };

  searchInput.addEventListener("input", (event) => {
    state.query = event.target.value.trim();
    render();
  });

  clearButton.addEventListener("click", () => {
    searchInput.value = "";
    state.query = "";
    searchInput.focus();
    render();
  });

  if (isInteractive) {
    const languageToggle = document.getElementById("language-toggle");
    if (languageToggle) {
      if (uiLanguage === "fr") {
        languageToggle.textContent = "🇬🇧 Version Anglaise ici.";
        languageToggle.setAttribute("href", "interactive.html");
      } else {
        languageToggle.textContent = "🇫🇷 Version Française ici.";
        languageToggle.setAttribute("href", "interactive-fr.html");
      }
    }
    state.jupyterBase = loadJupyterBase();
    state.jupyterRoot = loadJupyterRoot();
    if (jupyterInput) {
      jupyterInput.value = state.jupyterBase;
      jupyterInput.addEventListener("input", (event) => {
        state.jupyterBase = event.target.value.trim();
        try {
          if (state.jupyterBase) {
            localStorage.setItem("jupyterBase", state.jupyterBase);
          } else {
            localStorage.removeItem("jupyterBase");
          }
        } catch (error) {
          // Ignore storage failures in private mode.
        }
        render();
      });
    }

    if (jupyterRootInput) {
      jupyterRootInput.value = state.jupyterRoot;
      jupyterRootInput.addEventListener("input", (event) => {
        state.jupyterRoot = event.target.value.trim();
        try {
          if (state.jupyterRoot) {
            localStorage.setItem("jupyterRoot", state.jupyterRoot);
          } else {
            localStorage.removeItem("jupyterRoot");
          }
        } catch (error) {
          // Ignore storage failures in private mode.
        }
        render();
      });
    }

    if (resetJupyterButton) {
      resetJupyterButton.addEventListener("click", () => {
        state.jupyterBase = defaultJupyterBase;
        if (jupyterInput) {
          jupyterInput.value = state.jupyterBase;
        }
        try {
          localStorage.setItem("jupyterBase", state.jupyterBase);
        } catch (error) {
          // Ignore storage failures in private mode.
        }
        render();
      });
    }

    if (binderButton) {
      binderButton.addEventListener("click", () => {
        if (!binderBase) {
          return;
        }
        state.jupyterBase = binderBase;
        if (jupyterInput) {
          jupyterInput.value = state.jupyterBase;
        }
        try {
          localStorage.setItem("jupyterBase", state.jupyterBase);
        } catch (error) {
          // Ignore storage failures in private mode.
        }
        render();
      });
    }

    if (localButton) {
      localButton.addEventListener("click", () => {
        state.jupyterBase = "http://localhost:8888";
        if (jupyterInput) {
          jupyterInput.value = state.jupyterBase;
        }
        try {
          localStorage.setItem("jupyterBase", state.jupyterBase);
        } catch (error) {
          // Ignore storage failures in private mode.
        }
        render();
      });
    }

    if (resetJupyterRootButton) {
      resetJupyterRootButton.addEventListener("click", () => {
        state.jupyterRoot = "";
        if (jupyterRootInput) {
          jupyterRootInput.value = "";
        }
        try {
          localStorage.removeItem("jupyterRoot");
        } catch (error) {
          // Ignore storage failures in private mode.
        }
        render();
      });
    }
  }

  const filtersWrapper = filtersEl ? filtersEl.closest(".filters") : null;
  if (filtersWrapper && activeSections.length <= 1) {
    filtersWrapper.style.display = "none";
  }

  buildFilters();
  render();
})();
