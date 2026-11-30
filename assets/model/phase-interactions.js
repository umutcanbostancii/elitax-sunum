const filters = document.querySelector("[data-filters]");
if (filters) {
  const cards = [...document.querySelectorAll("[data-publication-type]")];
  const options = [...filters.querySelectorAll("button[data-filter]")];
  const year = filters.querySelector("[data-publication-year-filter]");
  const status = document.querySelector("[data-filter-status]");
  const sources = document.querySelector("[data-publication-sources]");
  const references = [...document.querySelectorAll("[data-reference-year]")];

  function render(kind) {
    for (const option of options) {
      option.setAttribute("aria-pressed", String(option.dataset.filter === kind));
    }
    for (const card of cards) {
      card.hidden = Boolean((kind && card.dataset.publicationType !== kind) ||
        (year.value && card.dataset.publicationYear !== year.value));
    }
    for (const reference of references) {
      reference.hidden = Boolean((kind && kind !== "Sirküler") ||
        (year.value && reference.dataset.referenceYear !== year.value));
    }
    if (sources) sources.hidden = references.every(reference => reference.hidden);
    const count = cards.filter(card => !card.hidden).length;
    status.textContent = count ? count + " yayın" :
      (sources && !sources.hidden ? "Bu seçim için ELITAX Şirketler Grubu yayını bulunamadı. Dış kaynak arşivi aşağıda." :
        "Bu seçim için yayın bulunamadı.");
  }

  function readUrl() {
    const query = new URLSearchParams(location.search);
    const kind = query.get("tur");
    year.value = [...year.options].some(option => option.value === query.get("yil")) ? query.get("yil") : "";
    render(options.some(option => option.dataset.filter === kind) ? kind : "");
  }

  function select(kind) {
    const url = new URL(location.href);
    for (const [name, value] of [["tur", kind], ["yil", year.value]]) {
      if (value) url.searchParams.set(name, value);
      else url.searchParams.delete(name);
    }
    history.replaceState(history.state, "", url);
    render(kind);
  }

  filters.hidden = false;
  readUrl();
  filters.addEventListener("click", event => {
    const button = event.target.closest("button[data-filter]");
    if (button) select(button.dataset.filter);
  });
  year.addEventListener("change", () => select(options.find(button => button.getAttribute("aria-pressed") === "true").dataset.filter));
  window.addEventListener("popstate", readUrl);
}
