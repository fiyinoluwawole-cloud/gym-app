
if (!localStorage.getItem("users")) {
  let users = [
    { email: "admin@ironpeak.com", password: "admin123", role: "admin" },
    { email: "trainer@ironpeak.com", password: "trainer123", role: "trainer" },
    { email: "member@ironpeak.com", password: "member123", role: "member" }
  ];

  localStorage.setItem("users", JSON.stringify(users));
}


document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault(); 


  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

 
  let role = document.querySelector('input[name="role"]:checked').value;


  let users = JSON.parse(localStorage.getItem("users")) || [];

  let foundUser = null;


  for (let i = 0; i < users.length; i++) {
    if (
      users[i].email === email &&
      users[i].password === password &&
      users[i].role === role
    ) {
      foundUser = users[i];
      break;
    }
  }


  if (foundUser) {
    localStorage.setItem("currentUser", JSON.stringify(foundUser));

    if (role === "admin") {
      window.location.href = "admin-dashboard.html";
    } else if (role === "trainer") {
      window.location.href = "trainer-dashboard.html";
    } else {
      window.location.href = "member-dashboard.html";
    }
  } else {
    alert("Invalid login details");
  }
});