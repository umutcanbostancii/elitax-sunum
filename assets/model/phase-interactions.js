const filters = document.querySelector("[data-filters]");
if (filters) {
  const category = filters.querySelector("#publication-category");
  const years = [...filters.querySelectorAll("#publication-year input")];
  const latestYear = years.at(-1);
  const month = filters.querySelector("#publication-month");
  const groups = [...document.querySelectorAll("[data-publication-group]")].map(section => ({
    section,
    heading: section.querySelector("h2"),
    rows: [...section.querySelectorAll("[data-publication-category]")],
  }));
  const status = filters.querySelector("[role=status]");

  function render() {
    const year = years.find(option => option.checked)?.value;
    let count = 0;
    for (const { section, heading, rows } of groups) {
      const matchesYear = !year || section.dataset.publicationGroup === year;
      let groupCount = 0;
      for (const row of rows) {
        const rowCategory = row.dataset.publicationCategory;
        const matchesCategory = !category.value || rowCategory === category.value ||
          (category.value === "Sirküler" && ["vergi", "sgk"].includes(rowCategory));
        row.hidden = !(matchesYear && matchesCategory &&
          (!month.value || row.dataset.publicationMonth === month.value));
        if (!row.hidden) groupCount++;
      }
      section.hidden = groupCount === 0;
      heading.hidden = Boolean(year);
      count += groupCount;
    }
    status.textContent = count ? count + " yayın" : "Bu seçim için yayın bulunamadı.";
  }

  function setSelect(input, value) {
    input.value = value || "";
    if (input.selectedIndex === -1) input.value = "";
  }

  function readUrl() {
    const query = new URLSearchParams(location.search);
    const type = query.get("tur");
    const kind = query.get("alan");
    setSelect(category, type === "Sirküler" && ["vergi", "sgk"].includes(kind) ? kind : type);
    const requestedYear = years.find(option => option.value === query.get("yil")) || latestYear;
    if (requestedYear) requestedYear.checked = true;
    setSelect(month, query.get("ay"));
    render();
  }

  filters.hidden = false;
  readUrl();
  if (location.hash === "#yayin-filtreleri") filters.scrollIntoView();
  filters.addEventListener("change", () => {
    const url = new URL(location.href);
    const kind = ["vergi", "sgk"].includes(category.value) ? category.value : "";
    const selection = { tur: kind ? "Sirküler" : category.value, alan: kind, yil: years.find(option => option.checked)?.value, ay: month.value };
    for (const [key, value] of Object.entries(selection)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    history.replaceState(history.state, "", url);
    render();
  });
  window.addEventListener("popstate", readUrl);
}
