(() => {
  const form = document.getElementById("contact-form");
  if (!form) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = form.dataset.email || "contact@example.com";
    const name = form.elements.namedItem("name").value.trim();
    const from = form.elements.namedItem("email").value.trim();
    const message = form.elements.namedItem("message").value.trim();

    const subject = `Contact - ${name || "Message"}`;
    const body = `Nom: ${name}\nEmail: ${from}\n\n${message}`;
    const mailto = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  });
})();
