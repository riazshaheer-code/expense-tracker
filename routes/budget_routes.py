from flask import jsonify, request

from services.budget_service import (
    get_current_budget,
    update_current_budget
)


def register_budget_routes(app):

    @app.route("/budget", methods=["GET"])
    def get_budget():
        budget = get_current_budget()
        return jsonify(budget)


    @app.route("/budget", methods=["PATCH"])
    def update_budget():
        data = request.get_json()

        result = update_current_budget(data)

        return jsonify({
            "Message": result["message"]
        })