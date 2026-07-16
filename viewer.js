(() => {
  "use strict";
  const params = new URLSearchParams(location.search);
  const language = params.get("lang") === "en" ? "en" : "fr";
  const path = params.get("path");
  const requestedId = params.get("id");
  const data = window.COURSE_DATA || { sections: [] };
  const completedKey = "learnix-completed-lessons";
  const copy = language === "fr" ? {
    course:"Cours", fullscreen:"Plein écran", contents:"Parcours", catalog:"Catalogue", lesson:"Leçon", description:"Cours en lecture libre sur Learnix.", complete:"Marquer comme terminée", done:"Leçon terminée", progress:"Progression du parcours", previous:"Précédent", next:"Suivant", missing:"Cours introuvable", missingText:"Revenez au catalogue pour sélectionner une ressource.", back:"Retour au catalogue"
  } : {
    course:"Course", fullscreen:"Full screen", contents:"Learning path", catalog:"Catalog", lesson:"Lesson", description:"Open-access lesson on Learnix.", complete:"Mark as complete", done:"Lesson completed", progress:"Path progress", previous:"Previous", next:"Next", missing:"Course not found", missingText:"Return to the catalog to select a resource.", back:"Back to catalog"
  };
  const categories = [
    { key:"machine-learning", match:v=>/machine learning|regression|classification|clustering|time series/i.test(v), label:"Machine Learning", badge:"ML", color:"#7167e8" },
    { key:"statistics", match:v=>/statistic|probability|anova|hypothesis/i.test(v), label:language === "fr" ? "Statistiques" : "Statistics", badge:"Σ", color:"#f09545" },
    { key:"databases", match:v=>/database|sql|mongo/i.test(v), label:language === "fr" ? "Bases de données" : "Databases", badge:"DB", color:"#df6573" },
    { key:"visualization", match:v=>/visual|plotly|matplotlib|seaborn/i.test(v), label:"Data Visualisation", badge:"⌁", color:"#0c9c84" },
    { key:"python", match:()=>true, label:"Python", badge:"Py", color:"#438ce6" }
  ];
  const htmlSection = data.sections.find(section => section.id === "html-en");
  const lessons = htmlSection ? htmlSection.items.map((item,index) => ({ ...item, id:`html-en:${index}:${item.path}` })) : [];
  const currentIndex = lessons.findIndex(item => item.path === path || item.id === requestedId);
  const current = lessons[currentIndex];
  const q = id => document.getElementById(id);
  const catalogUrl = `index.html?view=catalog&lang=${language}&type=html`;
  document.documentElement.lang = language;
  q("back-home").href = `index.html?lang=${language}`; q("catalog-link").href = catalogUrl; q("empty-link").href = catalogUrl;
  q("open-label").textContent=copy.fullscreen;q("contents-label").textContent=copy.contents;q("catalog-label").textContent=copy.catalog;q("complete-label").textContent=copy.complete;q("progress-label").textContent=copy.progress;q("previous-label").textContent=copy.previous;q("next-label").textContent=copy.next;q("empty-title").textContent=copy.missing;q("empty-text").textContent=copy.missingText;q("empty-link").textContent=copy.back;

  function readCompleted(){try{return new Set(JSON.parse(localStorage.getItem(completedKey)||"[]"))}catch(_){return new Set()}}
  function saveCompleted(value){try{localStorage.setItem(completedKey,JSON.stringify([...value]))}catch(_){}}
  function lessonUrl(item){return item ? `viewer.html?path=${encodeURIComponent(item.path)}&lang=${language}&id=${encodeURIComponent(item.id)}` : "#"}
  function updateComplete(){const completed=readCompleted();const isComplete=current&&completed.has(current.id);q("complete-lesson").classList.toggle("is-complete",isComplete);q("complete-label").textContent=isComplete?copy.done:copy.complete;const categoryLessons=lessons.filter(item=>categories.find(c=>c.match(`${item.group} ${item.title}`)).key===category.key);const done=categoryLessons.filter(item=>completed.has(item.id)).length;const percent=categoryLessons.length?Math.round(done/categoryLessons.length*100):0;q("path-progress-value").textContent=`${percent}%`;q("path-progress-bar").style.width=`${percent}%`}
  function setNavigation(anchor,item){anchor.href=lessonUrl(item);anchor.classList.toggle("is-disabled",!item);anchor.querySelector("strong").textContent=item?item.title:"—"}

  if(!current){q("viewer-frame").hidden=true;q("viewer-empty").hidden=false;q("lesson-panel").hidden=true;q("viewer-title").textContent=copy.missing;return}
  const category=categories.find(item=>item.match(`${current.group} ${current.title}`));
  const frame=q("viewer-frame");
  frame.addEventListener("load",()=>{
    try {
      const theme=frame.contentDocument.createElement("link");
      theme.rel="stylesheet";
      theme.href=new URL("assets/course-theme.css",location.href).href;
      frame.contentDocument.head.appendChild(theme);
    } catch (_) { /* The reader still works if a document blocks theme injection. */ }
  });
  document.title=`${current.title} — Learnix`;frame.src=current.path;frame.title=current.title;q("open-source").href=current.path;q("viewer-title").textContent=current.title;q("reader-category").textContent=category.label;q("lesson-heading").textContent=current.title;q("lesson-description").textContent=copy.description;q("lesson-badge").textContent=category.badge;q("lesson-badge").style.background=category.color;q("lesson-position").textContent=`${copy.lesson} ${currentIndex+1}/${lessons.length}`;
  setNavigation(q("previous-lesson"),lessons[currentIndex-1]);setNavigation(q("next-lesson"),lessons[currentIndex+1]);updateComplete();
  q("complete-lesson").addEventListener("click",()=>{const completed=readCompleted();completed.has(current.id)?completed.delete(current.id):completed.add(current.id);saveCompleted(completed);updateComplete()});
  q("toggle-sidebar").addEventListener("click",()=>{const shell=document.querySelector(".reader-shell");const closed=shell.classList.toggle("panel-closed");q("toggle-sidebar").setAttribute("aria-expanded",String(!closed))});
})();
