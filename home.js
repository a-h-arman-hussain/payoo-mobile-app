const validPin = 1234;
// function to get input values
function getInputValueNumber(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  const inputFieldValueNumber = parseInt(inputFieldValue);
  return inputFieldValueNumber;
}

function getInputValue(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  return inputFieldValue;
}

// function go get inner text
function getInnerText(id) {
  const element = document.getElementById(id);
  const elementInnerText = element.innerText;
  const elementInnerTextToNumber = parseInt(elementInnerText);
  return elementInnerTextToNumber;
}

// function to set inner text
function setInnerText(value) {
  const availableBalanceElement = document.getElementById("available-balance");
  availableBalanceElement.innerText = value;
}

// add money btn
document
  .getElementById("btn-add-money")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const bank = getInputValue("bank");
    const accountNumber = document.getElementById("account-number").value;
    const addAmount = getInputValueNumber("add-amount");
    const addPin = getInputValueNumber("add-pin");
    const availableBalance = getInnerText("available-balance");
    if (accountNumber.length < 11) {
      alert("please provide valid account number");
      return;
    }
    if (addPin !== validPin) {
      alert("please provide valid pin");
      return;
    }
    const totalBalance = addAmount + availableBalance;

    setInnerText(totalBalance);
  });

// withdraw btn
document.getElementById("btn-withdraw").addEventListener("click", function (e) {
  e.preventDefault();
  const accountNumber = document.getElementById("account-number1").value;
  const amount = getInputValueNumber("add-amount");
  const addPin = getInputValueNumber("add-pin1");
  if (accountNumber.length < 11) {
    alert("please provide valid account number");
    return;
  }
  if (addPin !== validPin) {
    alert("please provide valid pin");
    return;
  }
  const availableBalance = getInnerText("available-balance");
  const totalBalance = availableBalance - amount;
  setInnerText(totalBalance);
});

// send now btn
document.getElementById("btn-send-Now").addEventListener("click", function (e) {
  e.preventDefault();
  const accountNumber = document.getElementById("account-number2").value;
  const amount = getInputValueNumber("add-amount");
  const addPin = getInputValueNumber("add-pin2");
  if (accountNumber.length < 11) {
    alert("please provide valid account number");
    return;
  }
  if (addPin !== validPin) {
    alert("please provide valid pin");
    return;
  }
  const availableBalance = getInnerText("available-balance");
  const totalBalance = availableBalance - amount;
  setInnerText(totalBalance);
});

//   toggling feature
document.getElementById("add-money-btn").addEventListener("click", function () {
  document.getElementById("cash-out-section").style.display = "none";
  document.getElementById("transfer-money-section").style.display = "none";
  document.getElementById("add-money-section").style.display = "block";
});
document.getElementById("cash-out-btn").addEventListener("click", function () {
  document.getElementById("add-money-section").style.display = "none";
  document.getElementById("transfer-money-section").style.display = "none";
  document.getElementById("cash-out-section").style.display = "block";
});
document
  .getElementById("transfer-money-btn")
  .addEventListener("click", function () {
    document.getElementById("add-money-section").style.display = "none";
    document.getElementById("cash-out-section").style.display = "none";
    document.getElementById("transfer-money-section").style.display = "block";
  });
