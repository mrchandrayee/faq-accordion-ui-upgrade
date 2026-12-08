(() => {
  document.querySelectorAll(".accordion").forEach(accordion => {
    const triggers = [...accordion.querySelectorAll(".faq-trigger")];

    function closeItem(trigger) {
      const answer = document.getElementById(trigger.getAttribute("aria-controls"));
      trigger.setAttribute("aria-expanded", "false");
      answer.hidden = true;
      const icon = trigger.querySelector(".toggle-icon");
      if (icon) icon.textContent = "+";
    }

    function openItem(trigger) {
      const answer = document.getElementById(trigger.getAttribute("aria-controls"));
      trigger.setAttribute("aria-expanded", "true");
      answer.hidden = false;
      const icon = trigger.querySelector(".toggle-icon");
      if (icon) icon.textContent = "−";
    }

    triggers.forEach(trigger => {
      trigger.addEventListener("click", () => {
        const isOpen = trigger.getAttribute("aria-expanded") === "true";
        // Only one answer stays open in each accordion at a time.
        triggers.forEach(closeItem);
        if (!isOpen) openItem(trigger);
      });
    });
  });
})();