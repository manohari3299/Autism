# emotion_model/app.py
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from transformers import AutoProcessor, AutoModelForImageClassification
from PIL import Image
import torch
import io
import os

app = FastAPI()

# CORS to allow React frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model and processor
model_path = "./model"
processor = AutoProcessor.from_pretrained(model_path)
model = AutoModelForImageClassification.from_pretrained(model_path)

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    image = Image.open(io.BytesIO(await file.read())).convert("RGB")
    inputs = processor(images=image, return_tensors="pt")
    with torch.no_grad():
        outputs = model(**inputs)
    probs = torch.nn.functional.softmax(outputs.logits, dim=1)
    predicted_class = torch.argmax(probs, dim=1).item()
    class_name = model.config.id2label[predicted_class]
    return {"emotion": class_name}
