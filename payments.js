let paymentForm = document.getElementById("paymentForm");

let paymentMember = document.getElementById("paymentMember");
let paymentPlan = document.getElementById("paymentPlan");
let paymentAmount = document.getElementById("paymentAmount");

let paymentsTableBody = document.getElementById("paymentsTableBody");

let payments = JSON.parse(localStorage.getItem("payments")) || [];


paymentPlan.addEventListener("change", function () {

  if (paymentPlan.value === "monthly") {
    paymentAmount.value = 49;
  }

  else if (paymentPlan.value === "annual") {
    paymentAmount.value = 499;
  }

  else {
    paymentAmount.value = "";
  }

});

paymentForm.addEventListener("submit", function (e) {

  e.preventDefault();

  let memberText =
    paymentMember.options[paymentMember.selectedIndex].text;

  let memberName = memberText.split("(")[0].trim();

  let plan = paymentPlan.value;
  let amount = paymentAmount.value;

  let paymentMethod = document.querySelector(
    'input[name="payment_method"]:checked'
  );

  let paymentDate = document.getElementById("paymentDate").value;

  let paymentStatus = document.getElementById("paymentStatus").value;

  if (
    paymentMember.value === "" ||
    plan === "" ||
    amount === "" ||
    !paymentMethod
  ) {
    alert("Please fill all fields");
    return;
  }


  let payment = {
    id: "TXN-" + Date.now(),
    member: memberName,
    plan: plan,
    amount: amount,
    method: paymentMethod.value,
    date: paymentDate,
    status: paymentStatus
  };

  payments.unshift(payment);

  localStorage.setItem("payments", JSON.stringify(payments));

  let members = JSON.parse(localStorage.getItem("members")) || [];

  for (let i = 0; i < members.length; i++) {

    if (members[i].name === memberName) {

      members[i].status = "Active";

      let expiryDate = new Date();

      if (plan === "monthly") {
        expiryDate.setMonth(expiryDate.getMonth() + 1);
      }

      else {
        expiryDate.setFullYear(expiryDate.getFullYear() + 1);
      }

      members[i].expiryDate = expiryDate.toLocaleDateString();
    }
  }

  localStorage.setItem("members", JSON.stringify(members));


  let activities = JSON.parse(localStorage.getItem("activities")) || [];

  activities.unshift({
    text: memberName + " made a payment of $" + amount,
    time: new Date().toLocaleString()
  });

  localStorage.setItem("activities", JSON.stringify(activities));

  alert("Payment Recorded Successfully!");
  paymentForm.reset();


  displayPayments();

});


function displayPayments() {

  paymentsTableBody.innerHTML = "";

  for (let i = 0; i < payments.length; i++) {

    paymentsTableBody.innerHTML += `

      <tr>

        <td style="color:var(--text-muted);font-weight:600;font-size:12px;">
          ${payments[i].id}
        </td>

        <td>
          <div class="member-cell">
            <div class="cell-name">
              ${payments[i].member}
            </div>
          </div>
        </td>

        <td>
          ${payments[i].plan}
        </td>

        <td style="font-weight:700;color:var(--accent-green);">
          $${payments[i].amount}
        </td>

        <td>
          ${payments[i].method}
        </td>

        <td style="color:var(--text-secondary);">
          ${payments[i].date}
        </td>

        <td>
          ${payments[i].status}
        </td>

        <td>
          <button
            onclick="deletePayment(${i})"
            class="btn btn-secondary btn-sm"
          >
            Delete
          </button>
        </td>

      </tr>

    `;
  }

}


function deletePayment(index) {

  let confirmDelete = confirm("Delete this payment?");

  if (confirmDelete) {

    payments.splice(index, 1);

    localStorage.setItem("payments", JSON.stringify(payments));

    displayPayments();

  }

}

displayPayments();