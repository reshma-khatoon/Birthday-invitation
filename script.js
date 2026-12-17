const stage = document.getElementById("opening-stage");
const balloonScene = document.getElementById("balloon-scene");
const balloon = document.getElementById("balloon");
const revealedCard = document.getElementById("revealed-card");
const replay = document.getElementById("replay");
const statusText = document.getElementById("status-text");

balloon.addEventListener("click", () => {
  if (stage.classList.contains("is-popping")) return;
  balloon.disabled = true;
  stage.classList.add("is-popping");
});

balloonScene.addEventListener("animationend", (event) => {
  if (event.target !== balloonScene || event.animationName !== "balloon-sequence") return;
  balloonScene.hidden = true;
  stage.classList.add("is-revealed");
  revealedCard.inert = false;
  revealedCard.setAttribute("aria-hidden", "false");
  replay.hidden = false;
  statusText.textContent = "A LITTLE MAGIC, JUST FOR YOU";
});

replay.addEventListener("click", () => {
  revealedCard.inert = true;
  revealedCard.setAttribute("aria-hidden", "true");
  stage.classList.remove("is-popping", "is-revealed");
  balloonScene.hidden = false;
  balloon.disabled = false;
  replay.hidden = true;
  statusText.textContent = "A LITTLE MAGIC IS IN THE AIR";
  balloon.focus();
});
