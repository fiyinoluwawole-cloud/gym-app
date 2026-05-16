const createClassForm = document.getElementById("createClassForm");
const classesTableBody = document.getElementById("classesTableBody");

const className = document.getElementById("className");
const classTrainer = document.getElementById("classTrainer");
const classDate = document.getElementById("classDate");
const classTime = document.getElementById("classTime");
const classDuration = document.getElementById("classDuration");
const classCapacity = document.getElementById("classCapacity");
const classType = document.getElementById("classType");
const classNotes = document.getElementById("classNotes");

const clearClassFormBtn = document.getElementById("clearClassFormBtn");



let classes = JSON.parse(localStorage.getItem("gymClasses")) || [];



function saveClasses() {
  localStorage.setItem("gymClasses", JSON.stringify(classes));
}



function formatDate(dateValue) {

  const date = new Date(dateValue);

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });

}



function formatTime(timeValue) {

  const [hour, minute] = timeValue.split(":");

  const newTime = new Date();

  newTime.setHours(hour);
  newTime.setMinutes(minute);

  return newTime.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit"
  });

}


function getClassStatus(dateValue, timeValue) {

  const currentDate = new Date();

  const classDateTime = new Date(`${dateValue}T${timeValue}`);

  if (classDateTime <= currentDate) {
    return "Live";
  } else {
    return "Upcoming";
  }

}


function generateClassId() {

  return "CLS-" + Math.floor(Math.random() * 100000);

}


function getInitials(name) {

  return name
    .split(" ")
    .map(word => word[0])
    .join("")
    .toUpperCase();

}


function renderClasses() {

  classesTableBody.innerHTML = "";

  classes.forEach((item, index) => {

    const row = document.createElement("tr");

    row.innerHTML = `

      <td>
        <div style="font-weight:700;color:var(--text-primary);">
          ${item.name}
        </div>

        <div style="font-size:11px;color:var(--text-muted);">
          ${item.type} · ${item.duration} min
        </div>
      </td>

      <td>
        <div class="member-cell">

          <div class="mini-avatar blue">
            ${getInitials(item.trainer)}
          </div>

          <span style="color:var(--text-secondary);">
            ${item.trainer}
          </span>

        </div>
      </td>

      <td style="color:var(--text-secondary);">
        ${formatDate(item.date)}
      </td>

      <td style="color:var(--accent);font-weight:600;">
        ${formatTime(item.time)}
      </td>

      <td>
        <span style="font-weight:600;color:var(--text-primary);">
          0
        </span>

        <span style="color:var(--text-muted);">
          /${item.capacity}
        </span>
      </td>

      <td>
        <span class="badge ${
          getClassStatus(item.date, item.time) === "Live"
            ? "badge-active"
            : "badge-pending"
        }">

          ${getClassStatus(item.date, item.time)}

        </span>
      </td>

      <td>

        <div class="actions-cell">

          <button
            class="btn btn-danger btn-icon btn-sm"
            onclick="deleteClass(${index})"
          >
            <i class="fa-solid fa-trash"></i>
          </button>

        </div>

      </td>

    `;

    classesTableBody.prepend(row);

  });

}




createClassForm.addEventListener("submit", function (e) {

  e.preventDefault();

  if (
    className.value === "" ||
    classTrainer.value === "" ||
    classDate.value === "" ||
    classTime.value === ""
  ) {
    alert("Please fill all required fields");
    return;
  }

 

  const trainerText =
    classTrainer.options[classTrainer.selectedIndex].text;

  const trainerName = trainerText.split("—")[0].trim();

  

  const newClass = {

    id: generateClassId(),

    name: className.value,

    trainer: trainerName,

    date: classDate.value,

    time: classTime.value,

    duration: classDuration.value || 60,

    capacity: classCapacity.value || 20,

    type:
      classType.options[classType.selectedIndex].text || "General",

    notes: classNotes.value,

    createdAt: new Date().toLocaleString()

  };



  classes.push(newClass);

  saveClasses();

  renderClasses();

  alert("Class Scheduled Successfully");

  createClassForm.reset();

});




function deleteClass(index) {

  const confirmDelete = confirm(
    "Are you sure you want to delete this class?"
  );

  if (confirmDelete) {

    classes.splice(index, 1);

    saveClasses();

    renderClasses();

  }

}



clearClassFormBtn.addEventListener("click", function () {

  createClassForm.reset();

});



const filterClassDate = document.getElementById("filterClassDate");

filterClassDate.addEventListener("change", function () {

  const value = filterClassDate.value;

  const today = new Date();

  const todayString = today.toISOString().split("T")[0];

  let filteredClasses = [];

  if (value === "all") {

    filteredClasses = classes;

  }

  else if (value === "today") {

    filteredClasses = classes.filter(item => {
      return item.date === todayString;
    });

  }

  else if (value === "week") {

    filteredClasses = classes.filter(item => {

      const classDateObj = new Date(item.date);

      const difference =
        (classDateObj - today) / (1000 * 60 * 60 * 24);

      return difference <= 7 && difference >= 0;

    });

  }

  else if (value === "month") {

    filteredClasses = classes.filter(item => {

      const classDateObj = new Date(item.date);

      return (
        classDateObj.getMonth() === today.getMonth() &&
        classDateObj.getFullYear() === today.getFullYear()
      );

    });

  }

  classesTableBody.innerHTML = "";

  filteredClasses.forEach((item, index) => {

    const row = document.createElement("tr");

    row.innerHTML = `

      <td>
        <div style="font-weight:700;color:var(--text-primary);">
          ${item.name}
        </div>

        <div style="font-size:11px;color:var(--text-muted);">
          ${item.type} · ${item.duration} min
        </div>
      </td>

      <td>
        <div class="member-cell">

          <div class="mini-avatar blue">
            ${getInitials(item.trainer)}
          </div>

          <span style="color:var(--text-secondary);">
            ${item.trainer}
          </span>

        </div>
      </td>

      <td style="color:var(--text-secondary);">
        ${formatDate(item.date)}
      </td>

      <td style="color:var(--accent);font-weight:600;">
        ${formatTime(item.time)}
      </td>

      <td>
        <span style="font-weight:600;color:var(--text-primary);">
          0
        </span>

        <span style="color:var(--text-muted);">
          /${item.capacity}
        </span>
      </td>

      <td>
        <span class="badge ${
          getClassStatus(item.date, item.time) === "Live"
            ? "badge-active"
            : "badge-pending"
        }">

          ${getClassStatus(item.date, item.time)}

        </span>
      </td>

      <td>

        <div class="actions-cell">

          <button
            class="btn btn-danger btn-icon btn-sm"
            onclick="deleteClass(${index})"
          >
            <i class="fa-solid fa-trash"></i>
          </button>

        </div>

      </td>

    `;

    classesTableBody.appendChild(row);

  });

});


renderClasses();