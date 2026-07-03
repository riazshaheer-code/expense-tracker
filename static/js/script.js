let monthlyBudget = 0;
let editingExpenseID = null;
// Clicking on the 'Add Expense' button will display the form

const addExpenseButton = document.getElementById("add-btn")
const expenseModal = document.getElementById("expense-modal")

addExpenseButton.addEventListener("click", function(){
    editingExpenseID = null
    document.getElementById("title").value = ""
    document.getElementById("amount").value = ""
    document.getElementById("category").value = "None"
    document.getElementById("date").value = ""
    document.getElementById("description").value = ""

    expenseModal.style.display = "flex"
})

// Clicking on the 'Cancel' button will remove the form 

const cancelButton = document.getElementById("cancel-btn")
cancelButton.addEventListener("click", function(){
    expenseModal.style.display = "none"
    editingExpenseID = null
})

// Save Button 

const saveButton = document.getElementById("save-btn")
saveButton.addEventListener("click", async function(){
    const title = document.getElementById("title").value
    const amount = document.getElementById("amount").value
    const category = document.getElementById("category").value
    const date = document.getElementById("date").value
    const description = document.getElementById("description").value

    if (
        title == "" || amount == "" || category == "" || date == "" || description == ""
    )
    {
        alert("Please fill in all the fields.")
        return
    }

    if (editingExpenseID === null) {
        await fetch("/expenses", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                amount: Number(amount),
                category: category,
                date: date,
                description: description
            })
        });
    }
    else {
        await fetch(`/expenses/${editingExpenseID}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                amount: Number(amount),
                category: category,
                date: date,
                description: description
            })
        });
        editingExpenseID = null;
    }

    loadExpenses();
    expenseModal.style.display = "none"

    document.getElementById("title").value = ""
    document.getElementById("amount").value = ""
    document.getElementById("category").value = "None"
    document.getElementById("date").value = ""
    document.getElementById("description").value = ""

})


const filter = document.getElementById("filter")
filter.addEventListener("change", function(){
const selectedCategory = filter.value
const rows = document.querySelectorAll("#expense-table-body tr")
rows.forEach(function(row){
    const expenseCategory = row.cells[2].textContent
    if(selectedCategory == "None"){
        row.style.display = ""
    }
    else if(expenseCategory == selectedCategory){
        row.style.display = ""
    }
    else{
        row.style.display = "none"
    }
})
})

function updateTable(){
const rows = document.querySelectorAll("#expense-table-body tr");
rows.forEach(function(row,index){
    if(index < 10){
        row.style.display = "";
    }
    else{
        row.style.display = "none";
    }
});

}

// Set monthly budget button

let monthlySpent = 0

const budgetEditButton = document.getElementById("set-budget-btn");
const budgetSaveButton = document.getElementById("budget-save");
const budgetInput = document.getElementById("budget-input");
const budgetDisplay = document.getElementById("budget-display");

budgetEditButton.addEventListener("click", function(){

    budgetInput.style.display = "block";
    budgetSaveButton.style.display = "block";

});

budgetSaveButton.addEventListener("click", async function(){

    if(budgetInput.value === ""){
        alert("Please enter a budget.");
        return;
    }

    monthlyBudget = Number(budgetInput.value);

    await fetch("/budget", {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            monthlyBudget: monthlyBudget
        })
    });

budgetDisplay.textContent = "PKR " + monthlyBudget;

updateDashboard();

    budgetInput.style.display = "none";
    budgetSaveButton.style.display = "none";
});

function updateDashboard(){
    document.getElementById("spent-display").textContent = "PKR " + monthlySpent;

    let percentage = 0;
    if(monthlyBudget > 0){
        percentage = (monthlySpent / monthlyBudget) * 100;
    }

    document.getElementById("usage-display").textContent = percentage.toFixed(1) + "%";
    
    const progressFill = document.getElementById("progress-fill");

    progressFill.style.width = Math.min(percentage, 100) + "%";

    if (percentage < 70){
        progressFill.style.backgroundColor = "#22c55e";   // Green
    }
    else if (percentage < 90){
        progressFill.style.backgroundColor = "#f59e0b";   // Yellow
    }
    else{
        progressFill.style.backgroundColor = "#dc2626";   // Red
    }
}

async function loadExpenses(){
    const response = await fetch("/expenses");
    const expenses = await response.json();
    console.log(expenses);

    const tableBody = document.getElementById("expense-table-body");
    tableBody.innerHTML = "";

    monthlySpent = 0;

    expenses.forEach(function(expense){
        monthlySpent += Number(expense.amount);
        const row = document.createElement("tr");

        // ---------------- Title ----------------
        const titleCell = document.createElement("td");
        titleCell.textContent = expense.title;
        row.appendChild(titleCell);

        // ---------------- Amount ----------------
        const amountCell = document.createElement("td");
        amountCell.textContent = expense.amount;
        row.appendChild(amountCell);

        // ---------------- Category ----------------
        const categoryCell = document.createElement("td");
        categoryCell.textContent = expense.category;
        row.appendChild(categoryCell);

        // ---------------- Date ----------------
        const dateCell = document.createElement("td");
        dateCell.textContent = expense.date;
        row.appendChild(dateCell);

        // ---------------- Description ----------------
        const descriptionCell = document.createElement("td");
        descriptionCell.textContent = expense.description;
        row.appendChild(descriptionCell);

        tableBody.appendChild(row);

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

        tableBody.appendChild(row);

        deleteButton.addEventListener("click", async function(){

            if(confirm("Are you sure you want to delete this expense?")){

                await fetch(`/expenses/${expense.expenseID}`, {
                    method: "DELETE"
                });
                loadExpenses();
            }
        });

        editButton.addEventListener("click", function(){
            document.getElementById("title").value = expense.title;
            document.getElementById("amount").value = expense.amount;
            document.getElementById("category").value = expense.category;
            document.getElementById("date").value = expense.date;
            document.getElementById("description").value = expense.description;

            editingExpenseID = expense.expenseID;

            expenseModal.style.display = "flex";
        });
});
updateDashboard();

}

async function loadBudget() {

    const response = await fetch("/budget");
    const data = await response.json();

    monthlyBudget = data.monthlyBudget;

    if (monthlyBudget > 0) {
        budgetDisplay.textContent = "PKR " + monthlyBudget;
    }
    else {
        budgetDisplay.textContent = "Not Set";
    }

    updateDashboard();
}

loadExpenses();
loadBudget();