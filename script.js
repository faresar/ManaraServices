(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  menuButton?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  }));

  document.getElementById("year").textContent = new Date().getFullYear();

  const config = window.MANARA_CONFIG || {};
  const emailText = document.querySelector('[data-contact="email"]');
  if (emailText && config.email && !config.email.startsWith("REPLACE_")) {
    emailText.textContent = config.email;
  } else if (emailText) {
    emailText.textContent = "Add your public contact email in config.js";
  }

  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    const target = config.contactEmail || config.email || "";
    if (!target || target.startsWith("REPLACE_")) {
      note.textContent = "The website owner needs to add a contact email in config.js before this form can be used.";
      note.setAttribute("role", "status");
      return;
    }
    const data = new FormData(form);
    const subject = encodeURIComponent(`Manara website inquiry — ${data.get("topic")}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nTopic: ${data.get("topic")}\n\n${data.get("message")}`
    );
    window.location.href = `mailto:${target}?subject=${subject}&body=${body}`;
    note.textContent = "Your email app should open with the message prepared. Please review and send it there.";
    note.setAttribute("role", "status");
  });
})();
