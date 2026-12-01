(() => {
  const form = document.querySelector("[data-contact-recipient]");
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
    const values = new FormData(form);
    const name = values.get("ad").trim();
    const email = values.get("eposta").trim();
    const message = values.get("mesaj").trim();
    if (!name || !message) {
      status.textContent = "Lütfen adınızı ve mesajınızı yazın.";
      status.focus();
      return;
    }

    const subject = encodeURIComponent(values.get("konu"));
    const body = encodeURIComponent(
      [`Ad Soyad: ${name}`, `E-posta: ${email}`, "", message]
        .join("\n")
        .replace(/\r?\n/g, "\r\n")
    );

    status.textContent = "Taslağı e-posta uygulamanızdan gönderebilirsiniz.";
    window.location.href = `mailto:${form.dataset.contactRecipient}?subject=${subject}&body=${body}`;
  });

  document.getElementById("form-note").textContent = "Konu ve mesajınızı yazın. Taslağı e-posta uygulamanızda açıp gönderebilirsiniz.";
  form.querySelector("[data-contact-submit-label]").textContent = "E-posta taslağını aç";
  status.textContent = "";
  fields.disabled = false;
  form.closest(".elitax-form-section").hidden = false;
  document.querySelector("[data-public-contact]").hidden = true;
})();
