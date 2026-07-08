def validate_amount(val):
    amount = val
    if amount <= 0:
        return False
    return True

# def validate_category(category):
#    allowed_categories = ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Health", "Travel", "Housing", "Groceries", "Salary", "Investment", "Utilities", "subscriptions", "Other"]
#    if category not in allowed_categories:
#        return False
#    return True
