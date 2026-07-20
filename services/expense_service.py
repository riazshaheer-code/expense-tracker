from helpers.json_storage import load_expenses, add_expense_db, update_expense_db, delete_expense_db
from helpers.expense_validator import validate_amount

def get_all_expenses():
    return load_expenses()

def add_new_expense(expense):
    if (
        expense["title"] == "" or
        expense["amount"] == "" or
        expense["category"] == "" or
        expense["category"] == None or
        expense["date"] == "" or
        expense["description"] == "" or
        expense["worthit"] == ""
    ):
        return {
            "success": False,
            "message": "Please fill out all the fields!"
        }

    if not validate_amount(expense["amount"]):
        return {
            "success": False,
            "message": "Failed to add a new expense because the AMOUNT was INVALID!"
        }

    # content = load_expenses()
    # content.append(expense)
    # save_expenses(content)

    add_expense_db(expense)

    return {
        "success": True,
        "message": "Expense successfully added!"
    }


def update_existing_expense(expenseID, data):
    if not validate_amount(data["amount"]):
        return {
            "success": False,
            "message": "Invalid amount!"
        }
    
    affected_rows = update_expense_db(expenseID, data)

    if affected_rows == 0:
        return {
            "success": False,
            "message": "Expense not found!"
        }

    return {
        "success": True,
        "message": f"Expense {expenseID} successfully updated!"
    }


def delete_existing_expense(expenseID):
    affected_rows = delete_expense_db(expenseID)

    if affected_rows == 0:
        return {
            "success": False,
            "message": "Expense not found!"
        }

    return {
        "success": True,
        "message": "Expense deleted successfully!"
    }