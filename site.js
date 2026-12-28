// Only enable after updating the privacy notice and obtaining any required consent.
const websiteId = "";
if (websiteId && navigator.doNotTrack !== "1" && !navigator.globalPrivacyControl) {
  const script = document.createElement("script");
  script.src = "https://cloud.umami.is/script.js";
  script.dataset.websiteId = websiteId;
  script.defer = true;
  document.head.append(script);
  document.querySelectorAll("[data-event]").forEach(link => {
    link.dataset.umamiEvent = link.dataset.event;
  });
}

document.querySelectorAll("[data-copy]").forEach(button => {
  if (!navigator.clipboard) return;
  button.hidden = false;
  button.setAttribute("aria-live", "polite");
  const number = button.previousElementSibling.getAttribute("href").slice(4);
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(number);
      button.textContent = "已复制";
      setTimeout(() => { button.textContent = "复制"; }, 2000);
    } catch {
      window.prompt("请手动复制号码", number);
    }
  });
});
