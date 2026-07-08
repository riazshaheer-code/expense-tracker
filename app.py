from flask import Flask
import os
from flask_cors import CORS

from routes.page_routes import register_page_routes
from routes.expense_routes import register_expense_routes
from routes.budget_routes import register_budget_routes


app = Flask(__name__)
CORS(app)


register_page_routes(app)
register_expense_routes(app)
register_budget_routes(app)


if __name__ == "__main__":
    app.run(debug=True)