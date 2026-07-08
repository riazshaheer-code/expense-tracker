const budgetEditButton = document.getElementById("set-budget-btn");
const budgetSaveButton = document.getElementById("budget-save");
const budgetInput = document.getElementById("budget-input");
const budgetDisplay = document.getElementById("budget-display");


function showBudgetInput() {
    budgetInput.style.display = "block";
    budgetSaveButton.style.display = "block";
}


async function handleSaveBudget() {
    if (budgetInput.value === "") {
        alert("Please enter a budget.");
        return;
    }

    monthlyBudget = Number(budgetInput.value);

    await updateBudgetRequest(monthlyBudget);

    budgetDisplay.textContent = "PKR " + monthlyBudget;

    updateDashboard();

    budgetInput.style.display = "none";
    budgetSaveButton.style.display = "none";
}


async function loadBudget() {
    const data = await fetchBudget();

    monthlyBudget = data.monthlyBudget;

    if (monthlyBudget > 0) {
        budgetDisplay.textContent = "PKR " + monthlyBudget;
    }
    else {
        budgetDisplay.textContent = "Not Set";
    }

    updateDashboard();
}


function setupBudgetEvents() {
    budgetEditButton.addEventListener("click", showBudgetInput);
    budgetSaveButton.addEventListener("click", handleSaveBudget);
}