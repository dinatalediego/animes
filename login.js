(() => {
  const form = document.querySelector("[data-login-form]");
  const button = document.querySelector("[data-login-button]");
  const status = document.querySelector("[data-login-status]");

  async function alreadyAuthenticated() {
    try {
      const response = await fetch("/api/session", { credentials: "same-origin" });
      if (response.ok) window.location.replace("/game");
    } catch {
      // The form remains available when the status check fails.
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    button.disabled = true;
    status.textContent = "Consultando a cinco narradores poco confiables…";

    const formData = new FormData(form);
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.get("username"),
          password: formData.get("password"),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No se pudo abrir el archivo.");
      status.textContent = "Identidad confirmada. El archivo te estaba esperando.";
      window.location.replace("/game");
    } catch (error) {
      status.textContent = error.message;
      button.disabled = false;
    }
  });

  alreadyAuthenticated();
})();

