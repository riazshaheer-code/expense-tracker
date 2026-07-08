async function fetchExpenses() {
    const response = await fetch("/expenses");
    const expenses = await response.json();
    return expenses;
}


async function createExpense(expenseData) {
    await fetch("/expenses", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(expenseData)
    });
}


async function updateExpense(expenseID, expenseData) {
    await fetch(`/expenses/${expenseID}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(expenseData)
    });
}


async function deleteExpenseRequest(expenseID) {
    await fetch(`/expenses/${expenseID}`, {
        method: "DELETE"
    });
}


async function fetchBudget() {
    const response = await fetch("/budget");
    const data = await response.json();
    return data;
}


async function updateBudgetRequest(monthlyBudget) {
    await fetch("/budget", {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            monthlyBudget: monthlyBudget
        })
    });
}