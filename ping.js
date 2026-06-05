const form = document.getElementById("forms");
const email = document.querySelector('input[type="email"]');
const error = document.querySelector(".error");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (email.value.trim() === "") {
    error.textContent = "Email is required";
    return;
  }

  if (!email.validity.valid) {
    error.textContent = "Please enter a valid email address";
    return;
  }
  error.textContent = "";
  console.log("Valid email:", email.value);
});
