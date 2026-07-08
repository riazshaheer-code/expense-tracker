function updateDashboard() {
    document.getElementById("spent-display").textContent = "PKR " + monthlySpent;

    let percentage = 0;

    if (monthlyBudget > 0) {
        percentage = (monthlySpent / monthlyBudget) * 100;
    }

    document.getElementById("usage-display").textContent = percentage.toFixed(1) + "%";

    const progressFill = document.getElementById("progress-fill");

    progressFill.style.width = Math.min(percentage, 100) + "%";

    if (percentage < 70) {
        progressFill.style.backgroundColor = "#22c55e";
    }
    else if (percentage < 90) {
        progressFill.style.backgroundColor = "#f59e0b";
    }
    else {
        progressFill.style.backgroundColor = "#dc2626";
    }
}