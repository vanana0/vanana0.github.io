(() => {
  "use strict";
  const resume = document.getElementById("resume-dialog");
  const project = document.getElementById("project-dialog");
  let lastTrigger = null;
  function open(dialog, trigger) {
    if (dialog.open) return;
    lastTrigger = trigger;
    dialog.showModal();
    dialog.querySelector("[data-close]")?.focus({preventScroll:true});
  }
  // The download link is the single source of truth for the actual PDF.
  const resumeDownload = document.getElementById("resume-download");
  const resumeFrame = document.getElementById("resume-pdf");
  const resumeOpen = document.getElementById("resume-open");
  const resumeFileName = document.getElementById("resume-file-name");

  document.querySelectorAll("[data-resume]").forEach(button => button.addEventListener("click", () => {
    const pdfUrl = resumeDownload.href;
    resumeOpen.href = pdfUrl;
    resumeFileName.textContent = decodeURIComponent(new URL(pdfUrl).pathname.split("/").pop());
    if (resumeFrame.getAttribute("src") !== pdfUrl) {
      resumeFrame.src = pdfUrl;
    }
    open(resume, button);
  }));
  document.querySelectorAll("[data-project]").forEach(button => button.addEventListener("click", () => {
    document.getElementById("project-dialog-title").textContent = button.dataset.project;
    const img = document.getElementById("project-image");
    img.src = button.dataset.image;
    img.alt = button.querySelector("img").alt;
    open(project, button);
  }));
  for (const dialog of [resume, project]) {
    dialog.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => dialog.close()));
    dialog.addEventListener("click", (e) => {
      const rect = dialog.getBoundingClientRect();
      if (e.target === dialog && (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)) dialog.close();
    });
    dialog.addEventListener("close", () => {
      lastTrigger?.focus({preventScroll:true});
      lastTrigger = null;
    });
  }
  document.getElementById("year").textContent = new Date().getFullYear();
})();
