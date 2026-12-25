// Add a break only if a whole group would straddle the opening screen.
const stacked = window.matchMedia("(max-width: 44rem)");
const header = document.querySelector<HTMLElement>(".masthead");
const hero = document.querySelector<HTMLElement>(".hero");
const nextLink = document.createElement("a");
nextLink.className = "next-section";

function breakBefore(group: HTMLElement, fold: number): HTMLElement {
  if (group.matches(".services section:first-child")) {
    return group.closest<HTMLElement>(".band") ?? group;
  }
  // On wide screens the three examples form a row beneath the service summaries.
  if (group.matches(".services")) {
    const examples = group.querySelector<HTMLElement>("#examples");
    if (examples && examples.getBoundingClientRect().top + window.scrollY < fold) return examples;
    return group.closest<HTMLElement>(".band") ?? group;
  }
  return group;
}

function placeSectionBreak() {
  nextLink.remove();
  const previous = document.querySelector<HTMLElement>(".page-break");
  previous?.classList.remove("page-break");
  previous?.style.removeProperty("--page-gap");

  if (hero) {
    // Let the desktop homepage flow continuously through the footer.
    if (!stacked.matches) return;
    if (header) hero.style.setProperty("--header-height", `${header.getBoundingClientRect().height}px`);
  }

  const fold = document.documentElement.clientHeight;
  if (document.documentElement.scrollHeight <= fold) return;

  const groups = stacked.matches
    ? "#practice, #approach, .services section, #inquiry, .footer"
    : "#practice, #approach, .services, #contact-information, .footer";
  for (const group of document.querySelectorAll<HTMLElement>(groups)) {
    const rect = group.getBoundingClientRect();
    if (rect.bottom + window.scrollY <= fold) continue;
    if (rect.top + window.scrollY >= fold) return;

    const target = breakBefore(group, fold);
    const gap = fold - (target.getBoundingClientRect().top + window.scrollY);
    if (gap <= 0 || gap > fold * 0.6) return;

    target.classList.add("page-break");
    target.style.setProperty("--page-gap", `${gap}px`);
    if (target.id && gap > 72) {
      const labels: Record<string, string> = {
        "practice-areas": "Practice Areas",
        examples: "Illustrative Matters",
      };
      nextLink.textContent = labels[target.id] ?? target.querySelector("h2, h3")?.textContent ?? "Continue";
      nextLink.href = `#${target.id}`;
      nextLink.style.top = `${fold}px`;
      target.before(nextLink);
    }
    return;
  }
}

const layoutObserver = new ResizeObserver(placeSectionBreak);
document.querySelectorAll(".masthead, .contact-details").forEach(element => layoutObserver.observe(element));
window.addEventListener("resize", placeSectionBreak);
