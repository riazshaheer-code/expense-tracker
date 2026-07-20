const addExpenseButton = document.getElementById("add-btn");
const expenseModal = document.getElementById("expense-modal");
const cancelButton = document.getElementById("cancel-btn");
const saveButton = document.getElementById("save-btn");


function resetExpenseForm() {
    document.getElementById("title").value = ""
    document.getElementById("amount").value = ""
    document.getElementById("category").value = "None"
    document.getElementById("date").value = ""
    document.getElementById("description").value = ""
    document.getElementById("worth").value = ""
}


function getExpenseFormData() {
    const title = document.getElementById("title").value
    const amount = document.getElementById("amount").value
    const category = document.getElementById("category").value
    const date = document.getElementById("date").value
    const description = document.getElementById("description").value
    const worthit = document.getElementById("worth").value

    return {
        title: title,
        amount: amount,
        category: category,
        date: date,
        description: description,
        worthit: worthit
    };
}


function fillExpenseForm(expense) {
    document.getElementById("title").value = expense.title;
    document.getElementById("amount").value = expense.amount;
    document.getElementById("category").value = expense.category;
    document.getElementById("date").value = expense.date;
    document.getElementById("description").value = expense.description;
    document.getElementById("worth").value = expense.worthit || ""
}


function openExpenseModalForCreate() {
    editingExpenseID = null;
    resetExpenseForm();
    expenseModal.style.display = "flex";
}


function closeExpenseModal() {
    expenseModal.style.display = "none";
    editingExpenseID = null;
}


function isExpenseFormValid(expenseData) {
    if (
        expenseData.title == "" ||
        expenseData.amount == "" ||
        expenseData.category == "" ||
        expenseData.category == "None" ||
        expenseData.date == "" ||
        expenseData.description == "" ||
        expenseData.worthit == ""
    ) {
        return false;
    }

    return true;
}


async function handleSaveExpense() {
    const expenseData = getExpenseFormData();

    if (!isExpenseFormValid(expenseData)) {
        alert("Please fill in all the fields.");
        return;
    }

    const payload = {
        title: expenseData.title,
        amount: Number(expenseData.amount),
        category: expenseData.category,
        date: expenseData.date,
        description: expenseData.description,
        worthit: expenseData.worthit
    };

    if (editingExpenseID === null) {
        await createExpense(payload);
    }
    else {
        await updateExpense(editingExpenseID, payload);
        editingExpenseID = null;
    }

    await loadExpenses();

    expenseModal.style.display = "none";
    resetExpenseForm();
}


function createExpenseRow(expense) {
    const row = document.createElement("tr");

    const titleCell = document.createElement("td");
    titleCell.textContent = expense.title;
    row.appendChild(titleCell);

    const amountCell = document.createElement("td");
    amountCell.textContent = expense.amount;
    row.appendChild(amountCell);

    const categoryCell = document.createElement("td");
    categoryCell.textContent = expense.category;
    row.appendChild(categoryCell);

    const dateCell = document.createElement("td");
    dateCell.textContent = expense.date;
    row.appendChild(dateCell);

    const descriptionCell = document.createElement("td");
    descriptionCell.textContent = expense.description;
    row.appendChild(descriptionCell);

    const worthCell = document.createElement("td")
    worthCell.textContent = expense.worthit || "Not decided yet"
    row.appendChild(worthCell)

    const actionsCell = document.createElement("td");

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "btn edit-btn";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "btn delete-btn";

    actionsCell.appendChild(editButton);
    actionsCell.appendChild(deleteButton);
    row.appendChild(actionsCell);

    deleteButton.addEventListener("click", async function () {
        if (confirm("Are you sure you want to delete this expense?")) {
            await deleteExpenseRequest(expense.expenseID);
            await loadExpenses();
        }
    });

    editButton.addEventListener("click", function () {
        fillExpenseForm(expense);
        editingExpenseID = expense.expenseID;
        expenseModal.style.display = "flex";
    });

    return row;
}


function renderExpensesTable(expenses) {
    const tableBody = document.getElementById("expense-table-body");
    tableBody.innerHTML = "";

    monthlySpent = 0;

    expenses.forEach(function (expense) {
        monthlySpent += Number(expense.amount);

        const row = createExpenseRow(expense);
        tableBody.appendChild(row);
    });
}


async function loadExpenses() {
    const expenses = await fetchExpenses();
    console.log(expenses);

    renderExpensesTable(expenses);
    updateDashboard();
}


function setupExpenseEvents() {
    addExpenseButton.addEventListener("click", openExpenseModalForCreate);
    cancelButton.addEventListener("click", closeExpenseModal);
    saveButton.addEventListener("click", handleSaveExpense);
}