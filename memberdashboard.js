

const MEMBER_KEY = "gymMemberProfile";
const BOOKING_KEY = "gymBookings";
const PAYMENT_KEY = "gymPayments";



let memberProfile = JSON.parse(localStorage.getItem(MEMBER_KEY)) || {
  name: "Alex Johnson",
  email: "alex@email.com",
  phone: "+1 555-0101",
  dob: "1995-03-14",
  membership: "Annual Plan",
  membershipStatus: "Active",
  trainer: "Coach James Davis",
  memberId: "#MBR-001",
  joined: "Jul 10, 2025",
  expiry: "Jul 10, 2026",
  visits: 84,
  attendanceRate: "78%",
  streak: 7,
  bookedClasses: 3,
  daysLeft: 270
};



let bookings = JSON.parse(localStorage.getItem(BOOKING_KEY)) || [
  {
    className: "Morning HIIT Blast",
    trainer: "Coach James",
    date: "Jul 15, 2025",
    time: "6:00 AM",
    duration: "60 min",
    status: "Live Now"
  },

  {
    className: "Yoga & Flexibility",
    trainer: "Sarah Lee",
    date: "Jul 17, 2025",
    time: "10:00 AM",
    duration: "75 min",
    status: "Upcoming"
  },

  {
    className: "Power Lifting",
    trainer: "Mike Torres",
    date: "Jul 18, 2025",
    time: "5:30 PM",
    duration: "90 min",
    status: "Upcoming"
  }
];



let payments = JSON.parse(localStorage.getItem(PAYMENT_KEY)) || [
  {
    id: "#TXN-0162",
    plan: "Annual",
    amount: "$499",
    method: "POS",
    date: "Jul 10, 2025",
    status: "Paid"
  }
];



function saveMemberData() {
  localStorage.setItem(MEMBER_KEY, JSON.stringify(memberProfile));
}

function saveBookings() {
  localStorage.setItem(BOOKING_KEY, JSON.stringify(bookings));
}

function savePayments() {
  localStorage.setItem(PAYMENT_KEY, JSON.stringify(payments));
}



function loadMemberProfile() {

  
  document.querySelector(".user-name").innerHTML =
    memberProfile.name;


  document.querySelector(".member-profile-name").innerHTML =
    memberProfile.name.toUpperCase();


  let firstName = memberProfile.name.split(" ")[0];

  document.querySelector(".member-welcome-text h2").innerHTML =
    `WELCOME BACK, ${firstName.toUpperCase()}! 🏋️`;


  document.getElementById("mEmail").innerHTML =
    `<i class="fa-solid fa-envelope"></i> ${memberProfile.email}`;

  document.getElementById("mPhone").innerHTML =
    `<i class="fa-solid fa-phone"></i> ${memberProfile.phone}`;

  document.getElementById("mDob").innerHTML =
    `<i class="fa-solid fa-cake-candles"></i> ${memberProfile.dob}`;

  document.getElementById("mTrainer").innerHTML =
    `<i class="fa-solid fa-person-running"></i> ${memberProfile.trainer}`;

  document.getElementById("mJoined").innerHTML =
    `<i class="fa-solid fa-calendar-check"></i> Joined ${memberProfile.joined}`;

  // STATS
  document.querySelector("#statDaysLeft .stat-value").innerHTML =
    memberProfile.daysLeft;

  document.querySelector("#statTotalVisits .stat-value").innerHTML =
    memberProfile.visits;

  document.querySelector("#statClassesBooked .stat-value").innerHTML =
    memberProfile.bookedClasses;

  document.querySelector("#statStreak .stat-value").innerHTML =
    memberProfile.streak;

  document.querySelector("#statAttRate .stat-value").innerHTML =
    memberProfile.attendanceRate;

  
  document.querySelector(".plan-type-label").innerHTML =
    `<i class="fa-solid fa-crown"></i> ${memberProfile.membership}`;

  document.querySelector(".days-num").innerHTML =
    memberProfile.daysLeft;

  document.getElementById("memberExpiry").innerHTML =
    memberProfile.expiry;


  document.getElementById("empName").value =
    memberProfile.name;

  document.getElementById("empEmail").value =
    memberProfile.email;

  document.getElementById("empPhone").value =
    memberProfile.phone;

  document.getElementById("empDob").value =
    memberProfile.dob;
}



function loadBookingsTable() {

  const bookedClassesBody =
    document.getElementById("bookedClassesBody");

  bookedClassesBody.innerHTML = "";

  bookings.forEach(function (booking, index) {

    bookedClassesBody.innerHTML += `
    
      <tr>

        <td>
          <div style="font-weight:700;color:var(--text-primary);">
            ${booking.className}
          </div>

          <div style="font-size:11px;color:var(--text-muted);">
            Fitness
          </div>
        </td>

        <td>
          <div class="member-cell">
            <div class="mini-avatar blue">TR</div>
            <span style="color:var(--text-secondary);">
              ${booking.trainer}
            </span>
          </div>
        </td>

        <td style="color:var(--text-secondary);">
          ${booking.date}
        </td>

        <td style="color:var(--accent);font-weight:700;">
          ${booking.time}
        </td>

        <td style="color:var(--text-secondary);">
          ${booking.duration}
        </td>

        <td>
          <span class="badge badge-pending">
            ${booking.status}
          </span>
        </td>

        <td>
          <button class="btn btn-danger btn-sm cancel-booking-btn"
            data-index="${index}">
            Cancel
          </button>
        </td>

      </tr>
    
    `;
  });
}



const editMemberProfileBtn =
  document.getElementById("editMemberProfileBtn");

const editMemberProfileModal =
  document.getElementById("editMemberProfileModal");

const closeEditMemberProfile =
  document.getElementById("closeEditMemberProfile");

const cancelEditMemberProfileBtn =
  document.getElementById("cancelEditMemberProfileBtn");

const saveMemberProfileBtn =
  document.getElementById("saveMemberProfileBtn");


editMemberProfileBtn.addEventListener("click", function () {
  editMemberProfileModal.style.display = "flex";
});


closeEditMemberProfile.addEventListener("click", function () {
  editMemberProfileModal.style.display = "none";
});

cancelEditMemberProfileBtn.addEventListener("click", function () {
  editMemberProfileModal.style.display = "none";
});


saveMemberProfileBtn.addEventListener("click", function () {

  memberProfile.name =
    document.getElementById("empName").value;

  memberProfile.email =
    document.getElementById("empEmail").value;

  memberProfile.phone =
    document.getElementById("empPhone").value;

  memberProfile.dob =
    document.getElementById("empDob").value;

  saveMemberData();



  localStorage.setItem(
    "updatedMemberName",
    memberProfile.name
  );

  localStorage.setItem(
    "updatedMemberEmail",
    memberProfile.email
  );

  localStorage.setItem(
    "updatedMemberPhone",
    memberProfile.phone
  );

  loadMemberProfile();

  alert("Profile updated successfully!");

  editMemberProfileModal.style.display = "none";
});



const bookButtons =
  document.querySelectorAll('[data-action="book-class"]');

const bookClassModal =
  document.getElementById("bookClassModal");

const closeBookModal =
  document.getElementById("closeBookModal");

const cancelBookingBtn =
  document.getElementById("cancelBookingBtn");

const confirmBookingBtn =
  document.getElementById("confirmBookingBtn");

const bookModalClassName =
  document.getElementById("bookModalClassName");

const bookModalDetails =
  document.getElementById("bookModalDetails");

let selectedClass = null;

// OPEN BOOK MODAL
bookButtons.forEach(function (button) {

  button.addEventListener("click", function () {

    const card = button.parentElement;

    const className =
      card.querySelector(".class-book-name").innerHTML;

    const trainer =
      card.querySelectorAll(".cbm")[0].innerText;

    const time =
      card.querySelector(".ct").innerHTML +
      " " +
      card.querySelector(".ca").innerHTML;

    selectedClass = {
      className,
      trainer,
      time
    };

    bookModalClassName.innerHTML = className;

    bookModalDetails.innerHTML =
      trainer + " · Today · " + time;

    bookClassModal.style.display = "flex";
  });

});

// CLOSE
closeBookModal.addEventListener("click", function () {
  bookClassModal.style.display = "none";
});

cancelBookingBtn.addEventListener("click", function () {
  bookClassModal.style.display = "none";
});


confirmBookingBtn.addEventListener("click", function () {

  bookings.push({
    className: selectedClass.className,
    trainer: selectedClass.trainer,
    date: "Today",
    time: selectedClass.time,
    duration: "60 min",
    status: "Upcoming"
  });

  saveBookings();

  memberProfile.bookedClasses++;

  saveMemberData();

  loadBookingsTable();

  loadMemberProfile();

  alert("Class booked successfully!");

  bookClassModal.style.display = "none";
});



document.addEventListener("click", function (event) {

  if (
    event.target.classList.contains(
      "cancel-booking-btn"
    )
  ) {

    let index =
      event.target.dataset.index;

    bookings.splice(index, 1);

    saveBookings();

    memberProfile.bookedClasses--;

    saveMemberData();

    loadBookingsTable();

    loadMemberProfile();

    alert("Booking cancelled!");

  }

});



const payNowBtn =
  document.getElementById("payNowBtn");

payNowBtn.addEventListener("click", function () {

  let payment = {
    id: "#TXN-" + Math.floor(Math.random() * 9999),
    plan: "Annual",
    amount: "$499",
    method: "Card",
    date: new Date().toLocaleDateString(),
    status: "Paid"
  };

  payments.push(payment);

  savePayments();

  alert("Payment successful!");

});



const renewPlanBtn =
  document.getElementById("renewPlanBtn");

renewPlanBtn.addEventListener("click", function () {

  memberProfile.daysLeft = 365;

  saveMemberData();

  loadMemberProfile();

  alert("Membership renewed successfully!");

});



const contactTrainerBtn =
  document.getElementById("contactTrainerBtn");

contactTrainerBtn.addEventListener("click", function () {

  alert(
    "Message sent to " + memberProfile.trainer
  );

});



const memberSearch =
  document.getElementById("memberSearch");

memberSearch.addEventListener("keyup", function () {

  const value =
    memberSearch.value.toLowerCase();

  const cards =
    document.querySelectorAll(".class-book-card");

  cards.forEach(function (card) {

    const className =
      card.querySelector(".class-book-name")
      .innerHTML
      .toLowerCase();

    if (className.includes(value)) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }

  });

});



window.addEventListener("click", function (event) {

  if (event.target === editMemberProfileModal) {
    editMemberProfileModal.style.display = "none";
  }

  if (event.target === bookClassModal) {
    bookClassModal.style.display = "none";
  }

});



loadMemberProfile();

loadBookingsTable();