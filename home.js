const pin = 1111;
const couponCode = 555;
const transactionData = [];

// 🩸🩸🩸🩸🩸🩸🩸 common functions 🩸🩸🩸🩸🩸
// get elements
function getElement(id) {
  const element = document.getElementById(id);
  return element;
}
// get value function
function getValue(id) {
  const value = Number(document.getElementById(id).value);
  return value;
}
// get innerText function
function getInnerText(id) {
  const value = Number(document.getElementById("available-balance").innerText);
  return value;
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
    form.classList.remove("border-[#0874f2]", "bg-[#f3f8fe]");
    form.classList.add("border-gray-300");
  }
  getElement(id).classList.remove("border-gray-300");
  getElement(id).classList.add("border-[#0874F2]", "bg-[#f3f8fe]");
}
     
// title toggle functions
function titleToggle(id) {
  const titles = document.getElementsByClassName("btn-title");
  for (const title of titles) {
    title.classList.remove('text-[#0874F2]');
    title.classList.add('text-[#525252]');
    
  }
  getElement(id).classList.remove('text-[#525252]');
  getElement(id).classList.add('text-[#0874F2]');
}

// 🩸🩸🩸🩸🩸🩸🩸 form features🩸🩸🩸🩸🩸
// ✅ add money form
document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const bankAccountNumber = getValue("bank-account-number");
    const addAmount = getValue("add-amount");
    const userPinNumber = getValue("user-pin-number");
    const availableBalance = getInnerText("available-balance");

    // condition
    if (bankAccountNumber < 9999999999) {
      return alert("Invalid Bank Account Number");
    }
    if (pin !== userPinNumber) {
      return alert("Invalid Pin Number");
    }
    if (addAmount <= 0) {
      return alert("Balance is not enough to add");
    }
    const currentBalance = availableBalance + addAmount;
    document.getElementById("available-balance").innerText = currentBalance;
    const data = {
      name: "Add Money",
      date: new Date().toLocaleTimeString(),
    };
    transactionData.push(data);
  });

// ✅ cash out form
document.getElementById("withdraw-btn").addEventListener("click", function (e) {
  e.preventDefault();
  const bankAccountNumber = getValue("cash-out-bank-account");
  const cashOutAmount = getValue("cash-out-amount");
  const userPinNumber = getValue("user-cash-out-pin-number");
  const availableBalance = getInnerText("available-balance");
  // condition
  if (bankAccountNumber < 9999999999) {
    return alert("Invalid Bank Account Number");
  }
  if (pin !== userPinNumber) {
    return alert("Invalid Pin Number");
  }
  if (cashOutAmount <= 0) {
    return alert("Balance is not enough to add");
  }
  if (cashOutAmount > availableBalance) {
    return alert("You do not have enough balance");
  }
  const currentBalance = availableBalance - cashOutAmount;
  document.getElementById("available-balance").innerText = currentBalance;
  const data = {
    name: "Cash Out",
    date: new Date().toLocaleTimeString(),
  };
  transactionData.push(data);
});

// ✅ transfer money form
document.getElementById("send-btn").addEventListener("click", function (e) {
  e.preventDefault();

  const bankAccountNumber = getValue("transfer-money-bank-account");
  const sendMoneyAmount = getValue("transfer-money-amount");
  const userPinNumber = getValue("transfer-money-pin-number");
  const availableBalance = getInnerText("available-balance");
  
  // condition
  if (bankAccountNumber < 9999999999) {
    return alert("Invalid Bank Account Number");
  }
  if (pin !== userPinNumber) {
    return alert("Invalid Pin Number");
  }
  if (sendMoneyAmount <= 0) {
    return alert("add some money");
  }
  if (sendMoneyAmount > availableBalance) {
    return alert("You do not have enough balance");
  }
  const currentBalance = availableBalance - sendMoneyAmount;
  document.getElementById("available-balance").innerText = currentBalance;
  const data = {
    name: "Send Money",
    date: new Date().toLocaleTimeString(),
  };
  transactionData.push(data);

  console.log(bankAccountNumber, sendMoneyAmount, userPinNumber, availableBalance)
});

// ✅ get bonus form
document.getElementById('get-bonus').addEventListener('click', function(e){
  e.preventDefault();
  const userCouponCode = Number(getElement('user-coupon-code').value);
  if(userCouponCode === couponCode){
    alert('You got a gift');
  }
  else{
    alert('Your Coupon code is invalid');
  }
})

// ✅ pay bill form
document.getElementById("pay-bill-btn").addEventListener("click", function (e) {
  e.preventDefault();
  const bankAccountNumber = getValue("pay-bill-account-number");
  const payBillAmount = getValue("pay-bill-amount");
  const userPinNumber = getValue("pay-bill-pin-number");
  const availableBalance = getInnerText("available-balance");

  // condition
  if (bankAccountNumber < 9999999999) {
    return alert("Invalid Bank Account Number");
  }
  if (pin !== userPinNumber) {
    return alert("Invalid Pin Number");
  }
  if (payBillAmount <= 0) {
    return alert("Enter your bill amount");
  }
  if (payBillAmount > availableBalance) {
    return alert("You do not have enough balance");
  }
  const currentBalance = availableBalance - payBillAmount;
  document.getElementById("available-balance").innerText = currentBalance;
  const data = {
    name: "Pay Bill",
    date: new Date().toLocaleTimeString(),
  };
  transactionData.push(data);
});


// ✅ transaction form
document
  .getElementById("transactions-card")
  .addEventListener("click", function (e) {
    const transactionContainer = document.getElementById(
      "transaction-container"
    );
    document.getElementById("transaction-container").innerHTML = '';
    for (const data of transactionData) {
      const div = document.createElement("div");
      div.innerHTML = `
      <div
          class="flex justify-between items-center bg-white py-3 px-4 mb-3 rounded-xl"
        >
          <!-- left -->
          <div class="flex gap-2 items-center">
            <div
              class="h-[45px] w-[45px] flex justify-center items-center rounded-full bg-[#f2f2f2]"
            >
              <img class="" src="./assets/wallet1.png" alt="" />
            </div>
            <div>
              <h1 class="text-[#525252] font-semibold">${data.name}</h1>
              <p class="text-[#416584] text-sm">${data.date}</p>
            </div>
          </div>

          <!-- right -->
          <div>
            <i class="fa-solid fa-ellipsis-vertical"></i>
          </div>
        </div>
      `;
      transactionContainer.appendChild(div);
    }
  });

// 🩸🩸🩸🩸🩸🩸🩸 toggle features🩸🩸🩸🩸🩸
// add money card
document
  .getElementById("add-money-card")
  .addEventListener("click", function () {
    toggleHandler("add-money-form");
    btnToggle("add-money-card");
    // border and bg toggle
    titleToggle('add-money-title');
  });
// cash out card
document.getElementById("cash-out-card").addEventListener("click", function () {
  toggleHandler("cash-out-form");
  btnToggle("cash-out-card");
  titleToggle('cash-out-title');
});
// transfer money card
document
  .getElementById("transfer-money-card")
  .addEventListener("click", function () {
    toggleHandler("transfer-money-form");
    btnToggle("transfer-money-card");
    titleToggle('transfer-money-title');
  });
// get bonus card
document
  .getElementById("get-bonus-card")
  .addEventListener("click", function () {
    toggleHandler("get-bonus-form");
    btnToggle("get-bonus-card");
    titleToggle('get-bonus-title');
  });
// pay bill card
document.getElementById("pay-bill-card").addEventListener("click", function () {
  toggleHandler("pay-bill-form");
  btnToggle("pay-bill-card");
  titleToggle('pay-bill-title');
});
// transactions card
document
  .getElementById("transactions-card")
  .addEventListener("click", function () {
    toggleHandler("transactions-form");
    btnToggle("transactions-card");
    titleToggle('transactions-title');
  });
