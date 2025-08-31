document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const storeNameInput = document.getElementById("store-name");
  const emailInput = document.getElementById("email");

  // Load saved values
  if (localStorage.getItem("storeName")) {
    storeNameInput.value = localStorage.getItem("storeName");
  }
  if (localStorage.getItem("email")) {
    emailInput.value = localStorage.getItem("email");
  }

  // Save on submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    localStorage.setItem("storeName", storeNameInput.value);
    localStorage.setItem("email", emailInput.value);
    alert("Settings saved!");
  });
});
