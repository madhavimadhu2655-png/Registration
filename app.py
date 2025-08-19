from flask import Flask, request, jsonify, send_from_directory

app = Flask(__name__)

# In-memory storage
users = []

# Serve HTML directly
@app.route("/")
def index():
    return send_from_directory(".", "index.html")

@app.route('/display')
def display():
    return send_from_directory(".", 'display.html')

# Serve CSS
@app.route("/style.css")
def css():
    return send_from_directory(".", "style.css")

# Serve JS
@app.route("/script.js")
def js():
    return send_from_directory(".", "script.js")

# Register API
@app.route("/register", methods=["POST"])
def register():
    data = request.json
    users.append(data)
    return jsonify({"message": "User Registered Successfully!"})

# Display users API
@app.route("/users", methods=["GET"])
def get_users():
    return jsonify(users)

if __name__ == "__main__":
    app.run(debug=True)
