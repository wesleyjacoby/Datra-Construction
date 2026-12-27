const RECAPTCHA_KEY = "6LcDew0pAAAAAHvpl49xlMHOAZ-S5EMnMGRC_zFK";

document.getElementById("year").textContent = new Date().getFullYear();

// The number is visible without JavaScript. With it, reveal on request.
const showButtons = document.querySelectorAll(".show-number");
const numbers = document.querySelectorAll(".number");
showButtons.forEach((button) => (button.hidden = false));
numbers.forEach((number) => (number.hidden = true));
showButtons.forEach((button, i) =>
  button.addEventListener("click", () => {
    showButtons.forEach((b) => (b.hidden = true));
    numbers.forEach((n) => (n.hidden = false));
    numbers[i].focus();
  })
);

const form = document.getElementById("contact-form");
const submit = form.querySelector("[type=submit]");
const success = document.querySelector(".status.success");
const failure = document.querySelector(".status.error");

// The submit event only fires once the required fields are valid.
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  submit.disabled = true;
  submit.textContent = "Sending…";
  failure.hidden = true;

  try {
    if (!window.grecaptcha) throw new Error("reCAPTCHA did not load");
    await new Promise((resolve) => grecaptcha.ready(resolve));
    const token = await grecaptcha.execute(RECAPTCHA_KEY, { action: "submit" });

    const data = new FormData(form);
    data.append("recaptcha_token", token);
    const response = await fetch("php/process_form.php", { method: "POST", body: data });
    const result = await response.json();
    if (result.status !== "success") throw new Error("Server rejected the message");

    form.hidden = true;
    success.hidden = false;
  } catch (error) {
    failure.hidden = false;
    submit.disabled = false;
    submit.textContent = "Send message";
  }
});
