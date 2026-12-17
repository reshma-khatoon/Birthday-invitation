(() => {
  const control = document.querySelector(".candle-control");
  const cake = document.querySelector(".details-cake");
  const flames = document.querySelector(".candle-flames");
  let gesture;
  let extinguished = false;

  function crossesCandles(x1, y1, x2, y2) {
    const rect = cake.getBoundingClientRect();
    const axes = [
      [x1, x2 - x1, rect.left + rect.width * .25, rect.left + rect.width * .75],
      [y1, y2 - y1, rect.top + rect.height * .1, rect.top + rect.height * .56]
    ];
    let start = 0;
    let end = 1;
    for (const [position, delta, min, max] of axes) {
      if (delta === 0) {
        if (position < min || position > max) return false;
        continue;
      }
      const first = (min - position) / delta;
      const second = (max - position) / delta;
      start = Math.max(start, Math.min(first, second));
      end = Math.min(end, Math.max(first, second));
      if (start > end) return false;
    }
    return true;
  }

  function extinguish() {
    if (extinguished) return;
    extinguished = true;
    gesture = undefined;
    control.classList.add("is-extinguished");
    control.dispatchEvent(new Event("page-turn-prepare"));
  }

  function track(event) {
    if (!gesture || event.pointerId !== gesture.id) return;
    gesture.crossed ||= crossesCandles(gesture.x, gesture.y, event.clientX, event.clientY);
    gesture.x = event.clientX;
    gesture.y = event.clientY;
  }

  control.addEventListener("pointerdown", (event) => {
    if (extinguished || !event.isPrimary || event.button !== 0) return;
    control.dispatchEvent(new Event("page-turn-prepare"));
    gesture = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      x: event.clientX,
      y: event.clientY,
      crossed: crossesCandles(event.clientX, event.clientY, event.clientX, event.clientY)
    };
    control.setPointerCapture(event.pointerId);
  });

  control.addEventListener("pointermove", track);
  control.addEventListener("pointerup", (event) => {
    if (!gesture || event.pointerId !== gesture.id) return;
    track(event);
    const distance = Math.hypot(event.clientX - gesture.startX, event.clientY - gesture.startY);
    const threshold = Math.max(10, Math.min(20, cake.getBoundingClientRect().width * .12));
    if (gesture.crossed && distance >= threshold) extinguish();
    else gesture = undefined;
  });
  control.addEventListener("pointercancel", () => { gesture = undefined; });
  control.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    if (!event.repeat) extinguish();
  });
  flames.addEventListener("animationend", (event) => {
    if (event.target === flames && event.animationName === "candles-out" && extinguished) {
      control.dispatchEvent(new Event("page-turn"));
    }
  });
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    gesture = undefined;
    extinguished = false;
    control.classList.remove("is-extinguished");
  });
})();
