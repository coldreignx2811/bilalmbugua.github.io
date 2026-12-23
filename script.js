// DEMO ONLY: this passcode is not secure.
const DEMO_VISITOR_CODE = "WELCOME123";

const gate = document.getElementById("gate");
const site = document.getElementById("site");

document.getElementById("visitor-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const entered = document.getElementById("visitor-code").value;
  const message = document.getElementById("gate-message");

  if (entered === DEMO_VISITOR_CODE) {
    gate.classList.add("hidden");
    site.classList.remove("hidden");
    message.textContent = "";
    window.scrollTo(0, 0);
  } else {
    message.textContent = "That demo passcode is not correct. Try again.";
  }
});

document.getElementById("lock-button").addEventListener("click", () => {
  site.classList.add("hidden");
  gate.classList.remove("hidden");
  document.getElementById("visitor-code").value = "";
  window.scrollTo(0, 0);
});

document.getElementById("request-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("request-message").textContent =
    "Demo only: no details were sent or saved. Real verification requires a secure backend.";
});

document.getElementById("year").textContent = new Date().getFullYear();
