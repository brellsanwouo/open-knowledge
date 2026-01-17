(() => {
  const params = new URLSearchParams(window.location.search);
  const pathParam = params.get("path");
  const frame = document.getElementById("viewer-frame");
  const empty = document.getElementById("viewer-empty");
  const title = document.getElementById("viewer-title");
  const fallbackTitle =
    document.documentElement.lang === "fr" ? "Lecture" : "Reading";

  if (!pathParam) {
    frame.hidden = true;
    empty.hidden = false;
    title.textContent = fallbackTitle;
    return;
  }

  const decodedPath = decodeURIComponent(pathParam);
  frame.src = decodedPath;
  frame.title = fallbackTitle;

  const name = decodedPath.split("/").pop() || fallbackTitle;
  title.textContent = name.replace(/\.html?$/i, "");
})();
