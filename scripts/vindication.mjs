const MODULE_ID = "pf1-vindication";
const TAB_ID = "vindication";
const TAB_LABEL = "Vindication";

Hooks.on("renderActorSheet", (app, html, data) => {
  if (app.document?.type !== "character" && app.document?.type !== "npc") return;

  const element = html instanceof jQuery ? html[0] : html;

  const nav = element.querySelector('nav.sheet-navigation[data-group="primary"]');
  if (!nav) return;

  if (nav.querySelector(`[data-tab="${TAB_ID}"]`)) return;

  const summaryTab = nav.querySelector('[data-tab="summary"]');
  if (!summaryTab) return;

  const vindicationLink = document.createElement("a");
  vindicationLink.classList.add("item");
  vindicationLink.dataset.tab = TAB_ID;
  vindicationLink.dataset.group = "primary";
  vindicationLink.dataset.action = "tab";
  vindicationLink.textContent = TAB_LABEL;
  summaryTab.after(vindicationLink);

  const primaryBody = element.querySelector("section.primary-body");
  if (!primaryBody) return;

  const summaryPanel = primaryBody.querySelector('.tab.summary[data-tab="summary"]');
  if (!summaryPanel) return;

  const vindicationPanel = document.createElement("div");
  vindicationPanel.classList.add("tab", TAB_ID);
  vindicationPanel.dataset.group = "primary";
  vindicationPanel.dataset.tab = TAB_ID;
  vindicationPanel.innerHTML = summaryPanel.innerHTML;
  summaryPanel.after(vindicationPanel);
});

Hooks.on("renderApplicationV2", (app, html) => {
  if (!app.document || (app.document.type !== "character" && app.document.type !== "npc")) return;
  if (!app.element?.classList.contains("pf1")) return;

  const element = app.element;

  const nav = element.querySelector('nav.sheet-navigation[data-group="primary"]');
  if (!nav) return;

  if (nav.querySelector(`[data-tab="${TAB_ID}"]`)) return;

  const summaryTab = nav.querySelector('[data-tab="summary"]');
  if (!summaryTab) return;

  const vindicationLink = document.createElement("a");
  vindicationLink.classList.add("item");
  vindicationLink.dataset.tab = TAB_ID;
  vindicationLink.dataset.group = "primary";
  vindicationLink.dataset.action = "tab";
  vindicationLink.textContent = TAB_LABEL;
  summaryTab.after(vindicationLink);

  const primaryBody = element.querySelector("section.primary-body");
  if (!primaryBody) return;

  const summaryPanel = primaryBody.querySelector('.tab.summary[data-tab="summary"]');
  if (!summaryPanel) return;

  const vindicationPanel = document.createElement("div");
  vindicationPanel.classList.add("tab", TAB_ID);
  vindicationPanel.dataset.group = "primary";
  vindicationPanel.dataset.tab = TAB_ID;
  vindicationPanel.innerHTML = summaryPanel.innerHTML;
  summaryPanel.after(vindicationPanel);
});
