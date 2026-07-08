# starting Internship Week 2
# Testing git diff

from flask import Flask, jsonify, request, render_template
import os
from flask_cors import CORS

from helpers.json_storage import (
    load_expenses,
    save_expenses,
    load_budget,
    save_budget
)

from helpers.expense_validator import validate_amount

app = Flask(__name__)
CORS(app)

# CRUD

@app.route("/")
def home():
    return render_template("index.html")

@app.route('/expenses', methods=["GET"])
def show_all():
    content = load_expenses()
    return jsonify(content)

@app.route("/budget", methods=["GET"])
def get_budget():
    budget = load_budget()
    return jsonify(budget)

@app.route("/budget", methods=["PATCH"])
def update_budget():
    data = request.get_json()

    budget = load_budget()

    budget["monthlyBudget"] = data["monthlyBudget"]

    save_budget(budget)

    return jsonify({
        "Message": "Budget updated successfully!"
    })

@app.route('/expenses', methods=["POST"])
def add_expense():
    expense = request.get_json()        # recieving the data from the frontend (and the json becomes python dictionary)
    
    if (expense["title"] == "" or expense["amount"] == "" or expense["category"] == "" or expense["date"] == "" or expense["description"] == ""):
        return jsonify({
            "Error" : "Please fill out all the fields!"
        })
    
    if not validate_amount(expense["amount"]):
        return jsonify({
            "Error" : "Failed to add a new expense because the AMOUNT was INVALID!"
        })

    content = load_expenses()
    if len(content) == 0:
        new_id = 1
    else:
        new_id = content[-1]["expenseID"] + 1
    
    expense["expenseID"] = new_id
    content.append(expense)
    save_expenses(content)

    return jsonify({
        "Message" : "Expense successfully added!"
    })

@app.route('/expenses/<int:expenseID>', methods=["PATCH"])
def edit_expense(expenseID):
    data = request.get_json()
    content = load_expenses()
    
    for expense in content:
        if expenseID == expense["expenseID"]:
            if "title" in data:
                expense["title"] = data["title"]
            if "amount" in data: 
                if not validate_amount(data["amount"]):
                    return jsonify({
                        "Error" : "Invalid amount!"
                    })
                expense["amount"] = data["amount"]
            expense["category"] = data["category"]
            expense["date"] = data["date"]
            expense["description"] = data["description"]

            save_expenses(content)
    
            return jsonify({
                "Message" : f"Expense: {expenseID} successfully updated!"
            })
    
    return jsonify({
        "Error" : "Expense not found!"
    }), 404

@app.route('/expenses/<int:expenseID>', methods=["DELETE"])
def delete_expense(expenseID):
    content = load_expenses()

    for expense in content:
        if expenseID == expense["expenseID"]:
            content.remove(expense)
            save_expenses(content)
            return jsonify({
                "Message" : "Expense removed successfully!"
            })
    return jsonify({
        "Error" : "Expense not found!"
    }), 404


if __name__ == "__main__":
    app.run(debug=True)








    
