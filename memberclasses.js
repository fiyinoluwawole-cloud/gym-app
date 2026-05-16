let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
  window.location.href = "index.html";
}


document.getElementById("memberName").innerText =
  currentUser.name || "Member";


document.getElementById("logoutBtn").addEventListener("click", function () {

  localStorage.removeItem("currentUser");

});

if (!localStorage.getItem("classes")) {

  let classes = [

    {
      id: 1,
      name: "Yoga",
      trainer: "Sarah Lee",
      time: "8:00 AM",
      slots: 20
    },

    {
      id: 2,
      name: "Zumba",
      trainer: "Coach James",
      time: "10:00 AM",
      slots: 15
    },

    {
      id: 3,
      name: "Weight Training",
      trainer: "Mike Torres",
      time: "4:00 PM",
      slots: 10
    },

    {
      id: 4,
      name: "Aerobics",
      trainer: "Emma Stone",
      time: "6:00 PM",
      slots: 18
    }

  ];

  localStorage.setItem("classes", JSON.stringify(classes));

}


let classes = JSON.parse(localStorage.getItem("classes")) || [];


let bookings = JSON.parse(localStorage.getItem("bookings")) || [];


let classesContainer = document.getElementById("classesContainer");

function displayClasses() {

  classesContainer.innerHTML = "";

  for (let i = 0; i < classes.length; i++) {

    classesContainer.innerHTML += `

      <div class="card">

        <div class="card-header">

          <h3>
            <i class="fa-solid fa-dumbbell"></i>
            ${classes[i].name}
          </h3>

        </div>

        <div class="card-body">

          <p style="margin-bottom:10px;">
            <strong>Trainer:</strong>
            ${classes[i].trainer}
          </p>

          <p style="margin-bottom:10px;">
            <strong>Time:</strong>
            ${classes[i].time}
          </p>

          <p style="margin-bottom:20px;">
            <strong>Available Slots:</strong>
            ${classes[i].slots}
          </p>

          <button
            class="btn btn-primary btn-full"
            onclick="bookClass(${classes[i].id})"
          >
            Book Class
          </button>

        </div>

      </div>

    `;
  }

}


function bookClass(id) {

  let selectedClass = classes.find(function (item) {
    return item.id === id;
  });


  let alreadyBooked = bookings.find(function (booking) {

    return (
      booking.memberEmail === currentUser.email &&
      booking.classId === id
    );

  });

  if (alreadyBooked) {

    alert("You already booked this class");

    return;
  }

 
  if (selectedClass.slots <= 0) {

    alert("No available slots");

    return;
  }


  let booking = {

    classId: selectedClass.id,
    className: selectedClass.name,
    trainer: selectedClass.trainer,
    time: selectedClass.time,

    memberName: currentUser.name,
    memberEmail: currentUser.email

  };

  bookings.push(booking);

  localStorage.setItem("bookings", JSON.stringify(bookings));

  selectedClass.slots--;

  localStorage.setItem("classes", JSON.stringify(classes));

  let activities = JSON.parse(localStorage.getItem("activities")) || [];

  activities.unshift({
    text:
      currentUser.name +
      " booked " +
      selectedClass.name +
      " class",

    time: new Date().toLocaleString()
  });

  localStorage.setItem("activities", JSON.stringify(activities));


  alert("Class booked successfully!");

  displayClasses();

}

displayClasses();