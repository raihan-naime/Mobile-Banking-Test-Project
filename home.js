// 🩸🩸🩸🩸🩸🩸🩸 common functions 🩸🩸🩸🩸🩸
// get elements
function getElement(id) {
  const element = document.getElementById(id);
  return element;
}
// toggle form function
function toggleHandler(id) {
  const forms = document.getElementsByClassName("forms");
  for (const form of forms) {
    form.classList.add("hidden");
  }
  getElement(id).classList.remove("hidden");
}

// toggle btn functions
function btnToggle(id) {
  const formBtns = document.getElementsByClassName("form-btn");
  for (const form of formBtns) {
    // console.log(form);
    form.classList.remove("border-[#0874f2]", "bg-[#f3f8fe]");
    form.classList.add('border-gray-300')
  }
  getElement(id).classList.remove("border-gray-300");
  getElement(id).classList.add("border-[#0874F2]", "bg-[#f3f8fe]");
}

// 🩸🩸🩸🩸🩸🩸🩸 toggle features🩸🩸🩸🩸🩸
// add money card
document
  .getElementById("add-money-card")
  .addEventListener("click", function () {
    toggleHandler("add-money-form");
    btnToggle("add-money-card");
    // border and bg toggle
  });
// cash out card
document
.getElementById("cash-out-card")
.addEventListener("click", function () {
  toggleHandler("cash-out-form");
  btnToggle("cash-out-card");
});
// transfer money card
document
  .getElementById("transfer-money-card")
  .addEventListener("click", function () {
    toggleHandler("transfer-money-form");
    btnToggle("transfer-money-card");
  });
// get bonus card
document
  .getElementById("get-bonus-card")
  .addEventListener("click", function () {
    toggleHandler("get-bonus-form");
    btnToggle("get-bonus-card");
  });
// pay bill card
document.getElementById("pay-bill-card").addEventListener("click", function () {
  toggleHandler("pay-bill-form");
  btnToggle("pay-bill-card");
});
// transactions card
document
  .getElementById("transactions-card")
  .addEventListener("click", function () {
    toggleHandler("transactions-form");
    btnToggle("transactions-card");
  });
