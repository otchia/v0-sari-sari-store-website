// Customers Page Script
document.addEventListener("DOMContentLoaded", () => {
  const table = document.getElementById("customer-table");

  // Example: Delete a customer row
  table.addEventListener("click", (e) => {
    if (e.target.closest(".text-red-600")) {
      if (confirm("Are you sure you want to delete this customer?")) {
        e.target.closest("tr").remove();
      }
    }
  });

  // Example: Edit action
  table.addEventListener("click", (e) => {
    if (e.target.closest(".text-blue-600")) {
      alert("Edit customer feature coming soon!");
    }
  });
});
