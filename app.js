const services = [
  {
    name: "Employee Portal",
    status: "Operational",
    update: "Sign-in and navigation are working normally."
  },
  {
    name: "Payments API",
    status: "Degraded",
    update: "Payment confirmations may take longer than usual."
  },
  {
    name: "Notification Service",
    status: "Outage",
    update: "Email notifications are temporarily unavailable."
  }
];

const tbody = document.getElementById("service-table-body");
const filter = document.getElementById("filter");

function renderServices(selectedStatus = "all") {

  tbody.innerHTML = "";

  const filtered =
    selectedStatus === "all"
      ? services
      : services.filter(
          service => service.status === selectedStatus
        );

  const emptyMessage = document.getElementById("empty-message");

  if (filtered.length === 0) {
    emptyMessage.textContent = "No services match this status.";
    return;
  }

  emptyMessage.textContent = "";

  filtered.forEach(service => {

    const row = document.createElement("tr");

    const badgeClass =
      service.status === "Operational"
        ? "badge-operational"
        : service.status === "Degraded"
        ? "badge-degraded"
        : "badge-outage";

    row.innerHTML = `
      <td>${service.name}</td>
      <td>
        <span class="badge ${badgeClass}">
        ${service.status}
        </span>
      </td>
      <td>${service.update}</td>
    `;

    tbody.appendChild(row);
  });
}

filter.addEventListener("change", function () {
  renderServices(this.value);
});

renderServices();

document
  .getElementById("incident-form")
  .addEventListener("submit", function (e) {

    e.preventDefault();

    const service =
      document.getElementById("serviceSelect").value;

    const summary =
      document.getElementById("summary").value.trim();

    const serviceError =
      document.getElementById("serviceError");

    const summaryError =
      document.getElementById("summaryError");

    const message =
      document.getElementById("message");

    serviceError.textContent = "";
    summaryError.textContent = "";
    message.textContent = "";

    let valid = true;

    if (!service) {
      serviceError.textContent =
        "Please select a service.";
      valid = false;
    }

    if (
      summary.length < 10 ||
      summary.length > 120
    ) {
      summaryError.textContent =
        "Summary must be between 10 and 120 characters.";
      valid = false;
    }

    if (valid) {
      message.style.color = "green";
      message.textContent =
        `Demo report accepted for ${service}`;

      document.getElementById("summary").value = "";
      document.getElementById("serviceSelect").selectedIndex = 0;
    }
});