// Copy email button (contact page)
const email = "michellepartida1125@example.com";
const copyButton = document.getElementById("copy");

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      copyButton.textContent = "Email copied";
    } catch (error) {
      copyButton.textContent = email;
    }
  });
}

// Entrance effect (home page)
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