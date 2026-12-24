// Envoie le formulaire de rendez-vous à Netlify Forms sans quitter la page.
// Sans JavaScript, le formulaire fonctionne quand même et mène à merci.html.
const form = document.querySelector("#rdv-form");
const button = document.querySelector("#rdv-send");
const error = document.querySelector("#rdv-error");
const outcome = document.querySelector("#rdv-outcome");

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    error.textContent = "";
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.hidden = true;
      outcome.hidden = false;
      outcome.className = "rdv-ok";
      outcome.textContent = "Merci, votre demande a été transmise au cabinet. Nous vous recontacterons rapidement.";
    } catch {
      error.textContent = "Impossible d’envoyer la demande. Veuillez réessayer ou appeler le cabinet au 05 47 27 44 66.";
      button.disabled = false;
      button.removeAttribute("aria-busy");
    }
  });
}
