from flask import Flask, jsonify, render_template
import requests

app = Flask(__name__)
BASE_URL = "https://simple-books-api.click"

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/books")
def get_books():
    response = requests.get(f"{BASE_URL}/books")
    return jsonify(response.json())

@app.route("/book/<int:book_id>")
def get_book(book_id):
    response = requests.get(f"{BASE_URL}/books/{book_id}")
    return jsonify(response.json())

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5500)
