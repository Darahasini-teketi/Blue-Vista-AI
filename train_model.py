import pandas as pd
import numpy as np
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense, Dropout
from tensorflow.keras.regularizers import l2
from tensorflow.keras.callbacks import EarlyStopping, Callback
from tensorflow.keras.optimizers import Adam
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
import joblib

# Load the dataset
file_path = r"C:\Users\T Yasaswini\OneDrive\Desktop\darahasini\Blue Vista AI\Water_Analysis_Data.xlsx"
df = pd.read_excel(file_path)

# Print column names for debugging
print("Dataset Columns:", df.columns)

# Rename columns for consistency
df.rename(columns={"Salainity": "Salinity", "Temp": "Temperature"}, inplace=True)

# Selected features (based on dataset)
selected_features = ["Temperature", "Salinity", "pH", "DO"]  # Modify if needed

# Ensure required columns exist
for col in selected_features:
    if col not in df.columns:
        raise KeyError(f"Column '{col}' not found in dataset!")

# Drop unnecessary columns (date and pond names)
df.drop(columns=["date", "pondsname"], errors="ignore", inplace=True)

# Convert columns to numeric (force conversion)
df[selected_features] = df[selected_features].apply(pd.to_numeric, errors='coerce')

# Fill missing values with column mean
df.fillna(df.mean(numeric_only=True), inplace=True)

# Assign target variable ('Predicted_suitability' using k-means clustering if not present)
if 'Predicted_suitability' not in df.columns:
    from sklearn.cluster import KMeans
    num_clusters = 3
    kmeans = KMeans(n_clusters=num_clusters, random_state=42)
    df['Predicted_suitability'] = kmeans.fit_predict(df[selected_features])

# Separate features and target
X = df[selected_features]
y = df['Predicted_suitability']

# Normalize features
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Save the scaler for later use
# scaler_path = r"F:\Blue Vista AI\scaler.pkl"
scaler_path=r"C:\Users\T Yasaswini\OneDrive\Desktop\darahasini\Blue Vista AI\scaler.pkl"
joblib.dump(scaler, scaler_path)

# Split data
X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42)

# Build the Deep Learning Model
model = Sequential([
    Dense(128, activation='relu', kernel_regularizer=l2(0.01), input_shape=(len(selected_features),)),
    Dropout(0.3),
    Dense(64, activation='relu', kernel_regularizer=l2(0.01)),
    Dropout(0.3),
    Dense(32, activation='relu', kernel_regularizer=l2(0.01)),
    Dense(3, activation='softmax')  # 3 categories: Suitable, Moderately Suitable, Not Suitable
])

# Compile the model
optimizer = Adam(learning_rate=0.0005)
model.compile(optimizer=optimizer, loss='sparse_categorical_crossentropy', metrics=['accuracy'])

# Early Stopping
early_stopping = EarlyStopping(monitor='val_loss', patience=5, restore_best_weights=True)

# Custom callback to stop training when accuracy exceeds 89%
class StopAtAccuracy(Callback):
    def __init__(self, target_accuracy):
        super(StopAtAccuracy, self).__init__()
        self.target_accuracy = target_accuracy

    def on_epoch_end(self, epoch, logs=None):
        train_acc = logs.get('accuracy')
        if train_acc and train_acc >= self.target_accuracy:
            print(f"\nStopping training as Train Accuracy reached {train_acc:.2f} (Target: {self.target_accuracy})")
            self.model.stop_training = True

# Instantiate the custom callback
stop_at_accuracy = StopAtAccuracy(target_accuracy=0.89)

# Train the model with the custom callback
history = model.fit(
    X_train, 
    y_train, 
    epochs=50, 
    batch_size=16, 
    validation_data=(X_test, y_test), 
    callbacks=[early_stopping, stop_at_accuracy]  # Include the custom callback
)

# Print accuracy for each epoch
for epoch, (train_acc, val_acc) in enumerate(zip(history.history['accuracy'], history.history['val_accuracy']), start=1):
    print(f"Epoch {epoch}: Train Accuracy = {train_acc:.2f}, Validation Accuracy = {val_acc:.2f}")

# Evaluate model
loss, accuracy = model.evaluate(X_test, y_test)
print(f"Test Accuracy: {accuracy:.2f}")

# Save the trained model
model_path = r"C:\Users\T Yasaswini\OneDrive\Desktop\darahasini\Blue Vista AI\water_quality_model.h5"
model.save(model_path)
print(f"Model saved at {model_path}")
