// Pricing Toggle
const monthlyBtn = document.getElementById("monthlyBtn");
const yearlyBtn = document.getElementById("yearlyBtn");
const prices = document.querySelectorAll(".price");

function updatePrices(period) {
  prices.forEach((el) => {
    const newPrice = el.getAttribute(`data-${period}`);
    el.innerHTML = `${newPrice}<span>/mo</span>`;
  });
}

monthlyBtn.addEventListener("click", () => {
  monthlyBtn.classList.add("active");
  yearlyBtn.classList.remove("active");
  updatePrices("monthly");
});

yearlyBtn.addEventListener("click", () => {
  yearlyBtn.classList.add("active");
  monthlyBtn.classList.remove("active");
  updatePrices("yearly");
});

// Contact Form Submission
const trialForm = document.getElementById("trialForm");
const formMessage = document.getElementById("formMessage");

trialForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  formMessage.textContent = `Thanks, ${name}! Your 3-day free pass request has been received.`;
  trialForm.reset();
});