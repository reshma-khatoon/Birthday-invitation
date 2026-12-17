(() => {
  const page = document.getElementById("finale-page");
  const celebrate = document.getElementById("celebrate");

  celebrate.addEventListener("click", () => {
    page.classList.remove("is-celebrating");
    void page.offsetWidth;
    page.classList.add("is-celebrating");
  });
})();
