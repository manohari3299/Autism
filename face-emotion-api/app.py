from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
from tensorflow.keras.models import load_model
import numpy as np
import cv2
import os

app = Flask(__name__)
CORS(app)

# Load your trained model
model = load_model("Emotion_detection_final2.h5")
print("Model input shape:", model.input_shape)
model.summary()
emotions = ['Angry', 'Disgust', 'Fear', 'Happy', 'Sad', 'Surprise', 'Neutral']

# Prediction route
@app.route("/predict", methods=["POST"])
def predict_emotion():
    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files['image']
    file_bytes = np.frombuffer(file.read(), np.uint8)
    img = cv2.imdecode(file_bytes, cv2.IMREAD_GRAYSCALE)

    if img is None:
        return jsonify({"error": "Invalid image file"}), 400

    # Preprocess image
    img = cv2.resize(img, (160, 160))
    img = img.astype('float32') / 255.0
    img = np.expand_dims(img, axis=-1)  # (160, 160, 1)
    img = np.expand_dims(img, axis=0)   # (1, 160, 160, 1)

    # Predict
    prediction = model.predict(img)
    predicted_label = emotions[np.argmax(prediction)]
    confidence = float(np.max(prediction))

    return jsonify({
        "prediction": predicted_label,
        "confidence": confidence
    })

# Home route
@app.route("/", methods=["GET"])
def home():
    return "✅ Flask is working"

if __name__ == "__main__":
    app.run(debug=True, port=5001)
# Ensure the model file exists
if not os.path.exists("Emotion_detection_final2.h5"):
    raise FileNotFoundError("Model file 'Emotion_detection_final2.h5' not found. Please ensure it is in the correct directory.")