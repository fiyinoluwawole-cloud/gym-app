
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser || currentUser.role !== "admin") {
  window.location.href = "index.html";
}


document.querySelector(".user-name").innerText = currentUser.name || "Admin";
document.querySelector(".topbar-title").innerText = "Welcome, " + (currentUser.name || "Admin");


document.getElementById("nav-logout").addEventListener("click", function () {
  localStorage.removeItem("currentUser");
});


let members = JSON.parse(localStorage.getItem("members")) || [];


document.getElementById("addMemberQuickBtn").addEventListener("click", function () {
  let name = prompt("Enter member name:");
  let phone = prompt("Enter phone:");
  let plan = prompt("Monthly or Annual?");

  if (!name || !phone || !plan) {
    alert("All fields required");
    return;
  }

  let now = new Date();
  let expiry = new Date();

  if (plan.toLowerCase() === "monthly") {
    expiry.setMonth(expiry.getMonth() + 1);
  } else {
    expiry.setFullYear(expiry.getFullYear() + 1);
  }

  let newMember = {
    id: "MBR-" + Date.now(),
    name: name,
    phone: phone,
    plan: plan,
    joinDate: now.getTime(),
    expiryDate: expiry.getTime()
  };

  members.push(newMember);
  localStorage.setItem("members", JSON.stringify(members));

  updateStats();
  loadRecentMembers();
  runSearch(document.getElementById("globalSearch")?.value || "");

  alert("Member added!");
});

function updateStats() {
  let total = members.length;
  let active = 0;
  let expired = 0;

  let now = new Date();

  for (let m of members) {
    let expiry = new Date(Number(m.expiryDate));

    if (expiry >= now) {
      active++;
    } else {
      expired++;
    }
  }

  document.querySelector("#statTotalMembers .stat-value").innerText = total;
  document.querySelector("#statActiveMembers .stat-value").innerText = active;
  document.querySelector("#statExpiredMembers .stat-value").innerText = expired;
}


function loadRecentMembers() {
  let table = document.querySelector("#recentMembersTable tbody");
  if (!table) return;

  table.innerHTML = "";

  let recent = members.slice(-5).reverse();

  for (let m of recent) {
    let join = m.joinDate ? new Date(Number(m.joinDate)) : "N/A";
    let expiry = new Date(Number(m.expiryDate));

    let status = expiry >= new Date() ? "Active" : "Expired";

    table.innerHTML += `
      <tr>
        <td>${m.name}</td>
        <td>${m.plan}</td>
        <td>${join === "N/A" ? "N/A" : join.toDateString()}</td>
        <td>${status}</td>
      </tr>
    `;
  }
}


let searchInput = document.getElementById("globalSearch");

if (searchInput) {
  searchInput.addEventListener("input", function () {
    runSearch(this.value);
  });
}

function runSearch(value) {
  let box = document.getElementById("searchResults");
  if (!box) return;

  let v = value.toLowerCase();

  let filtered = members.filter(m =>
    m.name.toLowerCase().includes(v) ||
    m.phone.toLowerCase().includes(v) ||
    m.plan.toLowerCase().includes(v)
  );

  box.innerHTML = "";

  if (filtered.length === 0) {
    box.style.display = "block";
    box.innerHTML = "<p style='color:white;padding:10px;'>No results</p>";
    return;
  }

  for (let m of filtered) {
    box.innerHTML += `
      <div style="padding:10px;border-bottom:1px solid #222;color:white;">
        <strong>${m.name}</strong><br>
        <small>${m.phone} • ${m.plan}</small>
      </div>
    `;
  }

  box.style.display = "block";
}


document.addEventListener("click", function (e) {
  let box = document.getElementById("searchResults");
  let input = document.getElementById("globalSearch");

  if (!box || !input) return;

  if (e.target !== input) {
    box.style.display = "none";
  }
});

updateStats();
loadRecentMembers();

let activities = JSON.parse(localStorage.getItem("activities")) || [];

let activityList = document.getElementById("activityList");

if (activityList) {
  activityList.innerHTML = "";

  for (let i = 0; i < activities.length; i++) {
    activityList.innerHTML += `
      <div class="activity-item">
        <div class="activity-content">
          <div class="activity-text">
            ${activities[i].text}
          </div>

          <div class="activity-time">
            ${activities[i].time}
          </div>
        </div>
      </div>
    `;
  }
}