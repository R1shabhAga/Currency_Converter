const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const resultBox = document.getElementById("result");
const convertBtn = document.getElementById("convert-btn");

const API_KEY = "UwoXV4uoht13FeRuZnXDHdjJ0Gwbkvzn64sJQapkXpj0K2FxjrUgK5clIw6yMJmx";
const BASE_URL = "https://api.unirateapi.com/api";

async function populateDropdowns() {
  try {
    const url = `${BASE_URL}/currencies?api_key=${API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();

    const currencies = data.currencies;

    currencies.forEach(symbol => {
      const option1 = document.createElement("option");
      option1.value = symbol;
      option1.textContent = symbol;
      fromCurrency.appendChild(option1);

      const option2 = document.createElement("option");
      option2.value = symbol;
      option2.textContent = symbol;
      toCurrency.appendChild(option2);
    });

    fromCurrency.value = "USD";
    toCurrency.value = "EUR";
  } catch (error) {
    console.error("Failed to load currencies:", error);
    resultBox.textContent = "Error loading currencies.";
  }
}

populateDropdowns();

convertBtn.addEventListener("click", async () => {
  const amount = parseFloat(amountInput.value);
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (!amount || amount <= 0) {
    resultBox.textContent = "Please enter a valid amount.";
    return;
  }

  try {
    resultBox.textContent = "Converting...";
    const url = `${BASE_URL}/convert?api_key=${API_KEY}&from=${from}&to=${to}&amount=${amount}`;
    const response = await fetch(url);
    const data = await response.json();

    console.log("UniRateAPI response:", data);

    if (data.result !== undefined) {
      resultBox.textContent = `${amount} ${from} = ${data.result.toFixed(2)} ${to}`;
    } else {
      resultBox.textContent = "Conversion failed. API did not return a valid result.";
    }
  } catch (error) {
    console.error("Error converting:", error);
    resultBox.textContent = "Error connecting to API.";
  }
});
