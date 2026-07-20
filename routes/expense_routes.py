from flask import jsonify, request

from helpers.json_storage import load_expenses, update_expense_db
from helpers.expense_validator import validate_amount
from services.expense_service import get_all_expenses, add_new_expense, update_existing_expense, delete_existing_expense

def register_expense_routes(app):

    @app.route('/expenses', methods=["GET"])
    def show_all():
        content = get_all_expenses()
        return jsonify(content)

    # I DONT THINK I NEED TO CHANGE THIS FUNCTION, THIS WILL SHOW ALL THE DATABASE ROws

    @app.route('/expenses', methods=["POST"])
    def add_expense():
        expense = request.get_json()

        #content = load_expenses()

        #if len(content) == 0:
        #    new_id = 1
        #else:
        #    new_id = content[-1]["expenseID"] + 1

        #expense["expenseID"] = new_id
        #content.append(expense)
        #save_expenses(content)

        result = add_new_expense(expense)
        
        if not result["success"]:
            return jsonify(result), 400

        return jsonify(result), 201

    @app.route('/expenses/<int:expenseID>', methods=["PATCH"])
    def edit_expense(expenseID):
        data = request.get_json()
        # content = get_all_expenses()

        result = update_existing_expense(expenseID, data)

        if not result["success"]:
            status_code = 404 if result["message"] == "Expense not found!" else 400
            return jsonify(result), status_code

        return jsonify(result), 200

    @app.route('/expenses/<int:expenseID>', methods=["DELETE"])
    def delete_expense(expenseID):
        result = delete_existing_expense(expenseID)

        if not result["success"]:
            return jsonify(result), 404

        return jsonify(result), 200