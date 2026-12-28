
const home = document.getElementById("home");

if (home) {
  home.animate(
    [
      { opacity: 0, transform: "scale(0.92)" },
      { opacity: 1, transform: "scale(1)" }
    ],
    { duration: 600, easing: "ease" }
  );
}
