const form = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");

const email = document.getElementById("email");
const emailError = document.getElementById("emailError");

const phone = document.getElementById("phone");
const phoneError = document.getElementById("phoneError");

const subject = document.getElementById("subject");
const subjectError = document.getElementById("subjectError");

const password = document.getElementById("password");
const passwordError = document.getElementById("passwordError");

phone.addEventListener("input", () => {
  phone.value = phone.value.replace(/\D/g, '').slice(0, 10);
  validatePhone();
});

function validateEmail() {
  const value = email.value.trim();
  const isValid = value.endsWith("@gmail.com");
  email.classList.toggle("error-highlight", !isValid);
  emailError.classList.toggle("active", !isValid);
  return isValid;
}

function validatePhone() {
  const value = phone.value.trim();
  const isValid = /^\d{10}$/.test(value); // exactly 10 digits
  phone.classList.toggle("error-highlight", !isValid);
  phoneError.classList.toggle("active", !isValid);
  return isValid;
}

function validateSubject() {
  const value = subject.value.trim();
  const isValid = value.length >= 5;
  subject.classList.toggle("error-highlight", !isValid);
  subjectError.classList.toggle("active", !isValid);
  return isValid;
}

function validatePassword() {
  const value = password.value.trim();
  const isValid = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/.test(value);
  password.classList.toggle("error-highlight", !isValid);
  passwordError.classList.toggle("active", !isValid);
  return isValid;
}

form.addEventListener("input", () => {
  const allValid = form.checkValidity() && validateEmail() && validatePhone() && validateSubject() && validatePassword();
  submitBtn.disabled = !allValid;
});

email.addEventListener("blur", validateEmail);
phone.addEventListener("blur", validatePhone);
subject.addEventListener("blur", validateSubject);
password.addEventListener("blur", validatePassword);