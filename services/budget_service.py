from helpers.json_storage import load_budget, save_budget


def get_current_budget():
    budget = load_budget()
    return budget


def update_current_budget(data):
    budget = load_budget()

    budget["monthlyBudget"] = data["monthlyBudget"]

    save_budget(budget)

    return {
        "success": True,
        "message": "Budget updated successfully!"
    }