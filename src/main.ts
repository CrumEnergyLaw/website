// All content and navigation work in plain HTML. Offer copying when available.
const emailValue = document.querySelector<HTMLAnchorElement>("#firm-email");
const copyButton = document.querySelector<HTMLButtonElement>("#copy-email");
const copyStatus = document.querySelector<HTMLElement>("#copy-status");

if (emailValue && copyButton && copyStatus && navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(emailValue.textContent.trim());
      copyStatus.textContent = "Email address copied.";
    } catch {
      copyStatus.textContent = "Select the email address above to copy it manually.";
    }
  });
}
