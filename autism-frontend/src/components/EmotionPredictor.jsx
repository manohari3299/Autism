import React, { useState, useRef, useCallback, useEffect } from "react";
import axios from "axios";
import Webcam from "react-webcam";
import "./EmotionPredictor.css";

function EmotionPredictor() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");
  const [useWebcam, setUseWebcam] = useState(false);
  const [prompt, setPrompt] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [promptCount, setPromptCount] = useState(0);
  const webcamRef = useRef(null);

  const fetchRandomPrompt = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/prompts/random");
      setPrompt(res.data);
      setFeedback("");
      setResult("");
      setPromptCount((count) => count + 1);
    } catch (err) {
      console.error("Failed to fetch prompt", err);
    }
  };

  useEffect(() => {
    fetchRandomPrompt();
  }, []);

  const checkPrediction = (prediction) => {
    if (!prompt) return;
    if (prediction.toLowerCase() === prompt.expectedEmotion.toLowerCase()) {
      if (promptCount <= 10) {
        setFeedback("✅ Correct! Well done.");
      } else {
        setFeedback("✅ Great job!");
      }
      fetchRandomPrompt();
    } else {
      setFeedback("❌ Try again.");
    }
  };

  const handlePrediction = async (formData) => {
    try {
      const res = await axios.post("http://localhost:5000/predict", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setResult("Prediction: " + res.data.emotion);
      checkPrediction(res.data.emotion);
    } catch (err) {
      console.error(err);
      setResult("Prediction failed");
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("image", file);
    await handlePrediction(formData);
  };

  const capture = useCallback(async () => {
    if (!webcamRef.current) return;
    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) return;

    const byteString = atob(imageSrc.split(",")[1]);
    const mimeString = imageSrc.split(",")[0].split(":")[1].split(";")[0];
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([ab], { type: mimeString });
    const webcamFile = new File([blob], "webcam.jpg", { type: mimeString });

    const formData = new FormData();
    formData.append("image", webcamFile);

    await handlePrediction(formData);
  }, [webcamRef]);

  return (
    <div className="emotion-predictor-container">
      <h2>Facial Emotion Recognition</h2>
      {prompt && (
        <div>
          <h3>Prompt:</h3>
          <p>{prompt.prompt}</p>
          {promptCount <= 10 && (
            <p><strong>Expected Emotion:</strong> {prompt.expectedEmotion}</p>
          )}
        </div>
      )}
      <div className="emotion-predictor-checkbox">
        <label>
          <input
            type="checkbox"
            checked={useWebcam}
            onChange={() => setUseWebcam(!useWebcam)}
          />
          Use Webcam
        </label>
      </div>
      {useWebcam ? (
        <div>
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            width={640}
            height={480}
            className="emotion-predictor-webcam"
          />
          <br />
          <button className="emotion-predictor-button" onClick={capture}>Capture & Predict</button>
        </div>
      ) : (
        <div>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
            className="emotion-predictor-input-file"
          />
          <button className="emotion-predictor-button" onClick={handleUpload}>Predict Emotion</button>
        </div>
      )}
      <p className="emotion-predictor-result">{result}</p>
      <p className={`emotion-predictor-feedback ${feedback.startsWith('❌') ? 'negative' : ''}`}>{feedback}</p>
    </div>
  );
}

export default EmotionPredictor;
