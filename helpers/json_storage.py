from flask import json
import mysql.connector

def get_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="Shaheerriaz123.",
        database="expense_tracker"
    )


def load_expenses():

    # FOR JSON STORAGE

    #with open("expenses.json", "r", encoding="utf-8") as file:
    #    content = json.load(file)
    #return content

    # MIGRATING TO DATABASE

    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    query = """
    SELECT
        expenses.expense_id AS expenseID,
        expenses.title,
        expenses.amount,
        categories.category_name AS category,
        expenses.expense_date AS date,
        expenses.expense_description AS description,
        expenses.worth_it AS worthit
    FROM expenses
    JOIN categories
    ON expenses.category_id = categories.category_id;"""

    cursor.execute(query)
    rows = cursor.fetchall()

    cursor.close()
    connection.close()
    return rows

#def save_expenses(expenses):
    # FOR JSON STORAGE
    # with open("expenses.json", "w", encoding="utf-8") as file:
    #    json.dump(expenses, file, indent=4)

def add_expense_db(expense):
    connection = get_connection()
    cursor = connection.cursor(dictionary=True, buffered=True)

    query = """
    SELECT category_id FROM categories
    WHERE category_name = %s
    LIMIT 1"""
    
    values = (expense["category"],)

    cursor.execute(query, values)
    category = cursor.fetchone()["category_id"]

    query = """
    INSERT INTO expenses(
        title,
        amount,
        category_id,
        expense_date,
        expense_description,
        worth_it
    ) VALUES
    (%s, %s, %s, %s, %s, %s)
    """

    values = (expense["title"], expense["amount"], category, expense["date"], expense["description"], expense["worthit"])

    cursor.execute(query, values)
    connection.commit()
    cursor.close()
    connection.close()

def delete_expense_db(expenseID):
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    query = """
    DELETE FROM expenses
    WHERE expense_id = %s"""

    values = (expenseID,)

    cursor.execute(query, values)
    connection.commit()

    affected_rows = cursor.rowcount

    cursor.close()
    connection.close()

    return affected_rows


def update_expense_db(expenseID, data):
    connection = get_connection()
    cursor = connection.cursor(dictionary=True, buffered=True)

    category = data["category"]

    query = """
    SELECT category_id FROM categories
    WHERE category_name = %s
    LIMIT 1"""

    values = (category, )

    cursor.execute(query, values)
    category_id = cursor.fetchone()["category_id"]
    
    # NOW WE HAVE THE CATEGORY ID FOR THE EXPENSE

    query = """
    UPDATE expenses
    SET
        title = %s, 
        amount = %s, 
        category_id = %s, 
        expense_date = %s, 
        expense_description = %s, 
        worth_it = %s 
    WHERE expense_id = %s
    """
    
    values = (
        data["title"], 
        data["amount"], 
        category_id, 
        data["date"], 
        data["description"], 
        data["worthit"],
        expenseID
    )

    cursor.execute(query, values)
    connection.commit()

    affected_rows = cursor.rowcount

    cursor.close()
    connection.close()

    return affected_rows

def load_budget():
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    query = """
    SELECT monthly_budget AS monthlyBudget
    FROM budget
    WHERE budget_id = 1
    """

    cursor.execute(query)
    budget = cursor.fetchone()

    cursor.close()
    connection.close()

    return budget

def save_budget(budget):
    connection = get_connection()
    cursor = connection.cursor()

    query = """
    UPDATE budget
    SET monthly_budget = %s
    WHERE budget_id = 1
    """

    values = (budget["monthlyBudget"],)

    cursor.execute(query, values)
    connection.commit()

    cursor.close()
    connection.close()