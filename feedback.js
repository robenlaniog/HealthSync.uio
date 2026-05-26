// ── STAR RATING ──
const stars = document.querySelectorAll('.star-btn');
let selectedStar = 0;

stars.forEach(btn => {

    btn.addEventListener('mouseover', () => {
        const val = parseInt(btn.dataset.val);
        stars.forEach(s => s.classList.toggle('active', parseInt(s.dataset.val) <= val));
    });

    btn.addEventListener('mouseleave', () => {
        stars.forEach(s => s.classList.toggle('active', parseInt(s.dataset.val) <= selectedStar));
    });

    btn.addEventListener('click', () => {
        selectedStar = parseInt(btn.dataset.val);
        stars.forEach(s => s.classList.toggle('active', parseInt(s.dataset.val) <= selectedStar));
    });

});

document.addEventListener("DOMContentLoaded", function () {
    const recGroup = document.getElementById("recGroup");
 
    if (recGroup) {
        recGroup.querySelectorAll(".toggle-btn").forEach(button => {
            button.addEventListener("click", function () {
                setRec(this);
            });
        });
    }
});
 
function setRec(btn) {
    // Remove 'selected' from all buttons
    document.querySelectorAll('#recGroup .toggle-btn').forEach(b => b.classList.remove('selected'));
    // Add 'selected' to the clicked one
    btn.classList.add('selected');
}
 
const submitbtn = document.getElementById("submit-btn");
 
// ── FORM SUBMIT ──
document.getElementById('submit-btn').onclick = function () {
 
    // ── Member Information ──
    const fullName = document.querySelector('input[type="text"]').value.trim();
    const email    = document.querySelector('input[type="email"]').value.trim();
 
    if (!fullName) {
        alert("Step 1: Please enter your Full Name.");
        return;
    }
 
    if (!email) {
        alert("Step 1: Please enter your Email Address.");
        return;
    }
 
    if (!email.includes("@") || !email.includes(".")) {
        alert("Step 1: Please enter a valid Email Address.");
        return;
    }
 
    // ── Plan Selection ──
    const selectedPlan = document.querySelector('input[name="plan"]:checked');
 
    if (!selectedPlan) {
        alert("Step 2: Please select your current health plan.");
        return;
    }
 
    // ── Overall Star Rating ──
    if (selectedStar === 0) {
        alert("Step 3: Please rate your overall satisfaction (1–5 stars).");
        return;
    }
 
    // ── Aspect Ratings ──
    const aspects = [
        { name: "r-coverage", label: "Coverage & Benefits" },
        { name: "r-value",    label: "Value for Money" },
        { name: "r-claims",   label: "Claims Process" },
        { name: "r-support",  label: "Customer Support" },
        { name: "r-tele",     label: "Teleconsultation" },
    ];
 
    for (const aspect of aspects) {
        const rated = document.querySelector(`input[name="${aspect.name}"]:checked`);
        if (!rated) {
            alert(`Step 3: Please rate "${aspect.label}".`);
            return;
        }
    }
 
    // ── Benefits Used ──
    const checkedBenefits = document.querySelectorAll('.checkbox-grid input[type="checkbox"]:checked');
 
    if (checkedBenefits.length === 0) {
        alert("Step 4: Please select at least one benefit you use most.");
        return;
    }
 
    // ── Upgrade Consideration ──
    const upgradeSelect = document.querySelector('.field select');
 
    if (!upgradeSelect.value) {
        alert("Step 4: Please answer whether you are considering upgrading your plan.");
        return;
    }
 
    // ── Recommendation ──
    const recommendation = document.querySelector('#recGroup .toggle-btn.selected');
 
    if (!recommendation) {
        alert("Step 5: Please select whether you would recommend HealthSync.");
        return;
    }
 
    // ── ALL VALID: SUBMIT ──
    submitbtn.textContent = "Submitting...";
    submitbtn.disabled = true;
 
    const card = document.getElementById('successCard');
    card.classList.add('show');
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
 
    setTimeout(() => {
        alert("Returning to Plans page.");
        window.location.href = 'plans.html';
    }, 1200);
 
};