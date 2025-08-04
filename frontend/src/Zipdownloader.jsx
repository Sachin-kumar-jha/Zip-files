import { useState } from "react";
import axios from "axios";

export default function Zipdownloader() {
  const [files, setFiles] = useState([]);
  const [zipName, setZipName] = useState("myArchive");

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleDownloadZip = async () => {
    if (files.length === 0) {
      alert("Please select files first");
      return;
    }

    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));
    formData.append("zipName", zipName);

    try {
      const response = await axios.post("http://localhost:5000/download-zip", formData, {
        responseType: "blob", // binary response
        headers: { "Content-Type": "multipart/form-data" },
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = `${zipName}.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      setFiles([]); // Clear selected files after download
      setZipName("myArchive");                                                          
    } catch (err) {
      console.error(err);
      alert("Error creating zip");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 flex flex-col items-center text-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Zip Your Files</h2>
        <p className="text-gray-500 text-sm">Select files and download them as a zip folder</p>

        <input
          type="file"
          multiple
          onChange={handleFileChange}
          className="w-full text-sm text-gray-700 
                     file:mr-4 file:py-2 file:px-4
                     file:rounded-lg file:border-0
                     file:text-sm file:font-semibold
                     file:bg-blue-500 file:text-white
                     hover:file:bg-blue-600 cursor-pointer"
        />

        <input
          type="text"
          placeholder="Zip Name"
          value={zipName}
          onChange={(e) => setZipName(e.target.value)}
          className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <button
          onClick={handleDownloadZip}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg shadow transition"
        >
          Download Zip
        </button>

        {files.length > 0 && (
          <p className="text-sm text-gray-500">
            {files.length} file{files.length > 1 ? "s" : ""} selected
          </p>
        )}
      </div>
    </div>
  );
}
