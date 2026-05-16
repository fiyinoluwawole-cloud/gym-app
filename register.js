
document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("regName").value.trim();
  let email = document.getElementById("regEmail").value.trim();
  let phone = document.getElementById("regPhone").value.trim();
  let password = document.getElementById("regPassword").value;
  let confirmPassword = document.getElementById("regConfirmPassword").value;

  let role = document.querySelector('input[name="reg_role"]:checked').value;
  let termsChecked = document.getElementById("agreeTerms").checked;

  let users = JSON.parse(localStorage.getItem("users")) || [];

 if (name === "" || email === "" || phone === "" || password === "" || confirmPassword === "") {
    alert("Please fill all fields");
    return;
  }

  if (!termsChecked) {
    alert("You must agree to the terms");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      alert("Email already registered");
      return;
    }
  }

  let newUser = {
    name: name,
    email: email,
    phone: phone,
    password: password,
    role: role
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));


  localStorage.setItem("currentUser", JSON.stringify(newUser));

  alert("Registration successful!");


  if (role === "admin") {
    window.location.href = "admin-dashboard.html";
  } else if (role === "trainer") {
    window.location.href = "trainer-dashboard.html";
  } else {
    window.location.href = "member-dashboard.html";
  }
});