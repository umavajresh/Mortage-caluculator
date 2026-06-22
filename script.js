const loanAmount = document.getElementById("loanAmount");
const interestRate = document.getElementById("interestRate");
const loanTerm = document.getElementById("loanTerm");
const downPayment = document.getElementById("downPayment");

const loanAmountSlider = document.getElementById("loanAmountSlider");
const interestRateSlider = document.getElementById("interestRateSlider");
const loanTermSlider = document.getElementById("loanTermSlider");
const downPaymentSlider = document.getElementById("downPaymentSlider");

const monthlyPayment = document.getElementById("monthlyPayment");
const totalPayment = document.getElementById("totalPayment");
const totalInterest = document.getElementById("totalInterest");
const borrowedAmount = document.getElementById("borrowedAmount");

const principalBar = document.getElementById("principalBar");
const interestBar = document.getElementById("interestBar");
const resetButton = document.getElementById("resetButton");

function formatMoney(amount) {
  return "Rs " + amount.toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  });
}

function calculateMortgage() {
  const homePrice = Number(loanAmount.value) || 0;
  let down = Number(downPayment.value) || 0;
  const rate = Number(interestRate.value) || 0;
  const years = Number(loanTerm.value) || 0;

  if (down > homePrice) {
    down = homePrice;
    downPayment.value = down;
    downPaymentSlider.value = down;
  }

  const principal = Math.max(homePrice - down, 0);
  const monthlyRate = rate / 100 / 12;
  const numberOfPayments = years * 12;
  let payment = 0;

  if (principal > 0 && numberOfPayments > 0) {
    if (monthlyRate === 0) {
      payment = principal / numberOfPayments;
    } else {
      payment =
        (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
        (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    }
  }

  const fullPayment = payment * numberOfPayments;
  const interest = fullPayment - principal;

  monthlyPayment.textContent = formatMoney(payment);
  totalPayment.textContent = formatMoney(fullPayment);
  totalInterest.textContent = formatMoney(interest);
  borrowedAmount.textContent = formatMoney(principal);

  const principalPercent = fullPayment > 0 ? (principal / fullPayment) * 100 : 100;
  const interestPercent = fullPayment > 0 ? (interest / fullPayment) * 100 : 0;

  principalBar.style.width = `${principalPercent}%`;
  interestBar.style.width = `${interestPercent}%`;
}

function connectInputAndSlider(input, slider) {
  input.addEventListener("input", () => {
    slider.value = input.value;
    calculateMortgage();
  });

  slider.addEventListener("input", () => {
    input.value = slider.value;
    calculateMortgage();
  });
}

connectInputAndSlider(loanAmount, loanAmountSlider);
connectInputAndSlider(interestRate, interestRateSlider);
connectInputAndSlider(loanTerm, loanTermSlider);
connectInputAndSlider(downPayment, downPaymentSlider);

resetButton.addEventListener("click", () => {
  loanAmount.value = 0;
  interestRate.value = 7.0;
  loanTerm.value = 30;
  downPayment.value = 1000000;

  loanAmountSlider.value = 5000000;
  interestRateSlider.value = 8.5;
  loanTermSlider.value = 30;
  downPaymentSlider.value = 1000000;

  calculateMortgage();
});

calculateMortgage();
