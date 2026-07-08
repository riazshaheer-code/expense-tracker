from flask import json

def load_expenses():
    with open("expenses.json", "r", encoding="utf-8") as file:
        content = json.load(file)

    return content


def save_expenses(expenses):
    with open("expenses.json", "w", encoding="utf-8") as file:
        json.dump(expenses, file, indent=4)


def load_budget():
    with open("monthlyBudget.json", "r", encoding="utf-8") as file:
        return json.load(file)


def save_budget(budget):
    with open("monthlyBudget.json", "w", encoding="utf-8") as file:
        json.dump(budget, file, indent=4)