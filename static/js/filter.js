const filter = document.getElementById("filter");


function handleFilterChange() {
    const selectedCategory = filter.value;
    const rows = document.querySelectorAll("#expense-table-body tr");

    rows.forEach(function (row) {
        const expenseCategory = row.cells[2].textContent;

        if (selectedCategory == "None") {
            row.style.display = "";
        }
        else if (expenseCategory == selectedCategory) {
            row.style.display = "";
        }
        else {
            row.style.display = "none";
        }
    });
}


function updateTable() {
    const rows = document.querySelectorAll("#expense-table-body tr");

    rows.forEach(function (row, index) {
        if (index < 10) {
            row.style.display = "";
        }
        else {
            row.style.display = "none";
        }
    });
}


function setupFilterEvents() {
    filter.addEventListener("change", handleFilterChange);
}