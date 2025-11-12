from flask import Flask, request, jsonify
from utils.feature_extraction import extract_features
import numpy as np
import joblib, os
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow requests from React

model = joblib.load("model/parkinson_model.pkl")
scaler = joblib.load("model/scaler.pkl")

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.route('/')
def home():
    return "Parkinson’s Detection Backend is Running!"

@app.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files['file']
    file_path = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(file_path)

    try:
        features = extract_features(file_path)
        scaled = scaler.transform([features])
        pred = model.predict(scaled)[0]
        prob = model.predict_proba(scaled)[0][1]

        os.remove(file_path)

        return jsonify({
            "prediction": int(pred),
            "probability": round(float(prob), 2)
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
