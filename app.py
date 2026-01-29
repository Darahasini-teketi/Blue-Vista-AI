import os
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'  # Suppress TensorFlow INFO and WARNING logs

from venv import logger
from flask import Flask, redirect, request, jsonify, render_template, session, url_for, flash
import numpy as np
import joblib
from tensorflow.keras.models import load_model
from flask_cors import CORS
from database import add_user, get_user, save_contact_message, init_db  # Import init_db
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__, static_folder="static", template_folder="templates")
app.secret_key = "1234"
CORS(app)  # Enable CORS for cross-origin requests

# Load the trained model and scaler
model_path = r"C:\Users\T Yasaswini\OneDrive\Desktop\darahasini\Blue Vista AI\water_quality_model.h5"  # Ensure this file is in the same directory as app.py
scaler_path = r"C:\Users\T Yasaswini\OneDrive\Desktop\darahasini\Blue Vista AI\scaler.pkl"  # Ensure this file is in the same directory as app.py

model = load_model(model_path, compile = False)
scaler = joblib.load(scaler_path)

# Define class labels
category_mapping = {0: "Suitable", 1: "Moderately Suitable", 2: "Not Suitable"}



# Initialize the database
# init_db()

@app.route("/")
def home():
    if "user" in session:
        return render_template("index.html", user=session["user"])
    return redirect(url_for("login"))

@app.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        username = request.form["username"]
        email = request.form["email"]
        password = request.form["password"]
        if add_user(username, email, password):
            return redirect(url_for("login"))
        else:
            return render_template("register.html", error="User already exists.")
    return render_template("register.html")

@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        email = request.form["email"]
        password = request.form["password"]
        user = get_user(email, password)
        if user:
            session["user"] = user[1]  # Store username in session
            return redirect(url_for("home"))
        else:
            return render_template("login.html", error="Invalid credentials.")
    return render_template("login.html")

@app.route("/logout")
def logout():
    session.pop("user", None)
    return redirect(url_for("login"))

@app.route("/contact", methods=["POST"])
def contact():
    try:
        app.logger.info(f"Request form data: {request.form}")  # Log the form data

        # Get form data
        name = request.form.get("name")
        email = request.form.get("email")
        message = request.form.get("message")

        # Log the extracted values
        app.logger.info(f"Extracted Name: {name}")
        app.logger.info(f"Extracted Email: {email}")
        app.logger.info(f"Extracted Message: {message}")

        # Validate form data
        if not name or not email or not message:
            return jsonify({"error": "All fields are required."}), 400

        # Save the message to the database
        if not save_contact_message(name, email, message):
            return jsonify({"error": "Failed to save the message to the database."}), 500

        # Return success response
        return jsonify({"message": "Your message has been saved successfully!"}), 200

    except Exception as e:
        app.logger.error(f"Error saving contact message: {str(e)}")
        return jsonify({"error": f"An error occurred: {str(e)}"}), 500

@app.route("/predict", methods=["POST"])
def predict():
    try:
        # Get JSON data from request
        data = request.get_json()

        # Extract input values
        temperature = float(data["Temperature"])
        salinity = float(data["Salinity"])
        pH = float(data["pH"])
        DO = float(data["DO"])

        # Convert to numpy array and scale
        input_data = np.array([[temperature, salinity, pH, DO]])
        input_data_scaled = scaler.transform(input_data)

        # Make prediction
        prediction = model.predict(input_data_scaled)
        predicted_class = np.argmax(prediction)  # Get class with highest probability
        predicted_label = category_mapping.get(predicted_class, "Unknown")

        # Return JSON response
        return jsonify({"Predicted Suitability": predicted_label})

    except Exception as e:
        return jsonify({"error": str(e)})

if __name__ == "__main__":
    # Log the available routes
    logger.info("Flask app is running. Use the following URLs to access the pages:")
    logger.info("Home Page: http://127.0.0.1:5000/")
    logger.info("Register Page: http://127.0.0.1:5000/register")
    logger.info("Login Page: http://127.0.0.1:5000/login")
    logger.info("Logout Page: http://127.0.0.1:5000/logout")
    logger.info("Prediction Endpoint (POST): http://127.0.0.1:5000/predict")
    logger.info("Contact Page: http://127.0.0.1:5000/contact")
    app.run(debug=True, host="127.0.0.1", port=5000)  # Ensure Flask runs on the same address
