// ===== Select Elements =====
let bill_amount = document.querySelector('#billAmount');
let error_message = document.querySelector('#billError');

const tipSlider = document.querySelector("#tipSlider");
const tipValue = document.querySelector("#tipValue");

let decreasePeople = document.querySelector('#decreasePeople');
let increasePeople = document.querySelector('#increasePeople');
let peopleCount = document.querySelector('#peopleCount');

let tipAmount= document.querySelector('#tipAmount');
let totalAmount= document.querySelector('#totalAmount');
let perPersonRow= document.querySelector('#perPersonRow');
let perPersonAmount= document.querySelector('#perPersonAmount');

// ===== State Variables =====
let bill = 0;          // bill amount entered by user 
let people = 1;        // number of people
let tipPercent = 18;   // default tip %

// ===== Helper for INR formatting =====
function formatINR(num) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
  }).format(num);
}

// ===== Core Calculation =====
function calculate() {
  let tip = (bill * tipPercent) / 100;
  let total = tip + bill;
  let perPerson = total / people;

  // Update results
  tipAmount.textContent = formatINR(tip);
  totalAmount.textContent = formatINR(total);

  if (people > 1) {
    perPersonRow.style.display = "flex";
    perPersonAmount.textContent = formatINR(perPerson);
  } else {
    perPersonRow.style.display = "none";
  }

  // Disable "-" button at 1
  decreasePeople.disabled = (people <= 1);
}

// ===== Bill Input Validation =====
bill_amount.addEventListener("input", (e) => {
  let val = parseFloat(e.target.value);
  if (isNaN(val) || val < 0) {
    error_message.textContent = "Enter a valid bill amount!";
    error_message.style.display = "block";
    bill = 0;
  } else {
    error_message.style.display = "none";
    bill = val;
  }
  calculate();
});

// Press Enter → remove focus
bill_amount.addEventListener("keydown", (e) => {
  if (e.key === "Enter") e.target.blur();
});

// ===== Tip Slider =====
tipSlider.addEventListener("input", (e) => {
  tipPercent = parseInt(e.target.value);
  tipValue.textContent = tipPercent;

  // remove active from preset buttons
  document.querySelectorAll(".tip-btn").forEach(b => b.classList.remove("active"));

  calculate();
});

// ===== People Controls =====
increasePeople.addEventListener("click", () => {
  people++;
  peopleCount.textContent = people;
  calculate();
});

decreasePeople.addEventListener("click", () => {
  if (people > 1) {
    people--;
    peopleCount.textContent = people;
    calculate();
  }
});

// ===== Preset Tip Buttons =====
document.querySelectorAll(".tip-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    tipPercent = parseInt(btn.dataset.tip);

    // update slider to match
    tipSlider.value = tipPercent;
    tipValue.textContent = tipPercent;

    // highlight clicked button
    document.querySelectorAll(".tip-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    calculate();
  });
});

// ===== Initial Render =====
tipSlider.value = tipPercent;
tipValue.textContent = tipPercent;
peopleCount.textContent = people;
calculate();
