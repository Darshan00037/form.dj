function showRegister() {
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("registerPage").style.display = "block";
}

function showLogin() {
  document.getElementById("registerPage").style.display = "none";
  document.getElementById("loginPage").style.display = "block";
}

function register() {
  let newUser = document.getElementById("newUsername").value.trim();
  let newEmail = document.getElementById("newEmail").value.trim();
  let newPass = document.getElementById("newPassword").value;
  let confirmPass = document.getElementById("confirmPassword").value;
  let registerMsg = document.getElementById("registerMsg");

  if (!newUser || !newEmail || !newPass || !confirmPass) {
    registerMsg.style.color = "red";
    registerMsg.textContent = "⚠️ Please fill all fields!";
    return;
  }

  if (newPass !== confirmPass) {
    registerMsg.style.color = "red";
    registerMsg.textContent = "❌ Passwords do not match!";
    return;
  }

  localStorage.setItem("username", newUser);
  localStorage.setItem("email", newEmail);
  localStorage.setItem("password", newPass);

  registerMsg.style.color = "green";
  registerMsg.textContent = "✅ Registration successful! Redirecting to login...";
  setTimeout(showLogin, 1500);
}

function login() {
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value;
  let errorMsg = document.getElementById("errorMsg");

  let storedUser = localStorage.getItem("username");
  let storedPass = localStorage.getItem("password");

  if (username === storedUser && password === storedPass) {
    errorMsg.style.color = "green";
    errorMsg.textContent = "✅ Login successful!";
    setTimeout(() => alert("Welcome back, " + storedUser + "!"), 600);
  } else {
    errorMsg.style.color = "red";
    errorMsg.textContent = "❌ Invalid Username or Password!";
  }
}

