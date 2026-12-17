(() => {
  const gifts = document.querySelectorAll(".surprise-gift");
  const next = document.querySelector(".next-star");
  const status = document.getElementById("gift-status");
  const opened = new Set();

  gifts.forEach((gift) => {
    const message = document.getElementById(gift.getAttribute("aria-controls"));
    const lid = gift.querySelector(".gift-lid");
    const close = message.querySelector(".close-surprise");

    gift.addEventListener("click", () => {
      if (gift.classList.contains("is-open")) return;
      gift.classList.add("is-open");
    });

    close.addEventListener("click", () => {
      gift.classList.remove("is-open");
      gift.setAttribute("aria-expanded", "false");
      message.hidden = true;
      gift.focus();
    });

    lid.addEventListener("animationend", (event) => {
      if (event.target !== lid || event.animationName !== "gift-lid-open" || !gift.classList.contains("is-open")) return;
      gift.setAttribute("aria-expanded", "true");
      message.hidden = false;
      opened.add(gift);
      if (opened.size === gifts.length && next.hidden) {
        next.hidden = false;
        status.textContent = "All gifts have been opened. The next surprise is ready.";
      }
    });
  });
})();
