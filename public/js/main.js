document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");

  if (form && status) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const submitBtn = form.querySelector("button[type='submit']");
      const data = Object.fromEntries(new FormData(form).entries());

      status.className = "form-status";
      status.textContent = "";
      submitBtn.disabled = true;
      submitBtn.textContent = "Envoi en cours...";

      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        const result = await response.json();

        if (response.ok && result.ok) {
          status.classList.add("success");
          status.textContent = "Merci ! Votre demande a bien été envoyée, nous revenons vers vous rapidement.";
          form.reset();
        } else {
          status.classList.add("error");
          status.textContent = result.error || "Une erreur est survenue. Merci de réessayer ou de nous appeler directement.";
        }
      } catch (err) {
        status.classList.add("error");
        status.textContent = "Impossible de contacter le serveur. Merci de réessayer ou de nous appeler directement.";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Envoyer la demande";
      }
    });
  }
});
