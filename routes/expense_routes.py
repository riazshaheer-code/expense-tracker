from flask import jsonify, request

from helpers.json_storage import load_expenses, save_expenses
from helpers.expense_validator import validate_amount


def register_expense_routes(app):

    @app.route('/expenses', methods=["GET"])
    def show_all():
        content = load_expenses()
        return jsonify(content)


    @app.route('/expenses', methods=["POST"])
    def add_expense():
        expense = request.get_json()

        if (
            expense["title"] == "" or
            expense["amount"] == "" or
            expense["category"] == "" or
            expense["date"] == "" or
            expense["description"] == ""
        ):
            return jsonify({
                "Error": "Please fill out all the fields!"
            })

        if not validate_amount(expense["amount"]):
            return jsonify({
                "Error": "Failed to add a new expense because the AMOUNT was INVALID!"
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
            "Message": "Expense successfully added!"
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
                            "Error": "Invalid amount!"
                        })
                    expense["amount"] = data["amount"]

                expense["category"] = data["category"]
                expense["date"] = data["date"]
                expense["description"] = data["description"]

                save_expenses(content)

                return jsonify({
                    "Message": f"Expense: {expenseID} successfully updated!"
                })

        return jsonify({
            "Error": "Expense not found!"
        }), 404


    @app.route('/expenses/<int:expenseID>', methods=["DELETE"])
    def delete_expense(expenseID):
        content = load_expenses()

        for expense in content:
            if expenseID == expense["expenseID"]:
                content.remove(expense)
                save_expenses(content)
                return jsonify({
                    "Message": "Expense removed successfully!"
                })

        return jsonify({
            "Error": "Expense not found!"
        }), 404