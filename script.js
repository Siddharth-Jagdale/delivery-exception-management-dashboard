// ===== Get DOM Elements =====
const openCountEl = document.querySelector("#openCount");
const resolvedCountEl = document.querySelector("#resolvedCount");

const form = document.querySelector("#exceptionForm");
const tableBody = document.querySelector("#tableBody");

const filterIssue = document.querySelector("#filterIssue");
const filterStatus = document.querySelector("#filterStatus");

const messageEl = document.querySelector("#message");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // Stop page reload

  // Read input values
  const deliveryId = document.querySelector("#deliveryId").value.trim();
  const customerName = document.querySelector("#customerName").value.trim();
  const issueType = document.querySelector("#issueType").value;
  const notes = document.querySelector("#notes").value.trim();

  const priorityInput = document.querySelector(
    'input[name="priority"]:checked',
  );

  // Validation
  if (!deliveryId || !customerName || !issueType || !priorityInput) {
    messageEl.textContent = "Please fill all required fields.";

    return;
  }

  const priority = priorityInput.value;

  // Check for duplicate Delivery ID
  const existingRows = tableBody.querySelectorAll("tr");

  for (let row of existingRows) {
    const existingId = row.children[0].textContent;
    if (existingId === deliveryId) {
      messageEl.textContent =
        "This Delivery ID already exists. Please enter a unique Delivery ID.";

      return;
    }
  }

  messageEl.textContent = "";

  // Create table row
  const row = document.createElement("tr");
  row.innerHTML = `
        <td>${deliveryId}</td>
        <td>${customerName}</td>
        <td>${issueType}</td>
        <td class="${priority === "High" ? "priority-high" : ""}">
            ${priority}
        </td>
        <td class="status">Open</td>
        <td>
            <button class="action-btn resolve-btn">Resolve</button>
            <button class="action-btn delete-btn">Delete</button>
        </td>
            `;

  tableBody.appendChild(row);
  updateCounts();

  form.reset(); // Clear form
});

tableBody.addEventListener("click", function (event) {
  const target = event.target;
  const row = target.closest("tr");

  // Resolve Issue
  if (target.classList.contains("resolve-btn")) {
    row.classList.add("resolved");
    row.querySelector(".status").textContent = "Resolved";
    target.disabled = true;
    updateCounts();
  }

  // Delete Issue
  if (target.classList.contains("delete-btn")) {
    const confirmDelete = confirm(
      "Are you sure you want to delete this issue?",
    );
    if (confirmDelete) {
      row.remove();
      updateCounts();
    }
  }
});

function applyFilters() {
  const rows = tableBody.querySelectorAll("tr");

  rows.forEach((row) => {
    const issue = row.children[2].textContent;
    const status = row.querySelector(".status").textContent;

    const issueMatch =
      filterIssue.value === "All" || filterIssue.value === issue;

    const statusMatch =
      filterStatus.value === "All" || filterStatus.value === status;

    row.style.display = issueMatch && statusMatch ? "" : "none";
  });
}

filterIssue.addEventListener("change", applyFilters);
filterStatus.addEventListener("change", applyFilters);

function updateCounts() {
  let openCount = 0;
  let resolvedCount = 0;

  const rows = tableBody.querySelectorAll("tr");

  rows.forEach((row) => {
    const status = row.querySelector(".status").textContent;
    if (status === "Open") {
      openCount++;
    } else {
      resolvedCount++;
    }
  });

  openCountEl.textContent = openCount;
  resolvedCountEl.textContent = resolvedCount;
}
