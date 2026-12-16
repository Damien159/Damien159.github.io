const form = document.querySelector(".contact-form");

if (form) {
  const status = form.querySelector(".form-status");
  const button = form.querySelector('button[type="submit"]');
  const label = button.textContent;

  const show = (state, text) => {
    status.hidden = false;
    status.dataset.state = state;
    status.textContent = text;
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    button.disabled = true;
    button.textContent = "Wird gesendet...";
    status.hidden = true;

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        form.reset();
        show("success", "Danke für deine Nachricht! Sie ist angekommen und ich melde mich so schnell wie möglich.");
      } else {
        show("error", "Das Senden hat nicht geklappt. Bitte versuche es später noch einmal oder schreib mir direkt per E-Mail.");
      }
    } catch (error) {
      show("error", "Es gab ein Verbindungsproblem. Bitte prüfe deine Internetverbindung und versuche es noch einmal.");
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
}