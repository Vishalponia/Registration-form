const form = document.getElementById("registerForm");
const password = document.getElementById("password");
const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");

password.addEventListener("input", checkStrength);

form.addEventListener("submit", function (e) {
  e.preventDefault();
  validateForm();
});

function showError(input, message) {
  input.classList.add("invalid");
  input.nextElementSibling.innerText = message;
}

function clearError(input) {
  input.classList.remove("invalid");
  input.nextElementSibling.innerText = "";
}

function validateForm() {
  let valid = true;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const confirmPassword = document.getElementById("confirmPassword");
  const phone = document.getElementById("phone");
  const terms = document.getElementById("terms");
  const gender = document.querySelector('input[name="gender"]:checked');

  if (!name.value.trim()) {
    showError(name, "Full name is required");
    valid = false;
  } else clearError(name);

  if (!/^\S+@\S+\.\S+$/.test(email.value)) {
    showError(email, "Invalid email format");
    valid = false;
  } else clearError(email);

  if (!/^(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password.value)) {
    showError(password, "Password must be strong");
    valid = false;
  } else clearError(password);

  if (confirmPassword.value !== password.value) {
    showError(confirmPassword, "Passwords do not match");
    valid = false;
  } else clearError(confirmPassword);

  if (!/^\d{10}$/.test(phone.value)) {
    showError(phone, "Phone must be 10 digits");
    valid = false;
  } else clearError(phone);

  if (!gender) {
    document.querySelector(".radio-group").nextElementSibling.innerText = "Select gender";
    valid = false;
  } else {
    document.querySelector(".radio-group").nextElementSibling.innerText = "";
  }

  if (!terms.checked) {
    terms.parentElement.nextElementSibling.innerText = "Accept terms & conditions";
    valid = false;
  } else {
    terms.parentElement.nextElementSibling.innerText = "";
  }

  if (valid) {
    document.getElementById("successPopup").style.display = "flex";
    form.reset();
    strengthFill.style.width = "0%";
    strengthText.innerText = "";
  }
}

function checkStrength() {
  const val = password.value;
  let strength = 0;

  if (val.length >= 8) strength++;
  if (/\d/.test(val)) strength++;
  if (/[@$!%*?&]/.test(val)) strength++;

  if (strength === 1) {
    strengthFill.style.width = "33%";
    strengthFill.style.background = "red";
    strengthText.innerText = "Weak";
  } else if (strength === 2) {
    strengthFill.style.width = "66%";
    strengthFill.style.background = "orange";
    strengthText.innerText = "Medium";
  } else if (strength === 3) {
    strengthFill.style.width = "100%";
    strengthFill.style.background = "green";
    strengthText.innerText = "Strong";
  }
}

function closePopup() {
  document.getElementById("successPopup").style.display = "none";
}
