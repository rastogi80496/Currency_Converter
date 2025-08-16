const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector('button[type="button"]:not(.swap-btn)');

// Run exchange rate on page load
window.addEventListener("load", () => {
    updateExchangeRate();
});

for (let select of dropdowns) {
    for (currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if (select.name === "from" && newOption.innerText == "USD") {
            newOption.selected = "selected";
        }
        else if (select.name === "to" && newOption.innerText == "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }

    select.addEventListener("change", (eve) => {
        updateFlag(eve.target);
    });
}

//function to change flag
const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

btn.addEventListener("click", (eve) => {
    eve.preventDefault();
    updateExchangeRate();
});

const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");

    if (amount.value < 0 || amount.value < 1) {
        amount.value = 1;
    }

    let fromCurrValue = document.querySelector(".from select").value;
    let toCurrValue = document.querySelector(".to select").value;

    let URL = `${BASE_URL}${fromCurrValue.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();

    let exchangeRate = data[fromCurrValue.toLowerCase()][toCurrValue.toLowerCase()];

    let msg = document.querySelector(".msg");
    msg.innerText = `${amount.value} ${fromCurrValue} = ${(amount.value * exchangeRate).toFixed(3)} ${toCurrValue}`;
};