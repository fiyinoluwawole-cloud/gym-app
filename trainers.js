let trainers = JSON.parse(localStorage.getItem("gymTrainers")) || [];

const trainerCardsGrid = document.getElementById("trainerCardsGrid");
const trainersTableBody = document.getElementById("trainersTableBody");

const addTrainerBtn = document.getElementById("addTrainerBtn");
const addTrainerModal = document.getElementById("addTrainerModal");

const closeAddTrainerModal = document.getElementById("closeAddTrainerModal");
const cancelAddTrainerBtn = document.getElementById("cancelAddTrainerBtn");

const saveTrainerBtn = document.getElementById("saveTrainerBtn");

const trainersSearch = document.getElementById("trainersSearch");


addTrainerBtn.addEventListener("click", () => {
  addTrainerModal.style.display = "flex";
});


function closeModal() {
  addTrainerModal.style.display = "none";
}

closeAddTrainerModal.addEventListener("click", closeModal);
cancelAddTrainerBtn.addEventListener("click", closeModal);


saveTrainerBtn.addEventListener("click", () => {
  const name = document.getElementById("newTrainerName").value.trim();
  const email = document.getElementById("newTrainerEmail").value.trim();
  const phone = document.getElementById("newTrainerPhone").value.trim();
  const specialty = document.getElementById("newTrainerSpecialty").value.trim();
  const certification = document.getElementById("newTrainerCert").value.trim();
  const hireDate = document.getElementById("newTrainerDate").value;
  const bio = document.getElementById("newTrainerBio").value.trim();

  if (
    name === "" ||
    email === "" ||
    specialty === ""
  ) {
    alert("Please fill all required fields");
    return;
  }

  const trainerId =
    "TRN-" +
    String(Date.now()).slice(-5);

  const createdAt = new Date();

  const formattedDate = createdAt.toLocaleDateString();

  const formattedTime = createdAt.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();


  const trainer = {
    id: trainerId,
    name,
    email,
    phone,
    specialty,
    certification,
    hireDate,
    bio,
    initials,
    members: 0,
    classes: 0,
    rating: 5.0,
    status: "Active",
    createdDate: formattedDate,
    createdTime: formattedTime,
  };


  trainers.push(trainer);

  localStorage.setItem(
    "gymTrainers",
    JSON.stringify(trainers)
  );

  document.getElementById("addTrainerForm").reset();

  closeModal();

  renderTrainers();

  updateTrainerStats();

  alert("Trainer added successfully");
});

function renderTrainers(filtered = trainers) {

  trainerCardsGrid.innerHTML = "";

  trainersTableBody.innerHTML = "";


  filtered.forEach((trainer, index) => {
 
    trainerCardsGrid.innerHTML += `
      <div class="card">
        <div class="card-body">

          <div style="display:flex; align-items:flex-start; gap:14px; margin-bottom:16px;">

            <div class="mini-avatar blue"
              style="width:52px;height:52px;border-radius:14px;font-size:18px;">
              ${trainer.initials}
            </div>

            <div style="flex:1;">

              <div style="font-weight:700;font-size:16px;color:var(--text-primary);">
                ${trainer.name}
              </div>

              <div style="font-size:12px;color:var(--accent);font-weight:600;margin-top:2px;">
                ${trainer.specialty}
              </div>

              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                ${trainer.phone} · ${trainer.email}
              </div>

            </div>

            <span class="badge badge-active">
              ${trainer.status}
            </span>

          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:10px; margin-bottom:14px;">

            <div style="text-align:center; background:var(--bg-secondary); border-radius:var(--radius); padding:10px 6px;">
              <div style="font-size:22px;font-weight:800;">
                ${trainer.members}
              </div>
              <div style="font-size:10px;color:var(--text-muted);">
                Members
              </div>
            </div>

            <div style="text-align:center; background:var(--bg-secondary); border-radius:var(--radius); padding:10px 6px;">
              <div style="font-size:22px;font-weight:800;">
                ${trainer.classes}
              </div>
              <div style="font-size:10px;color:var(--text-muted);">
                Classes
              </div>
            </div>

            <div style="text-align:center; background:var(--bg-secondary); border-radius:var(--radius); padding:10px 6px;">
              <div style="font-size:22px;font-weight:800;color:var(--accent);">
                ${trainer.rating}
              </div>
              <div style="font-size:10px;color:var(--text-muted);">
                Rating
              </div>
            </div>

          </div>

          <div style="font-size:12px; color:var(--text-muted); margin-bottom:14px;">
            Registered:
            ${trainer.createdDate}
            •
            ${trainer.createdTime}
          </div>

          <div class="actions-cell">

            <button
              class="btn btn-danger btn-sm"
              onclick="deleteTrainer('${trainer.id}')"
            >
              <i class="fa-solid fa-trash"></i>
              Delete
            </button>

          </div>

        </div>
      </div>
    `;

 
    trainersTableBody.innerHTML += `
      <tr>

        <td style="color:var(--text-muted);font-weight:600;">
          #${trainer.id}
        </td>

        <td>
          <div class="member-cell">

            <div class="mini-avatar blue">
              ${trainer.initials}
            </div>

            <div>
              <div class="cell-name">
                ${trainer.name}
              </div>

              <div class="cell-sub">
                ${trainer.email}
              </div>
            </div>

          </div>
        </td>

        <td style="color:var(--text-secondary);">
          ${trainer.phone}
        </td>

        <td style="color:var(--text-secondary);">
          ${trainer.specialty}
        </td>

        <td>
          ${trainer.members}
        </td>

        <td>
          <span class="badge badge-active">
            ${trainer.status}
          </span>
        </td>

        <td>
          <div class="actions-cell">

            <button
              class="btn btn-danger btn-icon btn-sm"
              onclick="deleteTrainer('${trainer.id}')"
            >
              <i class="fa-solid fa-trash"></i>
            </button>

          </div>
        </td>

      </tr>
    `;
  });
}

function deleteTrainer(id) {
  const confirmDelete = confirm(
    "Delete this trainer?"
  );

  if (!confirmDelete) {
    return;
  }

  trainers = trainers.filter(
    (trainer) => trainer.id !== id
  );

  localStorage.setItem(
    "gymTrainers",
    JSON.stringify(trainers)
  );

  renderTrainers();

  updateTrainerStats();
}

trainersSearch.addEventListener("keyup", () => {
  const value =
    trainersSearch.value.toLowerCase();

  const filtered = trainers.filter((trainer) => {
    return (
      trainer.name.toLowerCase().includes(value) ||
      trainer.email.toLowerCase().includes(value) ||
      trainer.specialty.toLowerCase().includes(value)
    );
  });

  renderTrainers(filtered);
});

function updateTrainerStats() {
  const statValues =
    document.querySelectorAll(".stat-value");
  statValues[0].textContent = trainers.length;


  statValues[1].textContent = trainers.filter(
    (trainer) => trainer.status === "Active"
  ).length;


  let classes =
    JSON.parse(localStorage.getItem("gymClasses")) || [];

  const today = new Date().toISOString().split("T")[0];

  const todayClasses = classes.filter(
    (item) => item.date === today
  );

  statValues[2].textContent =
    todayClasses.length;


  let members =
    JSON.parse(localStorage.getItem("gymMembers")) || [];

  statValues[3].textContent =
    members.length;
}


renderTrainers();

updateTrainerStats();