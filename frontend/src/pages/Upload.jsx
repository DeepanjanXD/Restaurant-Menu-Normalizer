import { useState } from "react";
import api from "../services/api";
import "../styles/upload.css";

function Upload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage("Please select a CSV file.");
      setIsSuccess(false);
      return;
    }

    try {
      setIsUploading(true);

      const formData = new FormData();
      formData.append("menuFile", selectedFile);

      await api.post("/menus/upload", formData);

      setMessage("Menu uploaded successfully!");
      setIsSuccess(true);
      setSelectedFile(null);

    } catch (error) {
      console.error(error);

      setMessage("Upload failed.");
      setIsSuccess(false);

    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="upload-container">
      <div className="upload-card">
        <h1 className="upload-title">Upload Restaurant Menu</h1>

        <p className="upload-subtitle">
          Select a CSV file to upload and normalize.
        </p>

        <input
          className="file-input"
          type="file"
          accept=".csv"
          onChange={(e) => setSelectedFile(e.target.files[0])}
        />

        {selectedFile && (
          <p className="selected-file">
            📄 {selectedFile.name}
          </p>
        )}

        <button
          className="upload-button"
          onClick={handleUpload}
          disabled={isUploading}
        >
          {isUploading ? "Uploading..." : "Upload Menu"}
        </button>

        {message && (
          <div
            className={`message ${
              isSuccess ? "success" : "error"
            }`}
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default Upload;