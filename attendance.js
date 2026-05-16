let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
  window.location.href = "index.html";
}

document.querySelector(".user-name").innerText = currentUser.name || "Admin";
document.querySelector(".topbar-avatar").innerText = currentUser.name
  ? currentUser.name.charAt(0).toUpperCase()
  : "A";

document.querySelector(".nav-logout a").addEventListener("click", function () {
  localStorage.removeItem("currentUser");
});


let members = JSON.parse(localStorage.getItem("members")) || [];
let attendance = JSON.parse(localStorage.getItem("attendance")) || [];


let today = new Date();

let formattedDate = today.toISOString().split("T")[0];
document.getElementById("attendanceDate").value = formattedDate;

let formattedTime = today.toTimeString().slice(0, 5);
document.getElementById("attendanceTime").value = formattedTime;

function loadMembers() {
  let select = document.getElementById("attendanceMember");

  select.innerHTML = `
    <option value="">-- Search or Select Member --</option>
  `;

  members.forEach(function (member, index) {
    select.innerHTML += `
      <option value="${index}">
        ${member.name} (#${member.id})
      </option>
    `;
  });
}

loadMembers();


document
  .getElementById("attendanceForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    let memberIndex = document.getElementById("attendanceMember").value;
    let date = document.getElementById("attendanceDate").value;
    let time = document.getElementById("attendanceTime").value;
    let className = document.getElementById("attendanceClass").value;

    let status = document.querySelector(
      'input[name="attendance_status"]:checked'
    ).value;

    if (memberIndex === "") {
      alert("Please select a member");
      return;
    }

    let selectedMember = members[memberIndex];

    let attendanceData = {
      id: "ATT-" + Date.now(),
      memberId: selectedMember.id,
      name: selectedMember.name,
      date: date,
      time: time,
      className: className || "General",
      status: status,
    };

    attendance.unshift(attendanceData);

    localStorage.setItem("attendance", JSON.stringify(attendance));

    renderAttendance();
    updateStats();

    alert("Attendance marked successfully");

    document.getElementById("attendanceForm").reset();

    document.getElementById("attendanceDate").value = formattedDate;
    document.getElementById("attendanceTime").value = formattedTime;

    document.getElementById("att-present").checked = true;
  });

function renderAttendance(data = attendance) {
  let table = document.getElementById("attendanceTableBody");

  table.innerHTML = "";

  if (data.length === 0) {
    table.innerHTML = `
      <tr>
        <td colspan="7" style="text-align:center;padding:20px;">
          No attendance records found
        </td>
      </tr>
    `;

    return;
  }

  data.forEach(function (item, index) {
    let initials = item.name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase();

    let statusBadge =
      item.status === "present"
        ? `<span class="badge badge-present">Present</span>`
        : `<span class="badge badge-absent">Absent</span>`;

    table.innerHTML += `
      <tr>
        <td style="color:var(--text-muted);font-weight:600;">
          #${item.memberId}
        </td>

        <td>
          <div class="member-cell">
            <div class="mini-avatar blue">${initials}</div>
            <div class="cell-name">${item.name}</div>
          </div>
        </td>

        <td style="color:var(--text-secondary);">
          ${formatDate(item.date)}
        </td>

        <td style="color:var(--text-secondary);">
          ${item.time || "--"}
        </td>

        <td style="color:var(--text-secondary);font-size:12px;">
          ${item.className}
        </td>

        <td>
          ${statusBadge}
        </td>

        <td>
          <button
            class="btn btn-danger btn-icon btn-sm"
            onclick="deleteAttendance(${index})"
          >
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `;
  });
}


function deleteAttendance(index) {
  let confirmDelete = confirm("Delete this attendance record?");

  if (!confirmDelete) {
    return;
  }

  attendance.splice(index, 1);

  localStorage.setItem("attendance", JSON.stringify(attendance));

  renderAttendance();
  updateStats();
}

document.getElementById("quickCheckinBtn")
  .addEventListener("click", function () {
    let idInput = document
      .getElementById("quickCheckinId")
      .value.trim()
      .toUpperCase();

    if (!idInput) {
      alert("Enter member ID");
      return;
    }

    let foundMember = members.find(function (member) {
      return member.id.toUpperCase() === idInput;
    });

    if (!foundMember) {
      alert("Member not found");
      return;
    }

    let quickAttendance = {
      id: "ATT-" + Date.now(),
      memberId: foundMember.id,
      name: foundMember.name,
      date: formattedDate,
      time: formattedTime,
      className: "General",
      status: "present",
    };

    attendance.unshift(quickAttendance);

    localStorage.setItem("attendance", JSON.stringify(attendance));

    renderAttendance();
    updateStats();

    alert(foundMember.name + " checked in successfully");

    document.getElementById("quickCheckinId").value = "";
  });


document
  .getElementById("filterAttStatus")
  .addEventListener("change", filterAttendance);


document
  .getElementById("filterAttDate")
  .addEventListener("change", filterAttendance);

function filterAttendance() {
  let statusValue = document
    .getElementById("filterAttStatus")
    .value.toLowerCase();

  let dateValue = document.getElementById("filterAttDate").value;

  let filtered = attendance.filter(function (item) {
    let statusMatch = statusValue
      ? item.status.toLowerCase() === statusValue
      : true;

    let dateMatch = dateValue ? item.date === dateValue : true;

    return statusMatch && dateMatch;
  });

  renderAttendance(filtered);
}


function updateStats() {
  let todayDate = formattedDate;

  let todayCount = attendance.filter(function (item) {
    return item.date === todayDate;
  }).length;

  let presentCount = attendance.filter(function (item) {
    return item.status === "present";
  }).length;

  let absentCount = attendance.filter(function (item) {
    return item.status === "absent";
  }).length;

  let total = attendance.length;

  let percentage = 0;

  if (total > 0) {
    percentage = Math.round((presentCount / total) * 100);
  }

  document.querySelectorAll(".stat-value")[0].innerText = todayCount;
  document.querySelectorAll(".stat-value")[1].innerText = total;
  document.querySelectorAll(".stat-value")[2].innerText = presentCount;
  document.querySelectorAll(".stat-value")[3].innerText = percentage + "%";
}


document
  .getElementById("exportAttendanceBtn")
  .addEventListener("click", function () {
    alert("Attendance exported successfully");
  });

function formatDate(dateString) {
  let date = new Date(dateString);

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

renderAttendance();
updateStats();

