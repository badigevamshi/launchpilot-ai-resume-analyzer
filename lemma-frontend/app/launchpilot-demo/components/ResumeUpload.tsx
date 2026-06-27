"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function ResumeUpload() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const chooseFile = () => {
    inputRef.current?.click();
  };

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selected = e.target.files?.[0];

    if (!selected) return;

    if (selected.type !== "application/pdf") {
      alert("Please upload a PDF resume.");
      return;
    }

    setFile(selected);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("resume", selected);

      const response = await fetch("/api/upload-resume", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      console.log("Upload Response:", data);

      if (!response.ok) {
        alert(data.error || "Upload failed");
        setLoading(false);
        return;
      }

      localStorage.setItem("resumeText", data.resumeText);
      localStorage.setItem("resumeName", selected.name);
      localStorage.setItem("resumeSize", selected.size.toString());

      setLoading(false);

      alert("Resume uploaded successfully!");

    } catch (error) {
      console.error(error);
      alert("Something went wrong while uploading.");
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-white p-10 shadow-lg">

      <input
        ref={inputRef}
        type="file"
        accept=".pdf"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="text-center">

        <h2 className="text-3xl font-bold">
          📄 Upload Resume
        </h2>

        <p className="mt-3 text-gray-500">
          Select your resume in PDF format.
        </p>

        <button
          onClick={chooseFile}
          disabled={loading}
          className="mt-8 rounded-lg bg-black px-8 py-3 font-semibold text-white hover:bg-gray-800 disabled:opacity-60"
        >
          {loading ? "Uploading..." : "Choose PDF"}
        </button>

      </div>

      {file && (
        <div className="mt-8 rounded-xl border border-green-200 bg-green-50 p-6">

          <h3 className="text-lg font-bold text-green-700">
            ✅ Resume Uploaded
          </h3>

          <p className="mt-3">
            <strong>File:</strong> {file.name}
          </p>

          <p>
            <strong>Size:</strong> {(file.size / 1024).toFixed(2)} KB
          </p>

          <div className="mt-8 flex justify-center">

            <button
              onClick={() => router.push("/launchpilot-demo/jobs")}
              className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Continue to Job Description →
            </button>

          </div>

        </div>
      )}

    </div>
  );
}