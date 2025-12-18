import { useState, useEffect } from "react";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import { Upload, FileText, X, Loader2 } from "lucide-react";
import VENDOR_API_BASE_URL from "../../utils/config.jsx";

const CHUNK_SIZE = 5 * 1024 * 1024;

export default function CsvUploadModal({ onClose, onSuccess }) {
  const [file, setFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  const pollJobStatus = (jobId) => {
    const interval = setInterval(async () => {
      const { data } = await axios.get(
        `${VENDOR_API_BASE_URL.VENDOR_API_BASE_URL}/job-status/${jobId}`
      );

      if (data.status === "completed") {
        clearInterval(interval);
        setStatus("completed");
        onSuccess();
        setTimeout(onClose, 1200);
      }

      if (data.status === "failed") {
        clearInterval(interval);
        setStatus("failed");
      }
    }, 2000);
  };

  const uploadFile = async () => {
    if (!file) return;

    const fileId = uuidv4();
    const totalChunks = Math.ceil(file.size / CHUNK_SIZE);

    setStatus("uploading");
    setUploadProgress(0);

    for (let i = 0; i < totalChunks; i++) {
      const start = i * CHUNK_SIZE;
      const end = Math.min(file.size, start + CHUNK_SIZE);

      const formData = new FormData();
      formData.append("chunk", file.slice(start, end));
      formData.append("fileId", fileId);
      formData.append("chunkIndex", i);
      formData.append("totalChunks", totalChunks);
      formData.append("fileName", file.name);

      await axios.post(
        `${VENDOR_API_BASE_URL.VENDOR_API_BASE_URL}/upload/chunk`,
        formData,
        {
          onUploadProgress: (e) => {
            const progress = ((i + e.loaded / e.total) / totalChunks) * 100;
            setUploadProgress(Math.round(progress));
          },
        }
      );
    }

    const mergeRes = await axios.post(
      `${VENDOR_API_BASE_URL.VENDOR_API_BASE_URL}/upload/merge`,
      {
        fileId,
        fileName: file.name,
      }
    );

    setStatus("processing");
    pollJobStatus(mergeRes.data.jobId);
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6 relative">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <h2 className="text-lg font-bold text-gray-900 mb-1">Upload CSV</h2>
        <p className="text-sm text-gray-500 mb-6">
          Upload product data using a CSV file
        </p>

        {/* Upload Area */}
        {status === "idle" && (
          <label className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-indigo-500 transition">
            <Upload className="w-8 h-8 text-indigo-600 mb-3" />
            <p className="text-sm font-semibold text-gray-700">
              Click to upload CSV
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Max file size: Large files supported
            </p>
            <input
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </label>
        )}

        {/* File Preview */}
        {file && status === "idle" && (
          <div className="flex items-center justify-between bg-gray-50 border rounded-lg p-3 mt-4">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-indigo-600" />
              <span className="text-sm font-medium text-gray-700">
                {file.name}
              </span>
            </div>
            <button
              onClick={uploadFile}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700"
            >
              Upload
            </button>
          </div>
        )}

        {/* Upload Progress */}
        {status === "uploading" && (
          <div className="mt-6">
            <p className="text-sm font-medium text-gray-700 mb-2">
              Uploading CSV
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Processing */}
        {status === "processing" && (
          <div className="flex flex-col items-center py-8">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
            <p className="mt-3 text-sm text-gray-600">Processing CSV data…</p>
          </div>
        )}

        {/* Failed */}
        {status === "failed" && (
          <p className="text-sm text-red-600 mt-4">
            CSV upload failed. Please try again.
          </p>
        )}
      </div>
    </div>
  );
}
