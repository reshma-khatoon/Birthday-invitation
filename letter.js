(() => {
  const stage = document.getElementById("letter-stage");
  const envelope = document.getElementById("envelope");
  const envelopePosition = document.getElementById("envelope-position");
  const sheet = document.getElementById("letter-sheet");
  const status = document.getElementById("letter-status");

  envelope.addEventListener("click", () => {
    if (stage.classList.contains("is-opening")) return;
    envelope.disabled = true;
    stage.classList.add("is-opening");
  });

  sheet.addEventListener("animationend", (event) => {
    if (event.target !== sheet || event.animationName !== "letter-rise") return;
    envelopePosition.hidden = true;
    sheet.inert = false;
    sheet.setAttribute("aria-hidden", "false");
    status.textContent = "Your birthday letter is open.";
  });
})();
