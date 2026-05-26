/* ── CHOOSE PLAN ── */
function choosePlan(planName, price) {
    const currentUser = localStorage.getItem("currentUser");

    // Check if user is logged in
    if (!currentUser) {
        if (confirm("You need to be logged in to choose a plan.\n\nGo to login page?")) {
            window.location.href = "index.html";
        }
        return null;
    }

    // Get selected billing cycle
    const cycle = document.getElementById("btn-yearly").classList.contains("active")
        ? "Yearly"
        : "Monthly";

    // Calculate final price based on cycle
    const finalPrice = cycle === "Yearly"
        ? Math.round(price * 12 * 0.9).toLocaleString()
        : price.toLocaleString();

    // Set billing period label
    const period = cycle === "Yearly" ? "/ year (10% off)" : "/ month";

    // Return summary data
    return { planName, finalPrice, period };
}

/* ── SET BILLING CYCLE TOGGLE ── */
function setCycle(cycle) {
    const btnMonthly = document.getElementById("btn-monthly");
    const btnYearly  = document.getElementById("btn-yearly");
    const whyYearly  = document.getElementById("why-yearly");
  
    if (cycle === "yearly") {
      btnYearly.classList.add("active");
      btnMonthly.classList.remove("active");
      if (whyYearly) whyYearly.classList.add("visible");
    } else {
      btnMonthly.classList.add("active");
      btnYearly.classList.remove("active");
      if (whyYearly) whyYearly.classList.remove("visible");
    }
  }
  
  /* ── EVENT LISTENERS ── */
  document.addEventListener("DOMContentLoaded", function () {
    const btnMonthly = document.getElementById("btn-monthly");
    const btnYearly  = document.getElementById("btn-yearly");
  
    if (btnMonthly) {
      btnMonthly.addEventListener("click", function () {
        setCycle("monthly");
      });
    }
  
    if (btnYearly) {
      btnYearly.addEventListener("click", function () {
        setCycle("yearly");
      });
    }
  });

/* ── EVENT LISTENERS ── */
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.plan-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const plan = this.dataset.plan;
            const price = Number(this.dataset.price);

            const summary = choosePlan(plan, price);
            if (!summary) return; // stop if not logged in

            // Show plan summary alert
            alert(
                "You selected:\n\n" +
                "Plan: " + summary.planName + " Plan\n" +
                "Price: ₱" + summary.finalPrice + " " + summary.period + "\n\n" +
                "Redirecting to checkout soon..."
            );

        });
    });
});

const feedbackFab = document.querySelector(".feedback-fab");
if (feedbackFab) {
    const currentUser = localStorage.getItem("currentUser");
    feedbackFab.style.display = currentUser ? "" : "none";
}