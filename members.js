const MEMBERS_KEY = "ironpeak_members";



const membersTableBody = document.getElementById("membersTableBody");

const membersCount = document.getElementById("membersCount");

const membersSearch = document.getElementById("membersSearch");

const filterPlan = document.getElementById("filterPlan");

const filterStatus = document.getElementById("filterStatus");

const filterJoinDate = document.getElementById("filterJoinDate");

const clearFiltersBtn = document.getElementById("clearFiltersBtn");



const statCards = document.querySelectorAll(".stat-value");


const addMemberModal = document.getElementById("addMemberModal");
const editMemberModal = document.getElementById("editMemberModal");
const deleteMemberModal = document.getElementById("deleteMemberModal");


const addMemberBtn = document.getElementById("addMemberBtn");
const closeAddMemberModal = document.getElementById("closeAddMemberModal");
const cancelAddMemberBtn = document.getElementById("cancelAddMemberBtn");
const saveMemberBtn = document.getElementById("saveMemberBtn");



const closeEditMemberModal = document.getElementById("closeEditMemberModal");
const cancelEditMemberBtn = document.getElementById("cancelEditMemberBtn");
const updateMemberBtn = document.getElementById("updateMemberBtn");



const closeDeleteModal = document.getElementById("closeDeleteModal");
const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");


const newMemberName = document.getElementById("newMemberName");
const newMemberEmail = document.getElementById("newMemberEmail");
const newMemberPhone = document.getElementById("newMemberPhone");
const newMemberPlan = document.getElementById("newMemberPlan");
const newMemberStart = document.getElementById("newMemberStart");


const editMemberId = document.getElementById("editMemberId");
const editMemberName = document.getElementById("editMemberName");
const editMemberEmail = document.getElementById("editMemberEmail");
const editMemberPhone = document.getElementById("editMemberPhone");
const editMemberPlan = document.getElementById("editMemberPlan");
const editMemberStatus = document.getElementById("editMemberStatus");
const editMemberExpiry = document.getElementById("editMemberExpiry");


let members = JSON.parse(localStorage.getItem(MEMBERS_KEY)) || [];


function generateMemberId() {

  return `MBR-${Date.now()}`;

}


function getInitials(name) {

  const names = name.split(" ");

  let initials = "";

  names.forEach((item) => {
    initials += item[0];
  });

  return initials.toUpperCase();

}

function formatDate(dateValue) {

  const date = new Date(dateValue);

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

}

function formatTime(dateValue) {

  const date = new Date(dateValue);

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit"
  });

}

function calculateExpiryDate(startDate, plan) {

  const expiry = new Date(startDate);

  if (plan === "monthly") {
    expiry.setMonth(expiry.getMonth() + 1);
  }

  if (plan === "annual") {
    expiry.setFullYear(expiry.getFullYear() + 1);
  }

  return expiry;

}



function saveMembers() {

  localStorage.setItem(MEMBERS_KEY, JSON.stringify(members));

}


function updateStats() {

  const totalMembers = members.length;

  const activeMembers = members.filter((member) => {
    return member.status === "active";
  }).length;

  const expiredMembers = members.filter((member) => {
    return member.status === "expired";
  }).length;

  const pendingMembers = members.filter((member) => {
    return member.status === "pending";
  }).length;


  statCards[0].textContent = totalMembers;
  statCards[1].textContent = activeMembers;
  statCards[2].textContent = expiredMembers;
  statCards[3].textContent = pendingMembers;

}


function displayMembers(data = members) {

  membersTableBody.innerHTML = "";

  membersCount.textContent = `Showing ${data.length} members`;


  data.forEach((member) => {

    const row = `
    
      <tr>

        <td style="color:var(--text-muted); font-weight:600;">
          #${member.id}
        </td>

        <td>

          <div class="member-cell">

            <div class="mini-avatar blue">
              ${getInitials(member.name)}
            </div>

            <div>

              <div class="cell-name">
                ${member.name}
              </div>

              <div class="cell-sub">
                ${member.email}
              </div>

              <div style="font-size:10px;color:gray;">
                Registered:
                ${member.joinDate}
                ${member.joinTime}
              </div>

            </div>

          </div>

        </td>

        <td style="color:var(--text-secondary);">
          ${member.phone}
        </td>

        <td>

          <span class="badge ${member.plan === "annual" ? "badge-annual" : "badge-monthly"}">

            ${member.plan}

          </span>

        </td>

        <td style="color:var(--text-secondary);">
          ${member.expiryDate}
        </td>

        <td>

          <span class="badge badge-${member.status}">
            ${member.status}
          </span>

        </td>

        <td>

          <div class="actions-cell">

            <button 
              class="btn btn-secondary btn-icon btn-sm edit-btn"
              data-id="${member.id}"
            >
              <i class="fa-solid fa-pen"></i>
            </button>

            <button 
              class="btn btn-danger btn-icon btn-sm delete-btn"
              data-id="${member.id}"
            >
              <i class="fa-solid fa-trash"></i>
            </button>

          </div>

        </td>

      </tr>

    `;

    membersTableBody.innerHTML += row;

  });

}


saveMemberBtn.addEventListener("click", () => {

  if (
    newMemberName.value === "" ||
    newMemberEmail.value === "" ||
    newMemberPhone.value === "" ||
    newMemberPlan.value === "" ||
    newMemberStart.value === ""
  ) {

    alert("Please fill all fields");

    return;

  }


  const expiryDate = calculateExpiryDate(
    newMemberStart.value,
    newMemberPlan.value
  );


  const newMember = {

    id: generateMemberId(),

    name: newMemberName.value,

    email: newMemberEmail.value,

    phone: newMemberPhone.value,

    plan: newMemberPlan.value,

    startDate: newMemberStart.value,

    expiryDate: formatDate(expiryDate),

    status: "active",

    joinDate: formatDate(new Date()),

    joinTime: formatTime(new Date())

  };


  members.push(newMember);

  saveMembers();

  displayMembers();

  updateStats();

  addMemberModal.style.display = "none";


  document.getElementById("addMemberForm").reset();

  alert("Member added successfully");

});


membersSearch.addEventListener("input", () => {

  const value = membersSearch.value.toLowerCase();

  const filtered = members.filter((member) => {

    return (
      member.name.toLowerCase().includes(value) ||
      member.email.toLowerCase().includes(value) ||
      member.phone.toLowerCase().includes(value)
    );

  });

  displayMembers(filtered);

});


function applyFilters() {

  let filtered = [...members];


  if (filterPlan.value !== "") {

    filtered = filtered.filter((member) => {
      return member.plan === filterPlan.value;
    });

  }


  if (filterStatus.value !== "") {

    filtered = filtered.filter((member) => {
      return member.status === filterStatus.value;
    });

  }


  if (filterJoinDate.value !== "") {

    filtered = filtered.filter((member) => {
      return member.startDate === filterJoinDate.value;
    });

  }


  displayMembers(filtered);

}


filterPlan.addEventListener("change", applyFilters);

filterStatus.addEventListener("change", applyFilters);

filterJoinDate.addEventListener("change", applyFilters);


clearFiltersBtn.addEventListener("click", () => {

  filterPlan.value = "";
  filterStatus.value = "";
  filterJoinDate.value = "";

  displayMembers();

});


addMemberBtn.addEventListener("click", () => {

  addMemberModal.style.display = "flex";

});


closeAddMemberModal.addEventListener("click", () => {

  addMemberModal.style.display = "none";

});

cancelAddMemberBtn.addEventListener("click", () => {

  addMemberModal.style.display = "none";

});

let selectedMemberId = null;


membersTableBody.addEventListener("click", (event) => {

  const editButton = event.target.closest(".edit-btn");

  const deleteButton = event.target.closest(".delete-btn");



  if (editButton) {

    const memberId = editButton.dataset.id;

    const member = members.find((item) => {
      return item.id === memberId;
    });


    editMemberId.value = member.id;
    editMemberName.value = member.name;
    editMemberEmail.value = member.email;
    editMemberPhone.value = member.phone;
    editMemberPlan.value = member.plan;
    editMemberStatus.value = member.status;

    editMemberModal.style.display = "flex";

  }


  if (deleteButton) {

    selectedMemberId = deleteButton.dataset.id;

    deleteMemberModal.style.display = "flex";

  }

});


updateMemberBtn.addEventListener("click", () => {

  const member = members.find((item) => {
    return item.id === editMemberId.value;
  });


  member.name = editMemberName.value;
  member.email = editMemberEmail.value;
  member.phone = editMemberPhone.value;
  member.plan = editMemberPlan.value;
  member.status = editMemberStatus.value;

  saveMembers();

  displayMembers();

  updateStats();

  editMemberModal.style.display = "none";

  alert("Member updated successfully");

});



confirmDeleteBtn.addEventListener("click", () => {

  members = members.filter((member) => {
    return member.id !== selectedMemberId;
  });

  saveMembers();

  displayMembers();

  updateStats();

  deleteMemberModal.style.display = "none";

  alert("Member deleted successfully");

});



closeEditMemberModal.addEventListener("click", () => {
  editMemberModal.style.display = "none";
});

cancelEditMemberBtn.addEventListener("click", () => {
  editMemberModal.style.display = "none";
});

closeDeleteModal.addEventListener("click", () => {
  deleteMemberModal.style.display = "none";
});

cancelDeleteBtn.addEventListener("click", () => {
  deleteMemberModal.style.display = "none";
});



function autoCheckExpiredMembers() {

  const today = new Date();

  members.forEach((member) => {

    const expiry = new Date(member.expiryDate);

    if (expiry < today) {

      member.status = "expired";

    }

  });

  saveMembers();

}

autoCheckExpiredMembers();


displayMembers();

updateStats();