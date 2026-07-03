# Expense Tracker

A full-stack expense tracker built during Week 1 of my software development internship.

## Features

* Add, edit and delete expenses
* Filter expenses by category
* Set a monthly budget
* Track total spending
* View budget usage through a progress bar
* Save expense and budget data using JSON files

## Technologies Used

* HTML
* CSS
* JavaScript
* Python
* Flask
* JSON
* Postman

## How It Works

The frontend sends HTTP requests using JavaScript's `fetch()` function. Flask receives and processes these requests, reads from or writes to the JSON files, and returns the updated data to the frontend.

## Running the Project

1. Install Flask:

```bash
pip install flask
```

2. Run the application:

```bash
python app.py
```

3. Open the local address shown in the terminal, usually:

```text
http://127.0.0.1:5000
```
