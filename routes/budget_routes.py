from flask import jsonify, request

from helpers.json_storage import load_budget, save_budget

def register_budget_routes(app):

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