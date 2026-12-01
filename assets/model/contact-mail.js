(() => {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const hasLocalInbox = form.getAttribute("action") === "/api/iletisim"
    && ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  if (hasLocalInbox) return;

  const fields = form.querySelector("[data-contact-fields]");
  const status = form.querySelector("[data-contact-status]");
  const topic = form.elements.namedItem("konu");
  const requestedTopic = new URLSearchParams(location.search).get("konu");
  if (requestedTopic && Array.from(topic.options).some(option => option.value === requestedTopic)) {
    topic.value = requestedTopic;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    status.textContent = "Mesajınız gönderilemedi. Form üzerinden gönderim henüz etkin değil.";
    status.focus();
  });

  document.getElementById("form-note").textContent = "Form üzerinden gönderim henüz etkin değil.";
  status.textContent = "";
  fields.disabled = false;
  form.closest(".elitax-form-section").hidden = false;
  document.querySelector("[data-public-contact]").hidden = true;
})();
