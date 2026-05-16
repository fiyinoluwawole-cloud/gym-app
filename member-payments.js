const paymentForm = document.getElementById("paymentForm");
const memberNameInput = document.getElementById("memberName");
const membershipPlanInput = document.getElementById("membershipPlan");
const paymentMethodInput = document.getElementById("paymentMethod");
const paymentTableBody = document.getElementById("paymentTableBody");



const MEMBER_PAYMENTS_KEY = "ironpeak_member_payments";
const ADMIN_PAYMENTS_KEY = "ironpeak_admin_payments";
const ADMIN_STATS_KEY = "ironpeak_admin_stats";
const MEMBER_DATA_KEY = "ironpeak_members";


let paymentHistory = JSON.parse(localStorage.getItem(MEMBER_PAYMENTS_KEY)) || [
  {
    id: "TXN-1001",
    name: "John Doe",
    plan: "Monthly",
    method: "Transfer",
    amount: 50,
    date: "May 17, 2026",
    status: "Paid"
  }
];


let adminPayments = JSON.parse(localStorage.getItem(ADMIN_PAYMENTS_KEY)) || [];



let members = JSON.parse(localStorage.getItem(MEMBER_DATA_KEY)) || [
  {
    id: "MBR-001",
    name: "John Doe",
    plan: "Monthly",
    status: "Active",
    payments: 1,
    totalPaid: 50,
    joinDate: "May 17, 2026"
  }
];


let adminStats = JSON.parse(localStorage.getItem(ADMIN_STATS_KEY)) || {
  totalRevenue: 50,
  totalMembers: 1,
  totalPayments: 1,
  activeMembers: 1
};

function saveEverything() {
  localStorage.setItem(MEMBER_PAYMENTS_KEY, JSON.stringify(paymentHistory));
  localStorage.setItem(ADMIN_PAYMENTS_KEY, JSON.stringify(adminPayments));
  localStorage.setItem(MEMBER_DATA_KEY, JSON.stringify(members));
  localStorage.setItem(ADMIN_STATS_KEY, JSON.stringify(adminStats));
}

function generateTransactionId() {
  const randomNumber = Math.floor(Math.random() * 9000) + 1000;
  return `TXN-${randomNumber}`;
}


function getPlanAmount(plan) {
  if (plan === "Monthly") {
    return 50;
  }

  if (plan === "Annual") {
    return 500;
  }

  return 0;
}


function displayPayments() {

  paymentTableBody.innerHTML = "";


  // SHOW LATEST PAYMENT FIRST
  const reversedPayments = [...paymentHistory].reverse();


  reversedPayments.forEach((payment) => {

    paymentTableBody.innerHTML += `
      <tr>
        <td>${payment.name}</td>

        <td>
          <span class="badge ${payment.plan === "Annual" ? "badge-annual" : "badge-monthly"}">
            ${payment.plan}
          </span>
        </td>

        <td>${payment.method}</td>

        <td style="font-weight:bold; color:limegreen;">
          $${payment.amount}
        </td>

        <td>${payment.date}</td>
      </tr>
    `;
  });
}


function updateAdminPayments(paymentObject) {

  adminPayments.push({
    transactionId: paymentObject.id,
    memberName: paymentObject.name,
    plan: paymentObject.plan,
    amount: paymentObject.amount,
    method: paymentObject.method,
    status: paymentObject.status,
    date: paymentObject.date
  });

}



function updateAdminStats(amount) {

  adminStats.totalRevenue += amount;
  adminStats.totalPayments += 1;

}

function updateMemberRecord(name, plan, amount) {

  const existingMember = members.find((member) => {
    return member.name.toLowerCase() === name.toLowerCase();
  });


  if (existingMember) {

    existingMember.plan = plan;
    existingMember.status = "Active";
    existingMember.payments += 1;
    existingMember.totalPaid += amount;

  }



  else {

    const newMember = {
      id: `MBR-00${members.length + 1}`,
      name: name,
      plan: plan,
      status: "Active",
      payments: 1,
      totalPaid: amount,
      joinDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      })
    };

    members.push(newMember);

    adminStats.totalMembers += 1;
    adminStats.activeMembers += 1;

  }

}



paymentForm.addEventListener("submit", function (event) {

  event.preventDefault();


  const memberName = memberNameInput.value.trim();
  const membershipPlan = membershipPlanInput.value;
  const paymentMethod = paymentMethodInput.value;


  if (memberName === "") {
    alert("Please enter your name");
    return;
  }


  if (membershipPlan === "") {
    alert("Please select a membership plan");
    return;
  }


  if (paymentMethod === "") {
    alert("Please select a payment method");
    return;
  }


  const amount = getPlanAmount(membershipPlan);


  const paymentDate = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });



  const paymentObject = {
    id: generateTransactionId(),
    name: memberName,
    plan: membershipPlan,
    method: paymentMethod,
    amount: amount,
    date: paymentDate,
    status: "Paid"
  };



  paymentHistory.push(paymentObject);



  updateAdminPayments(paymentObject);


  updateAdminStats(amount);


  updateMemberRecord(memberName, membershipPlan, amount);


  saveEverything();

  displayPayments();


  alert(`${memberName} successfully paid for ${membershipPlan} membership.`);


  paymentForm.reset();

});



displayPayments();




console.log("Admin Revenue:", adminStats.totalRevenue);
console.log("Admin Payments:", adminStats.totalPayments);
console.log("Total Members:", adminStats.totalMembers);
console.log("All Members:", members);
console.log("Admin Payment History:", adminPayments);



