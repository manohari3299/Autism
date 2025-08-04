# 🧩 Autism Support Web App

An intelligent MERN-based web application designed to support children with autism through interactive emotion recognition and engaging expression games. The app leverages deep learning for real-time facial emotion analysis to aid communication and expression development.

---

##  Key Features

### 🎮 Expression Game
- Displays a random **emotion prompt** (e.g., "Show Happy").
- Activates the user's webcam and captures the facial expression.
- Predicts the emotion using a fine-tuned deep learning model.
- Checks if the displayed emotion matches the prompt.

### 🧠 Facial Emotion Recognition (FER)

A ViT-based model fine-tuned on a **real-world dataset of autistic children’s emotions** for enhanced accuracy and relevance.

- **📊 Dataset**:  
  [Autistic Children Emotions – Dr. Fatma M. Talaat](https://www.kaggle.com/datasets/fatmamtalaat/autistic-children-emotions-dr-fatma-m-talaat)

- **🔍 Pretrained Model**:  
  [HuggingFace: dima806/facial_emotions_image_detection](https://huggingface.co/dima806/facial_emotions_image_detection)

- **🧪 Fine-Tuning Visualization**:  
  [WandB Logs](https://wandb.ai/manohari3299550-anurag-university/huggingface?nw=nwusermanohari3299550)

- **📈 Accuracy Achieved**:  
  ~75% validation accuracy on emotion classification across 7 core categories:
  - Angry
  - Disgust
  - Fear
  - Happy
  - Sad
  - Surprise
  - Neutral

---

 🧑‍💻 Tech Stack

- **Frontend**: React.js, Bootstrap
- **Backend (App)**: Node.js + Express
- **Backend (AI)**: Flask + Python
- **Model**: Vision Transformer (ViT) fine-tuned using Hugging Face
- **Model Serving**: Flask REST API
- **State Management**: React Hooks
- **Communication**: Axios
- **Version Control**: Git + GitHub


 🚀 Setup Instructions

 1. Clone the Repository
```bash
git clone https://github.com/manohari3299/Autism.git
cd Autism
2. Run Flask Server (Emotion Recognition API)
bash
Copy
Edit
cd face-emotion-api
pip install -r requirements.txt
python app.py
3. Run React Frontend
bash
Copy
Edit
cd ../client
npm install
npm run dev
4. Run Node.js Backend (if separate from Flask)
bash
Copy
Edit
cd ../server
npm install
npm start
📁 Project Structure
bash
Copy
Edit
Autism/
│
├── client/                  # React Frontend
├── server/                  # Express Backend (for general features)
├── face-emotion-api/       # Flask + ViT-based Emotion Recognition
│   └── model/               # Saved model.safetensors (not in GitHub)

 Future Features (Planned)
📅 Visual calendar with emotion tracking

👨‍⚕️ Doctor appointment module

🧑‍🤝‍🧑 Community group chat
