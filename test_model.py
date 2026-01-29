import numpy as np
import joblib
from tensorflow.keras.models import load_model # type: ignore

# Load the trained model
model_path = r"C:\Users\T Yasaswini\OneDrive\Desktop\darahasini\Blue Vista AI\water_quality_model.h5"
model = load_model(model_path)

# Load the saved scaler
scaler_path = r"C:\Users\T Yasaswini\OneDrive\Desktop\darahasini\Blue Vista AI\scaler.pkl"
scaler = joblib.load(scaler_path)

# Example unseen data (replace with actual values)
new_data = np.array([[25.0, 30.2, 7.5, 5.8]])  # [Temperature, Salinity, pH, DO]

# Preprocess the new data
new_data_scaled = scaler.transform(new_data)

# Make predictions
prediction = model.predict(new_data_scaled)
predicted_class = np.argmax(prediction)  # Get the class with the highest probability

# Mapping numerical predictions to categorical labels
category_mapping = {0: "Suitable", 1: "Moderately Suitable", 2: "Not Suitable"}
predicted_label = category_mapping.get(predicted_class, "Unknown")

print(f"Predicted Suitability Category: {predicted_label}")
